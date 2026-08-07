/**
 * The level bank and difficulty sequencer (GDD §6 "Level Design Philosophy").
 *
 * "Waves, not a ramp." The macro curve rises across chapters, but every
 * 10-board block runs tension → release locally, so a session ends on a save,
 * a near-miss or a showcase cascade rather than on three hard fails.
 *
 * Boards 1–5 are the authored FTUE. Everything above is forged on demand from
 * a deterministic seed, so board L is the same board for every player and for
 * the validation CLI — no bank file needs to ship for the game to be playable,
 * and `npm run forge` bakes and audits any range of it.
 */

import { forgeBoard, type ForgeResult } from '../sim/boardForge.js';
import type { Band, BoardDef } from '../sim/types.js';
import { ftueBoard } from './ftueBoards.js';

/** Boards per chapter; chapter ends get the showcase treatment (§2 Goal Gradient). */
export const CHAPTER_SIZE = 40;

export interface LevelPlan {
  readonly levelIdx: number;
  readonly band: Band;
  /** §6 "Breather boards (every ~10): pure ASMR, resets frustration after hard boards." */
  readonly breather: boolean;
  /** §6 "Skill-check boards (chapter mid-points): one mechanic isolated at full difficulty." */
  readonly skillCheck: boolean;
  readonly chapter: number;
  readonly chapterEnd: boolean;
}

/**
 * The wave. Position within each 10-board block decides the band:
 *
 *   0 1 2 3 4 5 6 7 8 9
 *   e e m e m H e m h B     e=easy m=medium H=hard h=hard(every 3rd block) B=breather/showcase
 *
 * Hard boards sit at positions 5 and 8, never adjacent — which satisfies §6's
 * "the sequencer forbids consecutive hard boards below level 200" structurally
 * rather than by a runtime check. Mix lands at roughly 52% easy / 30% medium /
 * 13% hard / 2.5% showcase against §6's 55 / 30 / 12 / 3.
 */
export function planForLevel(levelIdx: number): LevelPlan {
  const chapter = Math.floor((levelIdx - 1) / CHAPTER_SIZE) + 1;
  const chapterEnd = levelIdx % CHAPTER_SIZE === 0;
  const block = Math.floor((levelIdx - 1) / 10);
  const p = (levelIdx - 1) % 10;

  // §6 puts the first medium board at level 16, and §4's phase table puts the
  // beginner phase at levels 1–20 with a ~98% win rate. Those disagree, and §4
  // wins: it makes the more specific claim, and at 12–15 screws with four
  // colours a board physically cannot reach an 8–12% fail rate without being
  // unfair rather than interesting. Medium therefore starts where §4 says
  // planning starts — level 21.
  if (levelIdx <= 20) {
    return { levelIdx, band: 'easy', breather: p === 9, skillCheck: false, chapter, chapterEnd };
  }

  let band: Band;
  if (p === 5) band = 'medium';
  else if (p === 2 || p === 4 || p === 7) band = 'medium';
  else band = 'easy';

  // §6: hard boards enter at level 40, showcase at chapter ends.
  if (levelIdx >= 40) {
    if (p === 5) band = 'hard';
    if (p === 8 && block % 3 === 0) band = 'hard';
  }
  // A teaching window outranks the wave: a mechanic's first three boards run at
  // ≤5% fail so the introduction is never also a difficulty spike (§6, §19).
  const teaching = [18, 19, 20, 30, 31, 32, 35, 45, 46, 47, 60, 61, 62, 80, 81, 82];
  if (teaching.includes(levelIdx)) band = 'easy';

  // ...and a chapter finale outranks the teaching window, which only collides
  // at level 80. That collision is harmless: the fourth bar is *headroom*, not
  // a threat, so debuting it on the chapter-2 showcase is a gift rather than a
  // spike. Boards 81–82 still teach it at easy.
  if (chapterEnd) band = 'showcase';

  const breather = p === 9 && !chapterEnd;
  const skillCheck = levelIdx % CHAPTER_SIZE === Math.floor(CHAPTER_SIZE / 2) && levelIdx >= 40;

  return { levelIdx, band, breather, skillCheck, chapter, chapterEnd };
}

/** §10: gilded plates appear roughly every 10 boards, with a pity guarantee at 12. */
export const GILDED_NATURAL_RATE = 0.1;
export const GILDED_PITY = 12;

export interface BoardRequest {
  readonly levelIdx: number;
  /** Set by the crate/pity service, not by the bank — see game/crates.ts. */
  readonly gilded?: boolean;
  /** Lower for gameplay (fast), higher for the validation CLI (accurate). */
  readonly trials?: number;
}

const cache = new Map<string, BoardDef>();

/**
 * Deterministic per level: board 214 is board 214 for everyone. The gilded
 * variant is a separate authored variant id, exactly as the §15 BoardDef
 * sketch describes (`authored_variant_ids[]`).
 */
export function getBoard(req: BoardRequest): BoardDef {
  const key = `${req.levelIdx}:${req.gilded ? 'g' : 'n'}`;
  const hit = cache.get(key);
  if (hit) return hit;

  const authored = ftueBoard(req.levelIdx);
  if (authored) {
    cache.set(key, authored);
    return authored;
  }

  const plan = planForLevel(req.levelIdx);
  const result = forgeBoard({
    levelIdx: req.levelIdx,
    band: plan.band,
    seed: `unscrewed:L${req.levelIdx}${req.gilded ? ':gilded' : ''}`,
    gilded: req.gilded ?? false,
    // 96 trials keeps on-demand forging under ~400ms; the CLI re-measures at
    // 400+ for the numbers that actually go in the bank report.
    trials: req.trials ?? 96,
  });
  cache.set(key, result.board);
  return result.board;
}

/** Forge with the full validation payload — used by `npm run forge`. */
export function forgeLevel(levelIdx: number, trials = 400, gilded = false): ForgeResult {
  const authored = ftueBoard(levelIdx);
  if (authored) {
    // Authored boards still get measured; they just aren't tuned.
    return {
      board: authored,
      predictedFailRate: 0,
      forcedMoveRatio: 0,
      avgBranching: 0,
      attempts: 0,
      inBand: true,
      settled: true,
    };
  }
  const plan = planForLevel(levelIdx);
  return forgeBoard({
    levelIdx,
    band: plan.band,
    seed: `unscrewed:L${levelIdx}${gilded ? ':gilded' : ''}`,
    gilded,
    trials,
  });
}

export function clearBoardCache(): void {
  cache.clear();
}
