/**
 * Part crates and golden bolts (GDD §10 "Meta Game", §2 "Variable Rewards").
 *
 * Two commitments from §8's anti-dark-pattern list are enforced here in code,
 * not in copy:
 *   - "Odds for all crates published; pity timers visible." `CRATE_ODDS` is the
 *     single source of truth for both the roll and the odds panel, so the
 *     printed numbers cannot drift from the real ones.
 *   - "No bad-luck part streaks" (§19): the golden bolt pity counter is a hard
 *     guarantee, and duplicates can be re-rolled once via rewarded video.
 */

import { Rng } from '../sim/rng.js';
import { currentMachineForLevel, dupeValue, MACHINES, MACHINE_BY_ID, type MachineDef, type PartDef } from '../content/machines.js';

/** §10: "contents 70% current-machine part, 25% any-machine part, 5% golden bolt". */
export const CRATE_ODDS = {
  currentMachinePart: 0.7,
  anyMachinePart: 0.25,
  goldenBolt: 0.05,
} as const;

/** §10: part crates land on every 3rd win. A/B test T5 trials every 2nd for levels 1–40. */
export const CRATE_EVERY_N_WINS = 3;

/** §10: gilded plates drop a bolt roughly every 10 boards, guaranteed by 12. */
export const BOLT_NATURAL_RATE = 0.1;
export const BOLT_PITY = 12;

/** §10: Epics drop only from hard-band boards, events, and the pass. */
export const EPIC_SOURCES = ['hard', 'showcase', 'event', 'pass'] as const;

export type CrateContentType = 'current_part' | 'any_part' | 'golden_bolt';

export interface CrateResult {
  readonly type: CrateContentType;
  readonly part?: PartDef;
  readonly machineId?: string;
  readonly bolts: number;
  /** True when the player already owned this part — offers the §8 Bolt Re-roll. */
  readonly duplicate: boolean;
  /** Gears paid out for a duplicate, at the declining §5 rate. */
  readonly dupeGears: number;
}

export interface CrateContext {
  readonly levelIdx: number;
  /** machineId → owned part ids. */
  readonly owned: ReadonlyMap<string, ReadonlySet<string>>;
  /** Which album the player elected to favour, once two are open (§10, level 60+). */
  readonly favouredMachineId?: string;
  /** Hard/showcase boards are the only in-level source of Epics. */
  readonly allowEpic: boolean;
}

function unownedParts(machine: MachineDef, owned: ReadonlySet<string> | undefined, allowEpic: boolean): PartDef[] {
  return machine.parts.filter((p) => !owned?.has(p.id) && (allowEpic || p.rarity !== 'epic'));
}

/**
 * Roll one crate. `doubled` (the §8 2× Part Crate rewarded video) rolls twice —
 * it amplifies a reward the player already earned rather than replacing play,
 * which is the §2 Intrinsic-Protection guardrail.
 */
export function openCrate(ctx: CrateContext, rng: Rng, doubled = false): CrateResult[] {
  const rolls = doubled ? 2 : 1;
  const out: CrateResult[] = [];
  for (let i = 0; i < rolls; i++) out.push(rollOne(ctx, rng));
  return out;
}

function rollOne(ctx: CrateContext, rng: Rng): CrateResult {
  const current = ctx.favouredMachineId
    ? (MACHINE_BY_ID.get(ctx.favouredMachineId) ?? currentMachineForLevel(ctx.levelIdx))
    : currentMachineForLevel(ctx.levelIdx);

  const type = rng.weighted<CrateContentType>(
    ['current_part', 'any_part', 'golden_bolt'],
    [CRATE_ODDS.currentMachinePart, CRATE_ODDS.anyMachinePart, CRATE_ODDS.goldenBolt],
  );

  if (type === 'golden_bolt') {
    return { type, bolts: 1, duplicate: false, dupeGears: 0 };
  }

  const pool =
    type === 'current_part'
      ? [current]
      : MACHINES.filter((m) => m.levelFrom <= ctx.levelIdx + 40); // don't spoil machines far ahead

  // Prefer a part the player is missing; fall back to a duplicate, which pays
  // gears and offers the re-roll rather than reading as a dead crate.
  const candidates = pool.flatMap((m) =>
    unownedParts(m, ctx.owned.get(m.id), ctx.allowEpic).map((p) => ({ machine: m, part: p })),
  );

  if (candidates.length > 0) {
    const pick = rng.pick(candidates);
    return { type, part: pick.part, machineId: pick.machine.id, bolts: 0, duplicate: false, dupeGears: 0 };
  }

  const fallbackMachine = rng.pick(pool);
  const part = rng.pick(fallbackMachine.parts);
  const dupeIndex = ctx.owned.get(fallbackMachine.id)?.size ?? 0;
  return {
    type,
    part,
    machineId: fallbackMachine.id,
    bolts: 0,
    duplicate: true,
    dupeGears: dupeValue(Math.min(3, Math.floor(dupeIndex / 4))),
  };
}

/**
 * The gilded-plate roll, run when a board is about to start.
 * `boardsSinceBolt` is the visible pity counter — §2 renders it as a wrench
 * meter filling toward "guaranteed find".
 */
export function shouldBoardBeGilded(boardsSinceBolt: number, rng: Rng): boolean {
  if (boardsSinceBolt >= BOLT_PITY - 1) return true;
  return rng.next() < BOLT_NATURAL_RATE;
}

/** The published odds panel. Rendered straight from the table it rolls against. */
export function publishedOdds(): { label: string; pct: string }[] {
  return [
    { label: 'Part for the machine you’re restoring', pct: `${(CRATE_ODDS.currentMachinePart * 100).toFixed(0)}%` },
    { label: 'Part for any machine', pct: `${(CRATE_ODDS.anyMachinePart * 100).toFixed(0)}%` },
    { label: 'Golden bolt', pct: `${(CRATE_ODDS.goldenBolt * 100).toFixed(0)}%` },
  ];
}

/** Album completion: parts fill the ordinary slots, golden bolts fill the keystones. */
export function albumProgress(
  machine: MachineDef,
  ownedParts: ReadonlySet<string>,
  boltsMounted: number,
): { parts: number; partsTotal: number; bolts: number; boltsTotal: number; complete: boolean; pct: number } {
  const parts = ownedParts.size;
  const partsTotal = machine.parts.length;
  const bolts = Math.min(boltsMounted, machine.goldenBolts);
  const complete = parts >= partsTotal && bolts >= machine.goldenBolts;
  const pct = (parts + bolts) / (partsTotal + machine.goldenBolts);
  return { parts, partsTotal, bolts, boltsTotal: machine.goldenBolts, complete, pct };
}
