/**
 * GDD §4 "Progression System" — phases, the unlock schedule, and the reasons.
 *
 * The `why` field is not decoration. Every gate in this table exists because
 * something has to be true about the player before the feature lands, and
 * keeping the reason next to the number is what stops a later LiveOps tweak
 * from quietly moving the Restoration Pass in front of the value proof.
 */

export type Phase = 'beginner' | 'intermediate' | 'advanced' | 'expert';

export interface PhaseDef {
  readonly phase: Phase;
  readonly from: number;
  readonly to: number;
  readonly playerState: string;
  readonly targetWinRate: readonly [number, number];
}

export const PHASES: readonly PhaseDef[] = [
  { phase: 'beginner', from: 1, to: 20, playerState: 'Learning the verb', targetWinRate: [0.97, 1.0] },
  { phase: 'intermediate', from: 21, to: 120, playerState: 'Planning consciously', targetWinRate: [0.85, 0.9] },
  { phase: 'advanced', from: 121, to: 400, playerState: 'Fluent; chases stars and events', targetWinRate: [0.78, 0.85] },
  { phase: 'expert', from: 401, to: Infinity, playerState: 'Mastery identity', targetWinRate: [0.72, 0.8] },
];

export function phaseForLevel(levelIdx: number): PhaseDef {
  return PHASES.find((p) => levelIdx >= p.from && levelIdx <= p.to) ?? PHASES[PHASES.length - 1]!;
}

export type FeatureId =
  | 'tray'
  | 'barQueue'
  | 'partCrates'
  | 'workshop'
  | 'dailyMissions'
  | 'rustedScrews'
  | 'streak'
  | 'oilCan'
  | 'restorationPass'
  | 'linkedBolts'
  | 'undoWrench'
  | 'goldenBolts'
  | 'magnet'
  | 'glassPlates'
  | 'spareRack'
  | 'league'
  | 'mysteryScrews'
  | 'fourBars'
  | 'secondMachineChoice';

export interface UnlockDef {
  readonly id: FeatureId;
  readonly name: string;
  readonly level: number;
  readonly why: string;
}

/** GDD §4 "Unlock Schedule", verbatim gates and rationales. */
export const UNLOCKS: readonly UnlockDef[] = [
  { id: 'tray', name: 'Parts tray', level: 2, why: 'Core tension, taught by one forced screw' },
  { id: 'barQueue', name: 'Bar queue preview', level: 3, why: 'Planning needs to see one move ahead' },
  { id: 'partCrates', name: 'Part crates', level: 5, why: 'Meta seed inside the first session' },
  { id: 'workshop', name: 'Workshop + Gramophone album', level: 9, why: 'Hook lands after competence, before novelty fades' },
  { id: 'dailyMissions', name: 'Daily missions', level: 12, why: 'Habit scaffolding once the verb is fluent' },
  { id: 'rustedScrews', name: 'Rusted screws', level: 18, why: 'First mechanic twist at first competence plateau' },
  { id: 'streak', name: 'Workbench Streak', level: 20, why: 'Only meaningful once D2+ return exists' },
  { id: 'oilCan', name: 'Oil Can booster', level: 24, why: 'Sold as the answer to rust the player has felt' },
  { id: 'restorationPass', name: 'Restoration Pass', level: 25, why: 'Monetization after value proof, pre-D7' },
  { id: 'linkedBolts', name: 'Linked bolts', level: 30, why: 'Sequencing depth for fluent players' },
  { id: 'undoWrench', name: 'Undo Wrench booster', level: 32, why: 'Answers self-inflicted tray mistakes' },
  { id: 'goldenBolts', name: 'Golden bolts (gilded plates)', level: 35, why: 'Rarity lands once crate rhythm is internalized' },
  { id: 'magnet', name: 'Magnet booster', level: 40, why: 'Power tool once boards are big enough to warrant it' },
  { id: 'glassPlates', name: 'Glass plates', level: 45, why: 'Order-consequence mechanic for planners' },
  { id: 'spareRack', name: 'Spare Rack booster', level: 48, why: 'Pre-board planning purchase' },
  { id: 'league', name: 'Workbench League', level: 50, why: 'Comparison only after skill identity forms' },
  { id: 'secondMachineChoice', name: 'Second machine choice', level: 60, why: 'Autonomy once one album is understood' },
  { id: 'mysteryScrews', name: 'Mystery screws', level: 60, why: 'Risk mechanic for confident players' },
  { id: 'fourBars', name: '4-bar wide boards', level: 80, why: 'Screen-density ceiling raised late' },
];

export const UNLOCK_BY_ID = new Map(UNLOCKS.map((u) => [u.id, u]));

export function isUnlocked(id: FeatureId, levelIdx: number): boolean {
  const u = UNLOCK_BY_ID.get(id);
  return u ? levelIdx >= u.level : true;
}

/** Everything that becomes available exactly at this level — drives the unlock card. */
export function unlocksAt(levelIdx: number): readonly UnlockDef[] {
  return UNLOCKS.filter((u) => u.level === levelIdx);
}

// ---------------------------------------------------------------------------
// §4 "Reward Pacing Rules"
// ---------------------------------------------------------------------------

/**
 * "A big moment lands at least every 2 days of modal play." Chapter badges,
 * machine milestones, event rewards and league results all count; this is the
 * check the LiveOps calendar is audited against.
 */
export const MAX_DAYS_BETWEEN_BIG_MOMENTS = 2;

/** §2 Goal Gradient: chapters end at round numbers and earn a badge. */
export function isChapterBadgeLevel(levelIdx: number): boolean {
  return levelIdx % 40 === 0;
}
