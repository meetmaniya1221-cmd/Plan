/**
 * Crates, albums, unlocks and the save/streak rules — the §10, §4 and §7
 * commitments that are easy to state and easy to break.
 */

import { describe, expect, it } from 'vitest';
import { Rng } from '../src/sim/rng.js';
import {
  albumProgress,
  BOLT_PITY,
  CRATE_ODDS,
  openCrate,
  publishedOdds,
  shouldBoardBeGilded,
  type CrateContext,
} from '../src/game/crates.js';
import { currentMachineForLevel, dupeValue, MACHINES, SECOND_MACHINE_CHOICE_LEVEL } from '../src/content/machines.js';
import { isUnlocked, phaseForLevel, PHASES, UNLOCKS, unlocksAt } from '../src/game/progression.js';
import { localDay, mergeSaves, newSave, tickStreak, type StreakState } from '../src/game/save.js';
import { needsReview, KPI_TARGETS } from '../src/game/analytics.js';

// --- crates ------------------------------------------------------------------

describe('part crates (§10)', () => {
  const ctx = (over: Partial<CrateContext> = {}): CrateContext => ({
    levelIdx: 20,
    owned: new Map(),
    allowEpic: false,
    ...over,
  });

  it('publishes exactly the odds it rolls against', () => {
    const sum = CRATE_ODDS.currentMachinePart + CRATE_ODDS.anyMachinePart + CRATE_ODDS.goldenBolt;
    expect(sum).toBeCloseTo(1, 6);
    const shown = publishedOdds().map((o) => Number(o.pct.replace('%', '')));
    expect(shown).toEqual([70, 25, 5]);
  });

  it('lands close to the stated distribution over many rolls', () => {
    const rng = new Rng('odds-check');
    let bolts = 0;
    const N = 4000;
    for (let i = 0; i < N; i++) {
      // A fresh context each roll, so "owned" never starves the part pools.
      if (openCrate(ctx(), rng)[0]!.type === 'golden_bolt') bolts++;
    }
    expect(bolts / N).toBeGreaterThan(CRATE_ODDS.goldenBolt - 0.02);
    expect(bolts / N).toBeLessThan(CRATE_ODDS.goldenBolt + 0.02);
  });

  it('doubles the contents for the 2× rewarded video', () => {
    const rng = new Rng('double');
    expect(openCrate(ctx(), rng, false)).toHaveLength(1);
    expect(openCrate(ctx(), rng, true)).toHaveLength(2);
  });

  it('keeps Epics out of anything below the hard band', () => {
    const rng = new Rng('epics');
    for (let i = 0; i < 400; i++) {
      const r = openCrate(ctx({ allowEpic: false }), rng)[0]!;
      if (r.part) expect(r.part.rarity).not.toBe('epic');
    }
  });

  it('pays declining gears for a duplicate rather than a dead crate', () => {
    // Own everything, so every roll is forced into the duplicate path.
    const owned = new Map(MACHINES.map((m) => [m.id, new Set(m.parts.map((p) => p.id))]));
    const rng = new Rng('dupes');
    const r = openCrate(ctx({ owned, allowEpic: true }), rng)[0]!;
    if (r.type !== 'golden_bolt') {
      expect(r.duplicate).toBe(true);
      expect(r.dupeGears).toBeGreaterThan(0);
    }
    expect(dupeValue(0)).toBe(40);
    expect(dupeValue(3)).toBe(15);
    expect(dupeValue(99)).toBe(15);
  });

  it('guarantees a gilded board at the pity limit', () => {
    const rng = new Rng('pity');
    expect(shouldBoardBeGilded(BOLT_PITY - 1, rng)).toBe(true);
    expect(shouldBoardBeGilded(BOLT_PITY + 5, rng)).toBe(true);
  });

  it('drops gilded boards at roughly the natural rate before pity', () => {
    const rng = new Rng('natural');
    let hits = 0;
    for (let i = 0; i < 3000; i++) if (shouldBoardBeGilded(0, rng)) hits++;
    expect(hits / 3000).toBeGreaterThan(0.07);
    expect(hits / 3000).toBeLessThan(0.13);
  });
});

// --- albums ------------------------------------------------------------------

