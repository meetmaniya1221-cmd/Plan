/**
 * The solver bot (GDD §6 "Production at Scale").
 *
 * Two jobs, both run against the *same* BoardSim the phone runs:
 *
 *  1. `solve()` proves a zero-booster win line exists. This is the guarantee
 *     behind §8's anti-dark-pattern commitment #2 ("no pay-to-progress walls
 *     disguised as difficulty — every board solvable zero-booster, verified by
 *     solver bot") and behind §19's mitigation for the tray-feels-unfair risk.
 *
 *  2. `predictFailRate()` plays the board a few hundred times with a modelled
 *     casual player and reports how often they jam. §6 asks for ±4pts against
 *     live data; the skill distribution is the calibration knob, exposed here
 *     rather than buried so it can be re-fit monthly from BigQuery.
 *
 * On mystery screws: `solve()` searches with perfect information. That is the
 * correct criterion — a careful player can always defer a mystery screw until
 * the tray has room for any outcome, so a perfect-information line existing
 * means the board is never a forced guess. The fail-rate bot, by contrast, is
 * blindfolded to unrevealed colours, because the player is.
 */

import { BoardSim } from './boardSim.js';
import { Rng } from './rng.js';
import { BAR_SLOTS, type BoardDef, type ScrewColor } from './types.js';

export interface SolveResult {
  readonly solvable: boolean;
  /** Screw ids in the order a winning player frees them. Empty when unsolvable. */
  readonly line: readonly number[];
  /** States expanded. Hitting `nodeCap` returns `solvable: false` with `exhausted: false`. */
  readonly nodes: number;
  /** True when the search space was fully explored (so `false` really means unsolvable). */
  readonly exhausted: boolean;
  /**
   * Fraction of positions along the winning line where the player had exactly
   * one legal move. High values mean the board plays itself — §6 wants real
   * decisions, so Board Forge rejects boards above `MAX_FORCED_RATIO`.
   */
  readonly forcedMoveRatio: number;
  /** Mean legal moves per position along the line — the board's breathing room. */
  readonly avgBranching: number;
}

export interface FailRateResult {
  readonly failRate: number;
  /**
   * 95% Wilson interval on `failRate`. The fail rate is an estimate from a
   * finite number of simulated players, not a measurement — at 300 trials the
   * standard error near 10% is about 1.7pts, which is wider than half the
   * medium band. Anything comparing a board to its band must compare the
   * interval, or it is just testing the seed.
   */
  readonly ci: readonly [lo: number, hi: number];
  readonly trials: number;
  readonly meanTaps: number;
  /** Share of trials where the tray reached its warning state — §16 `tray_warning`. */
  readonly warningRate: number;
  /** Share of trials that would have been offered save-me. */
  readonly overflowRate: number;
  readonly cleanClearRate: number;
}

const DEFAULT_NODE_CAP = 250_000;

/** Wilson score interval — well behaved for small n and proportions near 0. */
export function wilsonInterval(successes: number, n: number, z = 1.96): [lo: number, hi: number] {
  if (n === 0) return [0, 1];
  const p = successes / n;
  const d = 1 + (z * z) / n;
  const centre = p + (z * z) / (2 * n);
  const spread = z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n));
  return [Math.max(0, (centre - spread) / d), Math.min(1, (centre + spread) / d)];
}

/** True when a measured fail rate is consistent with the band, given the noise. */
export function intervalOverlapsBand(ci: readonly [number, number], failMin: number, failMax: number): boolean {
  return ci[1] >= failMin && ci[0] <= failMax;
}

/** Boards where more than this share of moves are forced feel like a cutscene. */
export const MAX_FORCED_RATIO = 0.85;

// ---------------------------------------------------------------------------
// Move scoring — shared by the search's move ordering and the player model
// ---------------------------------------------------------------------------

interface ScoreOpts {
  /** When false the scorer refuses to look at unrevealed mystery colours. */
  readonly perfectInfo: boolean;
}

