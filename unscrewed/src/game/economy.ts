/**
 * GDD §5 "Economy Design".
 *
 * Everything here is remote-config shaped: the tables are plain data so
 * Foreman (§15) can stage a price or drop change at 5% → 50% → 100% without a
 * client release. The values below are the launch defaults.
 *
 * Two structural commitments live in this file rather than in a doc:
 *   - There is no energy and there are no lives (§5 "Energy — deliberately
 *     absent"). Because play is unlimited, every daily bonus is capped, so
 *     grinding cannot inflate the economy.
 *   - Win rewards are flat per band (§5 Balancing Rules): difficulty is never
 *     "paid more to suffer more".
 */

import type { Band } from '../sim/types.js';

export type Currency = 'gears' | 'brass' | 'bolts' | 'stamps' | 'keys';

export interface Wallet {
  gears: number;
  brass: number;
  /** Golden bolts — keystone slots only, never spendable on boosters. */
  bolts: number;
  /** Blueprint Stamps — the Restoration Pass season currency. */
  stamps: number;
  /** Toolbox Keys — 3 opens the Vault bonus board. */
  keys: number;
}

export const STARTING_WALLET: Wallet = { gears: 0, brass: 0, bolts: 0, stamps: 0, keys: 0 };

/** §5 Anti-Inflation: soft cap displays a spend prompt; it never confiscates. */
export const GEAR_SOFT_CAP = 5000;
export const BOOSTER_INVENTORY_CAP = 9;

// ---------------------------------------------------------------------------
// Boosters (§5 "Booster Pricing")
// ---------------------------------------------------------------------------

export type BoosterId = 'oilCan' | 'undoWrench' | 'magnet' | 'spareRack';

export interface BoosterDef {
  readonly id: BoosterId;
  readonly name: string;
  readonly effect: string;
  readonly gearPrice: number;
  /** Charged only for the shortfall — the store never converts brass → gears. */
  readonly brassTopUp: number;
  readonly unlockLevel: number;
  /** Chosen before the board starts rather than during it. */
  readonly preBoard: boolean;
}

export const BOOSTERS: Record<BoosterId, BoosterDef> = {
  oilCan: {
    id: 'oilCan',
    name: 'Oil Can',
    effect: 'Instantly loosens one rusted screw',
    gearPrice: 150,
    brassTopUp: 15,
    unlockLevel: 24,
    preBoard: false,
  },
  undoWrench: {
    id: 'undoWrench',
    name: 'Undo Wrench',
    effect: 'Returns the last screw from the tray to the board',
    gearPrice: 100,
    brassTopUp: 10,
    unlockLevel: 32,
    preBoard: false,
  },
  magnet: {
    id: 'magnet',
    name: 'Magnet',
    effect: 'Pulls all screws of one chosen colour into their bar or tray',
    gearPrice: 250,
    brassTopUp: 25,
    unlockLevel: 40,
    preBoard: false,
  },
  spareRack: {
    id: 'spareRack',
    name: 'Spare Rack',
    effect: '+1 tray hole for this board',
    gearPrice: 200,
    brassTopUp: 20,
    unlockLevel: 48,
    preBoard: true,
  },
};

/** §5 "Save-me": rewarded video is primary, brass is the impatience path. */
export const SAVE_ME_BRASS = 60;

/**
 * The top-up rule (§5): "the buy button simply completes a booster purchase
 * when gears are short (transparent line item: '120 gears + 8 brass')".
 * Returns null when the wallet cannot cover it even with brass.
 */
export interface PurchaseQuote {
  readonly gears: number;
  readonly brass: number;
  readonly line: string;
}

export function quoteBooster(booster: BoosterDef, wallet: Wallet): PurchaseQuote | null {
  if (wallet.gears >= booster.gearPrice) {
    return { gears: booster.gearPrice, brass: 0, line: `${booster.gearPrice} gears` };
  }
  const shortfall = booster.gearPrice - wallet.gears;
  // Brass covers the shortfall pro-rata against the booster's stated top-up.
  const brass = Math.ceil((shortfall / booster.gearPrice) * booster.brassTopUp);
  if (wallet.brass < brass) return null;
  return {
    gears: wallet.gears,
    brass,
    line: `${wallet.gears} gears + ${brass} brass`,
  };
}