describe('machine albums (§10)', () => {
  it('matches the §10 table', () => {
    const table = [
      ['gramophone', 12, 6, 2],
      ['sewing', 16, 10, 5],
      ['motorbike', 20, 14, 9],
      ['clocktower', 24, 18, 16],
      ['biplane', 28, 24, 24],
    ] as const;
    for (const [id, parts, bolts, days] of table) {
      const m = MACHINES.find((x) => x.id === id)!;
      expect(m.parts).toHaveLength(parts);
      expect(m.goldenBolts).toBe(bolts);
      expect(m.modalCompletionDays).toBe(days);
    }
  });

  it('routes each level to the machine it is arced to', () => {
    expect(currentMachineForLevel(20).id).toBe('gramophone');
    expect(currentMachineForLevel(60).id).toBe('sewing');
    expect(currentMachineForLevel(120).id).toBe('motorbike');
    expect(currentMachineForLevel(200).id).toBe('clocktower');
    expect(currentMachineForLevel(300).id).toBe('biplane');
    expect(currentMachineForLevel(1)).toBeDefined();
    expect(currentMachineForLevel(9999).id).toBe('biplane');
  });

  it('needs both the parts and the keystone bolts to complete', () => {
    const m = MACHINES[0]!;
    const all = new Set(m.parts.map((p) => p.id));
    expect(albumProgress(m, all, 0).complete).toBe(false);
    expect(albumProgress(m, new Set(), m.goldenBolts).complete).toBe(false);
    expect(albumProgress(m, all, m.goldenBolts).complete).toBe(true);
    expect(albumProgress(m, all, m.goldenBolts).pct).toBeCloseTo(1, 6);
  });

  it('clusters Epics at the end of the album — the late chase', () => {
    for (const m of MACHINES) {
      const epicIdx = m.parts.map((p, i) => (p.rarity === 'epic' ? i : -1)).filter((i) => i >= 0);
      expect(epicIdx.length).toBeGreaterThan(0);
      expect(Math.min(...epicIdx)).toBeGreaterThan(m.parts.length * 0.7);
    }
  });

  it('opens the second-machine choice at level 60', () => {
    expect(SECOND_MACHINE_CHOICE_LEVEL).toBe(60);
    expect(isUnlocked('secondMachineChoice', 59)).toBe(false);
    expect(isUnlocked('secondMachineChoice', 60)).toBe(true);
  });
});

// --- unlocks -----------------------------------------------------------------

describe('unlock schedule (§4)', () => {
  it('matches the GDD gates exactly', () => {
    const expected: [string, number][] = [
      ['tray', 2],
      ['partCrates', 5],
      ['workshop', 9],
      ['dailyMissions', 12],
      ['rustedScrews', 18],
      ['streak', 20],
      ['oilCan', 24],
      ['restorationPass', 25],
      ['linkedBolts', 30],
      ['undoWrench', 32],
      ['goldenBolts', 35],
      ['magnet', 40],
      ['glassPlates', 45],
      ['spareRack', 48],
      ['league', 50],
      ['mysteryScrews', 60],
      ['fourBars', 80],
    ];
    for (const [id, level] of expected) {
      expect(UNLOCKS.find((u) => u.id === id)?.level).toBe(level);
    }
  });

  it('gives every gate a stated reason', () => {
    for (const u of UNLOCKS) expect(u.why.length).toBeGreaterThan(10);
  });

  it('sells a booster only after the problem it solves has been felt', () => {
    const gate = (id: string): number => UNLOCKS.find((u) => u.id === id)!.level;
    expect(gate('oilCan')).toBeGreaterThan(gate('rustedScrews'));
    expect(gate('undoWrench')).toBeGreaterThan(gate('tray'));
    // Monetization lands after the value proof, and before D7.
    expect(gate('restorationPass')).toBeGreaterThan(gate('workshop'));
  });

  it('reports what unlocks at a given level', () => {
    expect(unlocksAt(9).map((u) => u.id)).toEqual(['workshop']);
    expect(unlocksAt(60).map((u) => u.id).sort()).toEqual(['mysteryScrews', 'secondMachineChoice']);
    expect(unlocksAt(7)).toHaveLength(0);
  });

  it('describes four phases with descending win rates', () => {
    expect(PHASES).toHaveLength(4);
    for (let i = 1; i < PHASES.length; i++) {
      expect(PHASES[i]!.targetWinRate[0]).toBeLessThan(PHASES[i - 1]!.targetWinRate[0]);
    }
    expect(phaseForLevel(5).phase).toBe('beginner');
    expect(phaseForLevel(500).phase).toBe('expert');
  });
});