function scoreMove(sim: BoardSim, screwId: number, opts: ScoreOpts): number {
  const def = sim.def;
  const screw = def.screws.find((s) => s.id === screwId)!;
  const state = sim.getScrewState(screwId)!;
  const trayFill = sim.getTray().length;
  const traySize = sim.getTraySize();
  const headroom = traySize - trayFill;

  // A mystery screw the player hasn't seen: score the gamble, not the answer.
  if (!opts.perfectInfo && !state.revealed) {
    const openColors = new Set(sim.getBars().map((b) => b.color));
    // Rough odds it lands somewhere useful, from the colours currently open.
    const pBar = openColors.size / new Set(def.screws.map((s) => s.color)).size;
    return pBar * 12 - (1 - pBar) * (6 + (traySize - headroom) * 5);
  }

  const route = sim.routePreview(screwId);
  if (route === null) return -1000; // jams the board

  let score = 0;
  if (route.to === 'bar') {
    score += 12;
    const bar = sim.getBars().find((b) => b.queueIdx === route.queueIdx)!;
    // Completing a bar packs it, opens the next colour and can drain the tray.
    if (bar.slots.length === BAR_SLOTS - 1) score += 18 + Math.min(trayFill, 3) * 4;
  } else {
    score -= 6 + trayFill * 5;
    if (headroom <= 1) score -= 25;
  }

  // Two taps is two chances to change your mind, but it costs tempo.
  if (screw.type === 'rusted' && state.loosened < 1) score -= 2;

  // Freeing the last screw of a plate reveals a layer — always worth something.
  const plateScrewsLeft = def.screws.filter(
    (s) => s.plateId === screw.plateId && !sim.getScrewState(s.id)!.freed,
  ).length;
  if (plateScrewsLeft === 1) score += 8;

  return score;
}

// ---------------------------------------------------------------------------
// 1. Solvability
// ---------------------------------------------------------------------------

export function solve(def: BoardDef, nodeCap = DEFAULT_NODE_CAP): SolveResult {
  return solveFrom(new BoardSim(def), nodeCap);
}

/**
 * Solve from an arbitrary mid-board position.
 *
 * This is what backs §8's anti-dark-pattern commitment #5: "save-me never
 * appears unless the rescue genuinely makes the board winnable (solver check)".
 * The client forks the live sim, grants the extra tray hole, and asks this
 * whether a win still exists before it is allowed to offer the ad.
 */
export function solveFrom(root: BoardSim, nodeCap = DEFAULT_NODE_CAP): SolveResult {
  if (root.getStatus() === 'won') {
    return { solvable: true, line: [], nodes: 0, exhausted: true, forcedMoveRatio: 0, avgBranching: 0 };
  }
  if (root.getStatus() !== 'playing') {
    return { solvable: false, line: [], nodes: 0, exhausted: true, forcedMoveRatio: 0, avgBranching: 0 };
  }

  const visited = new Set<string>();
  const line: number[] = [];
  const branching: number[] = [];
  let nodes = 0;
  let capHit = false;

  const dfs = (sim: BoardSim): boolean => {
    if (nodes >= nodeCap) {
      capHit = true;
      return false;
    }
    nodes++;

    const key = sim.stateKey();
    if (visited.has(key)) return false;
    visited.add(key);

    const moves = sim.legalMoves();
    if (moves.length === 0) return false; // deadlock

    // Best-first: chase bar completions before tray dumps.
    const scored = moves
      .map((id) => ({ id, score: scoreMove(sim, id, { perfectInfo: true }) }))
      .sort((a, b) => b.score - a.score);

    for (const { id } of scored) {
      const next = sim.fork();
      // A rusted screw is one *decision*, even though it is two taps.
      next.tap(id);
      if (next.getScrewState(id)!.freed === false && next.getStatus() === 'playing') next.tap(id);

      const status = next.getStatus();
      if (status === 'lost' || status === 'overflow_pending') continue; // no boosters allowed

      line.push(id);
      branching.push(moves.length);
      if (status === 'won') return true;
      if (dfs(next)) return true;
      line.pop();
      branching.pop();
    }
    return false;
  };

  const solvable = dfs(root);
  const forced = branching.filter((b) => b === 1).length;

  return {
    solvable,
    line: solvable ? [...line] : [],
    nodes,
    exhausted: !capHit,
    forcedMoveRatio: branching.length > 0 ? forced / branching.length : 0,
    avgBranching: branching.length > 0 ? branching.reduce((a, b) => a + b, 0) / branching.length : 0,
  };
}

// ---------------------------------------------------------------------------
// 2. Fail-rate prediction
// ---------------------------------------------------------------------------

/**
 * The modelled player population. `skill` is the probability of taking the
 * best-scoring move rather than a plausible-but-worse one; the range is the
 * calibration surface for §6's ±4pts promise. Re-fit from live
 * `board_result` + `screw_freed` data monthly.
 */
export const PLAYER_MODEL = {
  minSkill: 0.55,
  maxSkill: 0.97,
  /** Even a careless player rarely picks the single worst option available. */
  sloppyTopN: 3,
} as const;

