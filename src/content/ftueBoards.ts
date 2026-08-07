/**
 * The first five boards, authored by hand (GDD §14 "Tutorial Flow").
 *
 * These are not generated. The FTUE carries a 94% completion target and each
 * board has exactly one job, so each stack is placed deliberately:
 *
 *   1. The verb. Six screws, two plates, two colours, zero text. One screw is
 *      buried so the second half of the board is gated behind the first plate
 *      dropping — the player learns occlusion by watching, not by reading.
 *   2. The tray. A yellow screw is reachable on turn one and yellow's bar is
 *      fourth in a three-bar queue, so it *must* go to the tray. Packing red
 *      then slides yellow in and drains it — one forced screw teaches both the
 *      tray and the drain.
 *   3. Bar packing. All three yellows sit on the top plate: three taps, one
 *      clank, and the queued colour slides in where the player can see it.
 *   4. The reveal. Four layers in a strict chain — each plate that falls
 *      unblocks exactly one screw on the layer below it.
 *   5. Mild pressure. Five colours against three bars, with blue and green
 *      reachable early and homeless until something packs. First part crate.
 *
 * Every board is asserted solvable by the solver bot in tests/ftue.test.ts.
 */

import type { BoardDef, Cell, PlateDef, PlateMaterial, ScrewColor, ScrewDef } from '../sim/types.js';

function plate(id: number, layer: number, x0: number, y0: number, x1: number, y1: number, material: PlateMaterial): PlateDef {
  const cells: Cell[] = [];
  for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) cells.push([x, y] as const);
  return { id, layer, cells, material };
}

let nextScrewId = 0;
function screw(plateId: number, x: number, y: number, color: ScrewColor): ScrewDef {
  return { id: nextScrewId++, plateId, cell: [x, y] as const, color, type: 'normal' };
}

function board(
  levelIdx: number,
  gridW: number,
  gridH: number,
  plates: PlateDef[],
  screws: ScrewDef[],
  barQueue: ScrewColor[],
  parTimeS: number,
): BoardDef {
  return {
    id: `ftue-${levelIdx}`,
    levelIdx,
    gridW,
    gridH,
    plates,
    screws,
    barQueue,
    activeBars: 3,
    traySize: 5,
    parTimeS,
    band: 'easy',
  };
}

// --- Board 1: the verb -------------------------------------------------------
// The blue screw at (1,1) hides under the steel plate, so the board plays in
// two beats: clear the steel, watch it clatter, finish the wood underneath.
nextScrewId = 0;
const B1 = board(
  1,
  3,
  3,
  [plate(0, 0, 0, 0, 2, 2, 'wood'), plate(1, 1, 0, 0, 2, 1, 'steel')],
  [
    screw(1, 0, 0, 'red'),
    screw(1, 1, 0, 'red'),
    screw(1, 2, 0, 'red'),
    screw(0, 0, 2, 'blue'),
    screw(0, 2, 2, 'blue'),
    screw(0, 1, 1, 'blue'),
  ],
  ['red', 'blue'],
  30,
);

// --- Board 2: the tray -------------------------------------------------------
// Bars open as red / blue / green. The yellow on the top plate has nowhere to
// go — "No bar for teal? It waits in the tray."
nextScrewId = 0;
const B2 = board(
  2,
  4,
  4,
  [
    plate(0, 0, 0, 0, 3, 3, 'wood'),
    plate(1, 1, 0, 0, 3, 1, 'steel'),
    plate(2, 1, 0, 2, 3, 2, 'wood'),
    plate(3, 2, 1, 0, 2, 1, 'steel'),
  ],
  [
    screw(3, 1, 0, 'red'),
    screw(3, 2, 0, 'red'),
    screw(3, 2, 1, 'yellow'),
    screw(1, 0, 0, 'red'),
    screw(1, 3, 0, 'blue'),
    screw(1, 1, 1, 'blue'),
    screw(2, 0, 2, 'green'),
    screw(2, 2, 2, 'green'),
    screw(2, 3, 2, 'blue'),
    screw(0, 0, 3, 'green'),
    screw(0, 1, 3, 'yellow'),
    screw(0, 3, 3, 'yellow'),
  ],
  ['red', 'blue', 'green', 'yellow'],
  40,
);