// --- streak ------------------------------------------------------------------

describe('Workbench Streak forgiveness (§7)', () => {
  const fresh = (): StreakState => ({ count: 0, best: 0, lastWinDay: null, greaseUsedAt: null, pausedUntil: null });
  const day = (n: number): string => localDay(Date.parse('2026-03-01T12:00:00') + n * 86_400_000);

  it('ticks on consecutive days and is idempotent within a day', () => {
    const s = fresh();
    expect(tickStreak(s, day(0))).toBe('ticked');
    expect(tickStreak(s, day(0))).toBe('already_today');
    expect(tickStreak(s, day(1))).toBe('ticked');
    expect(s.count).toBe(2);
  });

  it('greases over one missed day instead of breaking', () => {
    const s = fresh();
    tickStreak(s, day(0));
    tickStreak(s, day(1));
    expect(tickStreak(s, day(3))).toBe('greased');
    expect(s.count).toBe(3);
    expect(s.greaseUsedAt).toBe(day(3));
  });

  it('pauses rather than resets on a second miss inside the week', () => {
    const s = fresh();
    tickStreak(s, day(0));
    tickStreak(s, day(2)); // greased
    expect(tickStreak(s, day(4))).toBe('paused');
    expect(s.pausedUntil).not.toBeNull();
    expect(s.count).toBeGreaterThan(0);
  });

  it('lets the grease allowance recharge after seven days', () => {
    const s = fresh();
    tickStreak(s, day(0));
    tickStreak(s, day(2)); // greased on day 2
    tickStreak(s, day(3));
    expect(tickStreak(s, day(12))).toBe('reset');
    tickStreak(s, day(13));
    expect(tickStreak(s, day(15))).toBe('greased');
  });

  it('resets only after 3+ missed days, and never erases the record', () => {
    const s = fresh();
    for (let d = 0; d < 6; d++) tickStreak(s, day(d));
    expect(s.count).toBe(6);
    expect(tickStreak(s, day(12))).toBe('reset');
    expect(s.count).toBe(1);
    expect(s.best).toBe(6);
  });
});

// --- save --------------------------------------------------------------------

describe('save merging (§15)', () => {
  it('moves progress forward, unions collections, keeps the better streak', () => {
    const local = newSave();
    const remote = newSave();
    local.levelIdx = 40;
    remote.levelIdx = 55;
    local.wallet.gears = 900;
    remote.wallet.gears = 300;
    local.albums.gramophone = { parts: ['gramophone.0'], keystones: 1, startedAt: 100, purchasedBolts: 0 };
    remote.albums.gramophone = { parts: ['gramophone.1'], keystones: 3, startedAt: 50, purchasedBolts: 1 };
    local.streak.count = 2;
    local.streak.best = 9;
    remote.streak.count = 6;
    remote.streak.best = 6;

    const merged = mergeSaves(local, remote);
    expect(merged.levelIdx).toBe(55);
    expect(merged.wallet.gears).toBe(900);
    expect(merged.albums.gramophone!.parts.sort()).toEqual(['gramophone.0', 'gramophone.1']);
    expect(merged.albums.gramophone!.keystones).toBe(3);
    expect(merged.albums.gramophone!.startedAt).toBe(50);
    expect(merged.streak.count).toBe(6);
    // §15: the losing snapshot never costs the player their record.
    expect(merged.streak.best).toBe(9);
  });
});

// --- analytics ---------------------------------------------------------------

describe('difficulty watchlist (§16)', () => {
  it('flags a board that drifts out of band, quits high, or over-sells save-me', () => {
    const ok = { failRate: 0.2, quitRate: 0.01, saveMeRate: 0.15 };
    expect(needsReview(ok, 0.25)).toBe(false);
    expect(needsReview({ ...ok, failRate: 0.31 }, 0.25)).toBe(true);
    expect(needsReview({ ...ok, quitRate: 0.05 }, 0.25)).toBe(true);
    expect(needsReview({ ...ok, saveMeRate: 0.3 }, 0.25)).toBe(true);
  });

  it('states every KPI as a band with a launch value inside it', () => {
    for (const k of KPI_TARGETS) {
      expect(k.launchValue).toBeGreaterThanOrEqual(k.min);
      expect(k.launchValue).toBeLessThanOrEqual(k.max);
    }
  });
});
