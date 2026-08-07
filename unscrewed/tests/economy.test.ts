/**
 * The §5 economy rails and the §8 ad rules. These are the tests that stop a
 * later "quick tune" from quietly breaking a stated commitment.
 */

import { describe, expect, it } from 'vitest';
import {
  BALANCE_RAILS,
  BOOSTERS,
  DAILY,
  GEAR_SOFT_CAP,
  LOGIN_ARC,
  PASS,
  canAfford,
  credit,
  debit,
  isOverSoftCap,
  quoteBooster,
  streakReward,
  WIN_GEARS,
  type Wallet,
} from '../src/game/economy.js';
import {
  canOfferRv,
  INTERSTITIAL_RULES,
  newAdState,
  onBoardStart,
  onNewDay,
  recordInterstitial,
  recordRv,
  RV_PLACEMENTS,
  shouldShowInterstitial,
  MIN_OFFER_WINDOW_HOURS,
} from '../src/game/adOrchestrator.js';

const wallet = (over: Partial<Wallet> = {}): Wallet => ({ gears: 0, brass: 0, bolts: 0, stamps: 0, keys: 0, ...over });

describe('currencies', () => {
  it('credits, debits, and refuses what it cannot afford', () => {
    const w = wallet({ gears: 100 });
    credit(w, 'gears', 50);
    expect(w.gears).toBe(150);
    expect(canAfford(w, { gears: 200 })).toBe(false);
    expect(debit(w, { gears: 200 })).toBe(false);
    expect(w.gears).toBe(150);
    expect(debit(w, { gears: 150 })).toBe(true);
    expect(w.gears).toBe(0);
  });

  it('never lets a balance go negative', () => {
    const w = wallet({ gears: 10 });
    credit(w, 'gears', -100);
    expect(w.gears).toBe(0);
  });

  it('prompts rather than confiscates above the soft cap', () => {
    const w = wallet({ gears: GEAR_SOFT_CAP + 500 });
    expect(isOverSoftCap(w)).toBe(true);
    // The overflow is still in the wallet — §5 is explicit that it is a prompt.
    expect(w.gears).toBe(GEAR_SOFT_CAP + 500);
  });
});

describe('booster pricing (§5)', () => {
  it('charges plain gears when the wallet covers it', () => {
    const q = quoteBooster(BOOSTERS.oilCan, wallet({ gears: 500 }));
    expect(q).toEqual({ gears: 150, brass: 0, line: '150 gears' });
  });

  it('tops up with brass and shows the split as a line item', () => {
    const q = quoteBooster(BOOSTERS.oilCan, wallet({ gears: 120, brass: 50 }));
    expect(q).toMatchObject({ gears: 120 });
    expect(q!.brass).toBeGreaterThan(0);
    expect(q!.line).toMatch(/^120 gears \+ \d+ brass$/);
  });

  it('refuses rather than converting brass into gears outright', () => {
    expect(quoteBooster(BOOSTERS.magnet, wallet({ gears: 0, brass: 0 }))).toBeNull();
  });

  it('never charges more brass than the stated top-up', () => {
    for (const b of Object.values(BOOSTERS)) {
      const q = quoteBooster(b, wallet({ gears: 0, brass: 999 }));
      expect(q!.brass).toBeLessThanOrEqual(b.brassTopUp);
    }
  });
});

