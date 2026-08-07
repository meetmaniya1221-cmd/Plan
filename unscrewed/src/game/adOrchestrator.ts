/**
 * GDD §8 "Monetization Plan" — the AdOrchestrator module from §15.
 *
 * The stance is rewarded-video-forward: ads are opt-in value exchanges wrapped
 * in game fiction, and interstitials are a bounded tax on wins only. Every rule
 * below is a hard gate rather than a guideline, because §19 lists ad fatigue as
 * a top-three churn risk and the mitigation is "hard caps, never-zones".
 *
 * Banners: none, deliberately (§8 "The screen belongs to the screws").
 */

export type RvPlacement =
  | 'save_me'
  | 'double_crate'
  | 'free_toolbox'
  | 'spare_slot'
  | 'double_first_win'
  | 'pass_stamps'
  | 'bolt_reroll';

export interface RvPlacementDef {
  readonly id: RvPlacement;
  readonly trigger: string;
  readonly reward: string;
  readonly psychology: string;
  /** Caps are per calendar day unless the id says per board. */
  readonly dailyCap: number;
  readonly perBoardCap?: number;
}

export const RV_PLACEMENTS: Record<RvPlacement, RvPlacementDef> = {
  save_me: {
    id: 'save_me',
    trigger: 'Tray overflow moment',
    reward: '+1 temp tray hole + 15s guidance',
    psychology: 'Loss aversion at its peak; rescues sunk effort',
    dailyCap: Infinity,
    perBoardCap: 1,
  },
  double_crate: {
    id: 'double_crate',
    trigger: 'Every 3rd-win crate',
    reward: 'Doubles crate contents',
    psychology: 'Amplifies an owned reward; no ad = still paid',
    dailyCap: 4,
  },
  free_toolbox: {
    id: 'free_toolbox',
    trigger: 'Daily, from the workshop shelf',
    reward: '1 random booster',
    psychology: 'Daily gift ritual; habit cue',
    dailyCap: 1,
  },
  spare_slot: {
    id: 'spare_slot',
    trigger: 'Pre-board on hard bands',
    reward: 'Spare Rack effect, free',
    psychology: 'Planning players buy insurance with time',
    dailyCap: 2,
  },
  double_first_win: {
    id: 'double_first_win',
    trigger: 'First win of the day',
    reward: '+30 → +60 gears',
    psychology: 'Sweetens the habit anchor',
    dailyCap: 1,
  },
  pass_stamps: {
    id: 'pass_stamps',
    trigger: 'Pass screen, daily',
    reward: '+5 Blueprint Stamps',
    psychology: 'Goal-gradient assist near tiers',
    dailyCap: 1,
  },
  bolt_reroll: {
    id: 'bolt_reroll',
    trigger: 'Part crate showing a duplicate',
    reward: 'Re-roll the duplicate once',
    psychology: 'Rescues the worst crate outcome; protects crate trust',
    dailyCap: 2,
  },
};

/** §8 "Interstitial Rules (exact)". */
export const INTERSTITIAL_RULES = {
  /** Remote-config tunable; A/B test T1 (§17) trials 120s. */
  cooldownS: 90,
  dailyCap: 8,
  skippableAfterS: 5,
  /** Never below this level — A/B test T2 trials 21. */
  minLevel: 16,
  /** An interstitial within this window of a rewarded video reads as an ad wall. */
  minSecondsAfterRv: 3,
} as const;

export interface AdState {
  /** Epoch ms of the last ad of any kind. */
  lastAdAt: number;
  lastRvAt: number;
  interstitialsToday: number;
  rvShownToday: Partial<Record<RvPlacement, number>>;
  /** Set by the No-Ads IAP. Permanent and restorable across devices (§8). */
  noAds: boolean;
  /** Reset on every board_start. */
  saveMeUsedThisBoard: number;
  boardsThisSession: number;
}