export function predictFailRate(def: BoardDef, trials = 240, seed: number | string = def.id): FailRateResult {
  const rng = new Rng(seed);
  let fails = 0;
  let warnings = 0;
  let overflows = 0;
  let cleanClears = 0;
  let taps = 0;

  for (let t = 0; t < trials; t++) {
    const skill = PLAYER_MODEL.minSkill + rng.next() * (PLAYER_MODEL.maxSkill - PLAYER_MODEL.minSkill);
    const sim = new BoardSim(def);
    let sawWarning = false;
    let guard = def.screws.length * 4 + 32;

    while (sim.getStatus() === 'playing' && guard-- > 0) {
      const moves = sim.legalMoves();
      if (moves.length === 0) break; // deadlock counts as a loss

      const scored = moves
        .map((id) => ({ id, score: scoreMove(sim, id, { perfectInfo: false }) }))
        .sort((a, b) => b.score - a.score);

      const pick =
        rng.next() < skill
          ? scored[0]!
          : scored[Math.min(rng.int(PLAYER_MODEL.sloppyTopN), scored.length - 1)]!;

      const res = sim.tap(pick.id);
      for (const e of res.events) if (e.kind === 'tray_warning') sawWarning = true;
      // Finish a rusted screw the player committed to.
      if (sim.getStatus() === 'playing' && !sim.getScrewState(pick.id)!.freed) sim.tap(pick.id);
    }

    if (sawWarning) warnings++;
    if (sim.getStatus() === 'overflow_pending') {
      overflows++;
      // Fail-rate is measured *without* the rescue — save-me is upside, not a crutch.
      fails++;
    } else if (sim.getStatus() !== 'won') {
      fails++;
    } else if (sim.isCleanClear()) {
      cleanClears++;
    }
    taps += sim.tapCount();
  }

  return {
    failRate: fails / trials,
    ci: wilsonInterval(fails, trials),
    trials,
    meanTaps: taps / trials,
    warningRate: warnings / trials,
    overflowRate: overflows / trials,
    cleanClearRate: cleanClears / trials,
  };
}

// ---------------------------------------------------------------------------
// Structural sanity — cheap checks that run before the expensive search
// ---------------------------------------------------------------------------

export interface StructureIssue {
  readonly code:
    | 'screw_off_plate'
    | 'orphan_screw'
    | 'plate_without_screws'
    | 'color_not_multiple_of_three'
    | 'bar_queue_mismatch'
    | 'link_order_duplicate'
    | 'no_reachable_screw';
  readonly detail: string;
}

/**
 * Structural validation. Runs in microseconds and catches the generator bugs
 * that would otherwise burn a full search — Board Forge calls this first.
 */
export function validateStructure(def: BoardDef): StructureIssue[] {
  const issues: StructureIssue[] = [];
  const plates = new Map(def.plates.map((p) => [p.id, p]));

  const colorCounts = new Map<ScrewColor, number>();
  for (const s of def.screws) {
    const plate = plates.get(s.plateId);
    if (!plate) {
      issues.push({ code: 'orphan_screw', detail: `screw ${s.id} references missing plate ${s.plateId}` });
      continue;
    }
    if (!plate.cells.some((c) => c[0] === s.cell[0] && c[1] === s.cell[1])) {
      issues.push({
        code: 'screw_off_plate',
        detail: `screw ${s.id} at (${s.cell[0]},${s.cell[1]}) is not on plate ${s.plateId}`,
      });
    }
    colorCounts.set(s.color, (colorCounts.get(s.color) ?? 0) + 1);
  }

  for (const p of def.plates) {
    if (!def.screws.some((s) => s.plateId === p.id)) {
      issues.push({ code: 'plate_without_screws', detail: `plate ${p.id} is pinned by nothing and falls at t=0` });
    }
  }

  // Every colour must divide into whole bars, or leftovers squat in the tray
  // for the rest of the board and quietly eat the player's headroom.
  const barCounts = new Map<ScrewColor, number>();
  for (const c of def.barQueue) barCounts.set(c, (barCounts.get(c) ?? 0) + 1);
  for (const [color, n] of colorCounts) {
    if (n % BAR_SLOTS !== 0) {
      issues.push({ code: 'color_not_multiple_of_three', detail: `${color} has ${n} screws` });
    }
    if ((barCounts.get(color) ?? 0) * BAR_SLOTS !== n) {
      issues.push({
        code: 'bar_queue_mismatch',
        detail: `${color}: ${n} screws but ${(barCounts.get(color) ?? 0) * BAR_SLOTS} bar slots`,
      });
    }
  }

  const seenLinks = new Set<string>();
  for (const s of def.screws) {
    if (s.linkGroup === undefined) continue;
    const k = `${s.linkGroup}:${s.linkOrder}`;
    if (seenLinks.has(k)) {
      issues.push({ code: 'link_order_duplicate', detail: `link group ${s.linkGroup} has two screws at order ${s.linkOrder}` });
    }
    seenLinks.add(k);
  }

  if (def.screws.length > 0 && new BoardSim(def).legalMoves().length === 0) {
    issues.push({ code: 'no_reachable_screw', detail: 'board opens with zero legal taps' });
  }

  return issues;
}