// --- Board 3: bar packing ----------------------------------------------------
// Three yellows on the roof: tap, tap, tap, clank. Green is queued in plain
// sight so the pack-away visibly pulls it in.
nextScrewId = 0;
const B3 = board(
  3,
  4,
  4,
  [
    plate(0, 0, 0, 0, 3, 3, 'wood'),
    plate(1, 1, 0, 0, 1, 2, 'steel'),
    plate(2, 1, 2, 0, 3, 2, 'wood'),
    plate(3, 2, 1, 0, 2, 1, 'steel'),
  ],
  [
    screw(3, 1, 0, 'yellow'),
    screw(3, 2, 0, 'yellow'),
    screw(3, 1, 1, 'yellow'),
    screw(1, 0, 0, 'red'),
    screw(1, 0, 1, 'red'),
    screw(1, 0, 2, 'red'),
    screw(2, 3, 0, 'blue'),
    screw(2, 3, 1, 'blue'),
    screw(2, 2, 2, 'blue'),
    screw(0, 0, 3, 'green'),
    screw(0, 2, 3, 'green'),
    screw(0, 3, 3, 'green'),
  ],
  ['yellow', 'red', 'blue', 'green'],
  40,
);

// --- Board 4: the reveal -----------------------------------------------------
// A four-link chain. Every plate that falls unblocks exactly one screw below
// it, so the camera has something specific to nudge toward each time.
nextScrewId = 0;
const B4 = board(
  4,
  4,
  4,
  [
    plate(0, 0, 0, 0, 3, 3, 'wood'),
    plate(1, 1, 0, 0, 3, 1, 'steel'),
    plate(2, 2, 0, 0, 2, 1, 'wood'),
    plate(3, 3, 1, 0, 2, 1, 'steel'),
  ],
  [
    screw(3, 1, 0, 'yellow'),
    screw(3, 2, 1, 'yellow'),
    screw(3, 1, 1, 'yellow'),
    screw(2, 0, 0, 'green'),
    screw(2, 2, 0, 'green'),
    screw(2, 0, 1, 'green'),
    screw(1, 3, 0, 'blue'),
    screw(1, 3, 1, 'blue'),
    screw(1, 1, 1, 'blue'),
    screw(0, 0, 3, 'red'),
    screw(0, 3, 3, 'red'),
    screw(0, 0, 0, 'red'),
  ],
  ['yellow', 'green', 'blue', 'red'],
  45,
);

// --- Board 5: mild pressure + first crate ------------------------------------
// Five colours, three bars. Blue and green are reachable from turn one and
// have no home until something packs — the first real ordering decision.
nextScrewId = 0;
const B5 = board(
  5,
  4,
  4,
  [
    plate(0, 0, 0, 0, 3, 3, 'wood'),
    plate(1, 1, 0, 0, 1, 2, 'steel'),
    plate(2, 1, 2, 0, 3, 2, 'wood'),
    plate(3, 2, 0, 0, 2, 1, 'steel'),
    plate(4, 3, 1, 0, 2, 1, 'steel'),
  ],
  [
    screw(4, 1, 0, 'purple'),
    screw(4, 2, 0, 'purple'),
    screw(4, 2, 1, 'purple'),
    screw(3, 0, 1, 'yellow'),
    screw(3, 1, 1, 'yellow'),
    screw(3, 2, 1, 'yellow'),
    screw(1, 0, 0, 'blue'),
    screw(1, 0, 2, 'blue'),
    screw(1, 1, 2, 'blue'),
    screw(2, 3, 0, 'green'),
    screw(2, 3, 2, 'green'),
    screw(2, 2, 2, 'green'),
    screw(0, 0, 3, 'red'),
    screw(0, 2, 3, 'red'),
    screw(0, 3, 3, 'red'),
  ],
  ['purple', 'yellow', 'red', 'blue', 'green'],
  55,
);

export const FTUE_BOARDS: readonly BoardDef[] = [B1, B2, B3, B4, B5];

/** What each FTUE board is allowed to say, and when (§14: highlight + 4-word label). */
export interface FtueHint {
  readonly levelIdx: number;
  /** Shown only if the player has not already done the thing (§14 skip logic). */
  readonly label: string;
  /** ms of inaction before the hint fires. A/B test T6 runs 2.5s vs 4.0s. */
  readonly delayMs: number;
  readonly target: 'screw' | 'tray' | 'bar' | 'queue' | 'crate';
}

export const FTUE_HINTS: readonly FtueHint[] = [
  { levelIdx: 1, label: '', delayMs: 2500, target: 'screw' },
  { levelIdx: 2, label: 'No bar? Tray waits.', delayMs: 2500, target: 'tray' },
  { levelIdx: 3, label: 'Three fills a bar.', delayMs: 2500, target: 'bar' },
  { levelIdx: 3, label: 'Next colour, queued.', delayMs: 4000, target: 'queue' },
  { levelIdx: 4, label: 'Something under there.', delayMs: 3000, target: 'screw' },
  { levelIdx: 5, label: 'Parts crate — open it.', delayMs: 2000, target: 'crate' },
];

export function ftueBoard(levelIdx: number): BoardDef | undefined {
  return FTUE_BOARDS.find((b) => b.levelIdx === levelIdx);
}