export function newAdState(): AdState {
  return {
    lastAdAt: 0,
    lastRvAt: 0,
    interstitialsToday: 0,
    rvShownToday: {},
    noAds: false,
    saveMeUsedThisBoard: 0,
    boardsThisSession: 0,
  };
}

export interface InterstitialContext {
  readonly levelIdx: number;
  /** §8: "Only after win screens. Never after a fail, never mid-board." */
  readonly result: 'win' | 'fail' | 'quit';
  readonly justCompletedMachine: boolean;
  readonly isFinalBoardOfEvent: boolean;
  readonly inNightShiftLastTenMinutes: boolean;
  readonly now: number;
}

export interface AdDecision {
  readonly show: boolean;
  /** Why not — logged so the ad-load dashboards can explain a low fill day. */
  readonly reason: string;
}

/**
 * The full §8 gate. Ordered cheapest-first, and every rejection names the rule
 * it failed so `inter_shown` gaps are explainable rather than mysterious.
 */
export function shouldShowInterstitial(state: AdState, ctx: InterstitialContext): AdDecision {
  if (state.noAds) return { show: false, reason: 'no_ads_owner' };
  if (ctx.result !== 'win') return { show: false, reason: 'not_a_win' };
  if (ctx.levelIdx < INTERSTITIAL_RULES.minLevel) return { show: false, reason: 'never_zone_early_levels' };
  // §2 Peak-End: interstitials never run on the game's engineered peaks.
  if (ctx.justCompletedMachine) return { show: false, reason: 'never_zone_machine_completion' };
  if (ctx.isFinalBoardOfEvent) return { show: false, reason: 'never_zone_event_final' };
  if (ctx.inNightShiftLastTenMinutes) return { show: false, reason: 'never_zone_night_shift_tail' };
  // §8: "never on first board of a session".
  if (state.boardsThisSession <= 1) return { show: false, reason: 'never_zone_first_board' };
  if (state.interstitialsToday >= INTERSTITIAL_RULES.dailyCap) return { show: false, reason: 'daily_cap' };

  const sinceRv = (ctx.now - state.lastRvAt) / 1000;
  if (state.lastRvAt > 0 && sinceRv < INTERSTITIAL_RULES.minSecondsAfterRv) {
    return { show: false, reason: 'too_soon_after_rv' };
  }
  const sinceAd = (ctx.now - state.lastAdAt) / 1000;
  if (state.lastAdAt > 0 && sinceAd < INTERSTITIAL_RULES.cooldownS) {
    return { show: false, reason: 'cooldown' };
  }
  return { show: true, reason: 'ok' };
}

export function recordInterstitial(state: AdState, now: number): void {
  state.lastAdAt = now;
  state.interstitialsToday++;
}

export interface RvContext {
  readonly now: number;
  /**
   * §8 anti-dark-pattern #5: "save-me never appears unless the rescue genuinely
   * makes the board winnable (solver check)". The caller supplies the verdict.
   */
  readonly rescueIsReal?: boolean;
  /** Offline (§14): rewarded placements hide and brass/favour substitutes. */
  readonly online: boolean;
}

export function canOfferRv(state: AdState, placement: RvPlacement, ctx: RvContext): AdDecision {
  if (!ctx.online) return { show: false, reason: 'offline' };
  const def = RV_PLACEMENTS[placement];

  if (placement === 'save_me') {
    if (ctx.rescueIsReal === false) return { show: false, reason: 'rescue_not_real' };
    if (state.saveMeUsedThisBoard >= (def.perBoardCap ?? 1)) {
      // §2's Ethical Line: "save-me is offered once per board, never chained".
      return { show: false, reason: 'per_board_cap' };
    }
    return { show: true, reason: 'ok' };
  }

  const shown = state.rvShownToday[placement] ?? 0;
  if (shown >= def.dailyCap) return { show: false, reason: 'daily_cap' };
  return { show: true, reason: 'ok' };
}

