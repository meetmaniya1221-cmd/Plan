/**
 * The gate every board has to pass before it can enter the bank (GDD §6
 * "Validation"). These tests are the CI form of the same checks the
 * `npm run forge` CLI runs over a whole range.
 */

import { describe, expect, it } from 'vitest';
import { BANDS, forgeBoard, MECHANIC_GATES, shapeForLevel, teachingWindowAt } from '../src/sim/boardForge.js';
import { intervalOverlapsBand, predictFailRate, solve, validateStructure } from '../src/sim/solver.js';
import { planForLevel } from '../src/content/levelBank.js';
import { BAR_SLOTS, type Band } from '../src/sim/types.js';

/**
 * Sampled from the levels the sequencer actually schedules, with the band it
 * actually assigns. Forcing a band onto a level the sequencer would never give
 * it tests a board that will never ship.
 */
const SAMPLE: [number, Band][] = [6, 16, 23, 40, 46, 63, 85, 120, 200, 301].map(
  (l) => [l, planForLevel(l).band] as [number, Band],
);

describe('Board Forge output', () => {
  for (const [levelIdx, band] of SAMPLE) {
    describe(`level ${levelIdx} (${band})`, () => {
      const result = forgeBoard({ levelIdx, band, trials: 240 });
      const b = result.board;

      it('is structurally valid', () => {
        expect(validateStructure(b)).toEqual([]);
      });

      it('has a zero-booster win line', () => {
        // §8 anti-dark-pattern #2 — no board is ever solvable only by spending.
        expect(solve(b).solvable).toBe(true);
      });

      it('divides every colour into whole bars', () => {
        const counts = new Map<string, number>();
        for (const s of b.screws) counts.set(s.color, (counts.get(s.color) ?? 0) + 1);
        for (const n of counts.values()) expect(n % BAR_SLOTS).toBe(0);
        expect(b.barQueue.length * BAR_SLOTS).toBe(b.screws.length);
      });

      it('lands inside its band', () => {
        const spec = BANDS[band];
        // Re-measure with an independent seed: a board that only sits in band
        // for the seed it was tuned against is not actually tuned. Compared as
        // an interval, because the fail rate is an estimate (see solver.ts).
        const check = predictFailRate(b, 600, `${b.id}:verify`);
        expect(intervalOverlapsBand(check.ci, spec.failMin, spec.failMax)).toBe(true);
      });

      it('leaves the player real decisions', () => {
        // A board that plays itself is not a puzzle (§6).
        if (band !== 'easy') expect(result.forcedMoveRatio).toBeLessThan(0.85);
        expect(result.avgBranching).toBeGreaterThan(1.2);
      });

      it('respects the mechanic gates', () => {
        const has = (t: string): boolean => b.screws.some((s) => s.type === t);
        if (levelIdx < MECHANIC_GATES.rusted) expect(has('rusted')).toBe(false);
        if (levelIdx < MECHANIC_GATES.linked) expect(has('linked')).toBe(false);
        if (levelIdx < MECHANIC_GATES.mystery) expect(has('mystery')).toBe(false);
        if (levelIdx < MECHANIC_GATES.gilded) expect(has('golden')).toBe(false);
        if (levelIdx < MECHANIC_GATES.glass) {
          expect(b.plates.some((p) => p.material === 'glass')).toBe(false);
        }
      });

      it('opens with something to tap', () => {
        expect(b.screws.length).toBeGreaterThan(0);
        expect(b.plates.every((p) => b.screws.some((s) => s.plateId === p.id))).toBe(true);
      });
    });
  }

  it('is deterministic: the same level forges the same board', () => {
    const a = forgeBoard({ levelIdx: 77, band: 'medium', seed: 'fixed', trials: 60 });
    const b = forgeBoard({ levelIdx: 77, band: 'medium', seed: 'fixed', trials: 60 });
    expect(JSON.stringify(a.board)).toBe(JSON.stringify(b.board));
    expect(a.predictedFailRate).toBe(b.predictedFailRate);
  });

  /**
   * §6's process does not assume the generator is perfect — it assumes boards
   * that miss their band get caught and hot-swapped to an authored variant.
   * So the contract is: nothing unsolvable ever, and the great majority of
   * boards land in band on their own. The stragglers are a designer task, and
   * `npm run forge` is what surfaces them.
   */
  it('lands the great majority of a scheduled stretch in band', () => {
    const levels = Array.from({ length: 24 }, (_, i) => 41 + i);
    const misses: string[] = [];

    for (const levelIdx of levels) {
      const band = planForLevel(levelIdx).band;
      const r = forgeBoard({ levelIdx, band, seed: `unscrewed:L${levelIdx}`, trials: 200 });
      expect(solve(r.board).solvable).toBe(true);
      expect(validateStructure(r.board)).toEqual([]);

      const spec = BANDS[band];
      const check = predictFailRate(r.board, 400, `${r.board.id}:audit`);
      if (!intervalOverlapsBand(check.ci, spec.failMin, spec.failMax)) {
        misses.push(`L${levelIdx} ${band} ${(check.failRate * 100).toFixed(1)}%`);
      }
    }

    // Reported rather than swallowed, so a regression in the tuner is visible.
    if (misses.length) console.warn(`  boards needing a designer pass: ${misses.join(', ')}`);
    expect(misses.length / levels.length).toBeLessThanOrEqual(0.15);
  });
});

describe('difficulty scaling (§4)', () => {
  it('grows screw count from ~12 toward 45', () => {
    expect(shapeForLevel(1, 'easy').screws).toBeLessThanOrEqual(15);
    expect(shapeForLevel(401, 'easy').screws).toBeGreaterThanOrEqual(42);
    expect(shapeForLevel(200, 'easy').screws).toBeGreaterThan(shapeForLevel(20, 'easy').screws);
  });

  it('grows colours from 4 toward 8 and layers from 3 toward 9', () => {
    expect(shapeForLevel(1, 'easy').colors).toBe(4);
    expect(shapeForLevel(401, 'easy').colors).toBe(8);
    expect(shapeForLevel(1, 'easy').layers).toBe(3);
    expect(shapeForLevel(401, 'easy').layers).toBe(9);
  });

  it('opens the fourth bar exactly at level 80', () => {
    expect(shapeForLevel(79, 'easy').activeBars).toBe(3);
    expect(shapeForLevel(80, 'easy').activeBars).toBe(4);
  });

  it('never raises screw count and band difficulty into an unbounded board', () => {
    for (const band of ['easy', 'medium', 'hard', 'showcase'] as Band[]) {
      expect(shapeForLevel(500, band).screws).toBeLessThanOrEqual(54);
    }
  });
});

describe('teaching windows (§6)', () => {
  it('isolates a mechanic for its first three boards', () => {
    expect(teachingWindowAt(18)).toBe('rusted');
    expect(teachingWindowAt(20)).toBe('rusted');
    expect(teachingWindowAt(21)).toBeNull();
    expect(teachingWindowAt(46)).toBe('glass');
    expect(teachingWindowAt(61)).toBe('mystery');
  });

  it('keeps teaching boards easy so an introduction is never also a spike', () => {
    for (const lvl of [18, 19, 20, 30, 31, 32, 45, 46, 47, 60, 61, 62]) {
      expect(planForLevel(lvl).band).toBe('easy');
    }
  });

  it('runs a teaching board at or under a 5% fail rate', () => {
    for (const lvl of [18, 45, 60]) {
      const r = forgeBoard({ levelIdx: lvl, band: 'easy', trials: 200 });
      expect(predictFailRate(r.board, 300).failRate).toBeLessThanOrEqual(0.05);
    }
  });
});