describe('reward rails (§5)', () => {
  it('pays flat per band — never more for suffering more', () => {
    // The spread across the whole difficulty range is a rounding error, not an
    // incentive to farm hard boards.
    expect(WIN_GEARS.showcase / WIN_GEARS.easy).toBeLessThan(1.5);
    expect(WIN_GEARS.easy).toBe(28);
    expect(WIN_GEARS.showcase).toBe(38);
  });

  it('caps every daily bonus, because play is unlimited', () => {
    expect(DAILY.stampsPerWinCap).toBeGreaterThan(0);
    expect(DAILY.keyDailyCap).toBeGreaterThan(0);
    expect(Number.isFinite(DAILY.stampsPerWinCap)).toBe(true);
    expect(Number.isFinite(DAILY.keyDailyCap)).toBe(true);
  });

  it('scales the streak from 20 to 60 gears across a week', () => {
    expect(streakReward(1).gears).toBe(20);
    expect(streakReward(7).gears).toBe(60);
    expect(streakReward(7).brass).toBe(10);
    expect(streakReward(30).gears).toBe(60); // flat after day 7
  });

  it('runs a seven-day login arc', () => {
    expect(LOGIN_ARC).toHaveLength(7);
    expect(LOGIN_ARC.map((d) => d.day)).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  it('keeps the pass finishable inside the season', () => {
    const needed = PASS.tiers * PASS.stampsPerTier;
    // Wins alone (capped) plus three daily missions must clear the finish line
    // by day 26 of 28 — §7's "lean-in, not a wall".
    const dailyStamps = DAILY.stampsPerWinCap + DAILY.missionCount * DAILY.missionStamps;
    expect(dailyStamps * 26).toBeGreaterThanOrEqual(needed);
  });

  it('runs a soft daily gear deficit so gears stay worth spending', () => {
    expect(BALANCE_RAILS.modelledDailyGearSink).toBeGreaterThan(BALANCE_RAILS.modelledDailyGearEarn);
  });

  it('caps how much faster money can make a machine', () => {
    expect(BALANCE_RAILS.maxPayerAdvantage).toBeLessThanOrEqual(2.0);
    expect(BALANCE_RAILS.maxPurchasedBoltsPerMachine).toBe(2);
  });
});

describe('interstitial rules (§8)', () => {
  const ctx = (over = {}) => ({
    levelIdx: 50,
    result: 'win' as const,
    justCompletedMachine: false,
    isFinalBoardOfEvent: false,
    inNightShiftLastTenMinutes: false,
    now: 1_000_000,
    ...over,
  });

  const readyState = () => {
    const s = newAdState();
    s.boardsThisSession = 5;
    return s;
  };

  it('shows after a win once the gates are clear', () => {
    expect(shouldShowInterstitial(readyState(), ctx()).show).toBe(true);
  });

  it('never runs after a fail or a quit', () => {
    expect(shouldShowInterstitial(readyState(), ctx({ result: 'fail' }))).toMatchObject({ show: false, reason: 'not_a_win' });
    expect(shouldShowInterstitial(readyState(), ctx({ result: 'quit' })).show).toBe(false);
  });

  it('never runs in levels 1–15', () => {
    for (let l = 1; l < INTERSTITIAL_RULES.minLevel; l++) {
      expect(shouldShowInterstitial(readyState(), ctx({ levelIdx: l })).show).toBe(false);
    }
  });

  it('protects the peaks: machine completion, event finals, Night Shift tail', () => {
    expect(shouldShowInterstitial(readyState(), ctx({ justCompletedMachine: true })).reason).toBe('never_zone_machine_completion');
    expect(shouldShowInterstitial(readyState(), ctx({ isFinalBoardOfEvent: true })).reason).toBe('never_zone_event_final');
    expect(shouldShowInterstitial(readyState(), ctx({ inNightShiftLastTenMinutes: true })).reason).toBe('never_zone_night_shift_tail');
  });

  it('never runs on the first board of a session', () => {
    const s = newAdState();
    onBoardStart(s);
    expect(shouldShowInterstitial(s, ctx()).reason).toBe('never_zone_first_board');
  });

  it('honours the 90s cooldown', () => {
    const s = readyState();
    recordInterstitial(s, 1_000_000);
    expect(shouldShowInterstitial(s, ctx({ now: 1_000_000 + 60_000 })).reason).toBe('cooldown');
    expect(shouldShowInterstitial(s, ctx({ now: 1_000_000 + 91_000 })).show).toBe(true);
  });

  it('never stacks an interstitial straight onto a rewarded video', () => {
    const s = readyState();
    recordRv(s, 'double_crate', 1_000_000);
    expect(shouldShowInterstitial(s, ctx({ now: 1_000_001 })).reason).toBe('too_soon_after_rv');
  });

  it('caps the day at 8', () => {
    const s = readyState();
    s.interstitialsToday = INTERSTITIAL_RULES.dailyCap;
    expect(shouldShowInterstitial(s, ctx()).reason).toBe('daily_cap');
  });

  it('shows nothing at all to a No-Ads owner', () => {
    const s = readyState();
    s.noAds = true;
    expect(shouldShowInterstitial(s, ctx()).reason).toBe('no_ads_owner');
  });
});

describe('rewarded video rules (§8)', () => {
  const online = { now: 1_000_000, online: true };

  it('offers save-me once per board and never chains it', () => {
    const s = newAdState();
    onBoardStart(s);
    expect(canOfferRv(s, 'save_me', { ...online, rescueIsReal: true }).show).toBe(true);
    recordRv(s, 'save_me', online.now);
    expect(canOfferRv(s, 'save_me', { ...online, rescueIsReal: true }).reason).toBe('per_board_cap');
    onBoardStart(s);
    expect(canOfferRv(s, 'save_me', { ...online, rescueIsReal: true }).show).toBe(true);
  });

  it('refuses save-me when the rescue would not actually save the board', () => {
    const s = newAdState();
    onBoardStart(s);
    expect(canOfferRv(s, 'save_me', { ...online, rescueIsReal: false }).reason).toBe('rescue_not_real');
  });

  it('hides every placement offline', () => {
    const s = newAdState();
    for (const p of Object.keys(RV_PLACEMENTS) as (keyof typeof RV_PLACEMENTS)[]) {
      expect(canOfferRv(s, p, { now: 0, online: false, rescueIsReal: true }).reason).toBe('offline');
    }
  });

  it('enforces each placement daily cap and resets it on rollover', () => {
    const s = newAdState();
    for (let i = 0; i < RV_PLACEMENTS.double_crate.dailyCap; i++) recordRv(s, 'double_crate', online.now);
    expect(canOfferRv(s, 'double_crate', online).reason).toBe('daily_cap');
    onNewDay(s);
    expect(canOfferRv(s, 'double_crate', online).show).toBe(true);
  });

  it('keeps the projected ads/DAU mix rewarded-forward', () => {
    const rvCapacity = Object.values(RV_PLACEMENTS)
      .filter((p) => Number.isFinite(p.dailyCap))
      .reduce((a, p) => a + p.dailyCap, 0);
    // §8 targets ≥60% RV share against an 8/day interstitial cap.
    expect(rvCapacity).toBeGreaterThan(INTERSTITIAL_RULES.dailyCap);
  });

  it('never puts a countdown under 24h on real money', () => {
    expect(MIN_OFFER_WINDOW_HOURS).toBeGreaterThanOrEqual(24);
  });
});