export function recordRv(state: AdState, placement: RvPlacement, now: number): void {
  state.rvShownToday[placement] = (state.rvShownToday[placement] ?? 0) + 1;
  state.lastRvAt = now;
  state.lastAdAt = now;
  if (placement === 'save_me') state.saveMeUsedThisBoard++;
}

export function onBoardStart(state: AdState): void {
  state.saveMeUsedThisBoard = 0;
  state.boardsThisSession++;
}

export function onNewDay(state: AdState): void {
  state.interstitialsToday = 0;
  state.rvShownToday = {};
}

// ---------------------------------------------------------------------------
// IAP catalogue (§8) — display data only; no purchase path is wired here.
// ---------------------------------------------------------------------------

export interface IapDef {
  readonly sku: string;
  readonly name: string;
  readonly usd: number;
  readonly contents: string;
  readonly whyTheyBuy: string;
  readonly guardrail: string;
}

export const IAP_CATALOG: readonly IapDef[] = [
  {
    sku: 'starter_kit',
    name: 'Starter Kit',
    usd: 2.99,
    contents: '300 brass + 5 Oil Cans + 3 Spare Racks + 1 golden bolt',
    whyTheyBuy: 'First hard-band friction meets a one-time obvious deal',
    guardrail: 'One per account; no countdown; shown only after level 12 and a first fail',
  },
  {
    sku: 'no_ads',
    name: 'No-Ads',
    usd: 6.99,
    contents: 'Removes interstitials forever; keeps opt-in RV; +1 daily Free Toolbox',
    whyTheyBuy: 'Buys calm; the RV bonus makes it additive, not defensive',
    guardrail: 'Permanent, restorable across devices; RVs stay 100% optional',
  },
  {
    sku: 'restoration_pass',
    name: 'Restoration Pass',
    usd: 4.99,
    contents: 'Premium season track: 220 brass, 6 golden bolts, cosmetic set, 2× crates at tiers 10/20/30',
    whyTheyBuy: 'Collection acceleration for the curator identity',
    guardrail: 'Final tier reachable by day 26 of free modal play; cosmetics return after 2 seasons',
  },
  { sku: 'brass_1', name: 'Brass Pouch', usd: 1.99, contents: '120 brass', whyTheyBuy: 'Entry rung', guardrail: 'Ladder value printed in store' },
  { sku: 'brass_2', name: 'Brass Tin', usd: 4.99, contents: '340 brass', whyTheyBuy: 'Best first step-up', guardrail: 'No first-purchase-only inflation' },
  { sku: 'brass_3', name: 'Brass Crate', usd: 9.99, contents: '750 brass', whyTheyBuy: 'Mid rung', guardrail: 'Value/$ rises monotonically' },
  { sku: 'brass_4', name: 'Brass Chest', usd: 19.99, contents: '1,650 brass', whyTheyBuy: 'Mid-high rung', guardrail: 'Spend-pacing notice fires at $19.99/day' },
  { sku: 'brass_5', name: 'Brass Vault', usd: 49.99, contents: '4,500 brass', whyTheyBuy: 'High rung', guardrail: 'No limited offers for suspected minors' },
  { sku: 'brass_6', name: 'Brass Foundry', usd: 99.99, contents: '9,800 brass', whyTheyBuy: 'Top rung', guardrail: 'Self-serve purchase limits in settings' },
  {
    sku: 'weekend_toolbelt',
    name: 'Weekend Toolbelt',
    usd: 3.99,
    contents: '8 mixed boosters + 30 stamps',
    whyTheyBuy: 'Event-weekend convenience',
    guardrail: 'Identical value always; availability window ≥72h, no fake scarcity',
  },
];

/** §8 anti-dark-pattern #3: no countdown under 24h on any real-money offer. */
export const MIN_OFFER_WINDOW_HOURS = 24;
/** §2 Ethical Line: soft spend-pacing notice, remote-config tunable. */
export const SPEND_PACING_NOTICE_USD_PER_DAY = 19.99;