// ---------------------------------------------------------------------------
// Rewards (§5 "Daily & Weekly Reward Tables")
// ---------------------------------------------------------------------------

/** §5: flat per band — 28 / 30 / 34 / 38. */
export const WIN_GEARS: Record<Band, number> = {
  easy: 28,
  medium: 30,
  hard: 34,
  showcase: 38,
};

export const DAILY = {
  /** First win of the day pays double; a rewarded video takes it to +60 (§8). */
  firstWinBonusGears: 30,
  firstWinRvBonusGears: 60,
  /** §5: win-stamps cap at 25/day so unlimited play cannot inflate the pass. */
  stampsPerWin: 1,
  stampsPerWinCap: 25,
  missionCount: 3,
  missionGears: 40,
  missionStamps: 10,
  /** 3 consecutive wins without a fail = 1 key, capped at 3/day. */
  keysPerStreakOfThree: 1,
  keyDailyCap: 3,
  vaultKeyCost: 3,
} as const;

/** §7 "Daily Login vs. Daily First Win" — login is deliberately the smaller pull. */
export const LOGIN_ARC: readonly { day: number; gears?: number; stamps?: number; brass?: number; booster?: BoosterId; key?: boolean }[] = [
  { day: 1, gears: 40 },
  { day: 2, gears: 60 },
  { day: 3, booster: 'oilCan' },
  { day: 4, gears: 80, stamps: 5 },
  { day: 5, booster: 'undoWrench' },
  { day: 6, gears: 100 },
  { day: 7, brass: 10, key: true },
];

/** §7 "Workbench Streak": 20 → 60 gears by day 7, then flat with a weekly brass bonus. */
export function streakReward(day: number): { gears: number; brass: number } {
  const d = Math.max(1, Math.min(7, day));
  const gears = Math.round(20 + ((d - 1) / 6) * 40);
  return { gears, brass: day > 0 && day % 7 === 0 ? 10 : 0 };
}

export const WEEKLY_CHEST = { brass: 20, gears: 300, boosters: 2 } as const;

/** §7 Restoration Pass: 30 tiers, 45 stamps each, tier 1 free on first open. */
export const PASS = {
  tiers: 30,
  stampsPerTier: 45,
  seasonDays: 28,
  priceUsd: 4.99,
  /** §2 Endowed Progress — a 0% bar is the least-clicked object in mobile UI. */
  freeTierOnOpen: 1,
} as const;

// ---------------------------------------------------------------------------
// Wallet helpers
// ---------------------------------------------------------------------------

export function credit(wallet: Wallet, currency: Currency, amount: number): void {
  wallet[currency] = Math.max(0, wallet[currency] + amount);
}

export function canAfford(wallet: Wallet, cost: Partial<Wallet>): boolean {
  return (Object.keys(cost) as (keyof Wallet)[]).every((k) => wallet[k] >= (cost[k] ?? 0));
}

export function debit(wallet: Wallet, cost: Partial<Wallet>): boolean {
  if (!canAfford(wallet, cost)) return false;
  for (const k of Object.keys(cost) as (keyof Wallet)[]) wallet[k] -= cost[k] ?? 0;
  return true;
}

/** §5: earnings above the soft cap still land — the cap prompts, it never takes. */
export function isOverSoftCap(wallet: Wallet): boolean {
  return wallet.gears > GEAR_SOFT_CAP;
}

// ---------------------------------------------------------------------------
// Balance rails (§5 "Balancing Rules") — asserted by tests/economy.test.ts
// ---------------------------------------------------------------------------

export const BALANCE_RAILS = {
  /** Payers may finish a machine at most this much faster than free players. */
  maxPayerAdvantage: 2.0,
  /** Free users must clear this many boosters/day from vault + RV + events. */
  freeBoosterFloorPerDay: 1.5,
  /** booster_deficit must not exceed this multiple for non-payers. */
  maxBoosterDeficit: 2.0,
  /** §10: hard cap on purchased bolts so collection stays play-first. */
  maxPurchasedBoltsPerMachine: 2,
  goldenBoltBrassPrice: 150,
  /** §5: modelled free daily earn. */
  modelledDailyGearEarn: 850,
  modelledDailyGearSink: 1000,
} as const;
