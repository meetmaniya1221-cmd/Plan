/**
 * Board Forge (GDD §6 "Production at Scale").
 *
 * The in-house authoring tool, in generator form. Designers author stacks by
 * hand for showcase and chapter-final boards; everything else comes from here
 * and is validated by the same solver bot before it can enter the bank.
 *
 * The generator's central trick is that it builds boards *from a solution*:
 *
 *   1. Lay out plates and screw sockets — pure geometry, no colours yet.
 *   2. Walk a legal free order through that geometry (always exists: the
 *      topmost surviving plate is never occluded).
 *   3. Chunk that order into threes and paint each chunk one colour, then emit
 *      the bar queue in chunk order. The board is now perfectly solvable with
 *      a tray that never fills — and completely boring.
 *   4. Scramble. Swapping colours between chunks, and swapping bars in the
 *      queue, is what forces screws into the tray. Scramble count is therefore
 *      a single, monotone difficulty dial.
 *   5. Validate: structure, then a zero-booster solve, then a Monte-Carlo fail
 *      rate. Search the dial for the scramble that lands the board inside its
 *      band's target fail rate (§6).
 *
 * Because step 3 guarantees a solvable starting point, step 5 almost never
 * rejects outright — it tunes. That is what makes 60–80 validated boards/week
 * from two designers realistic.
 */

import { Rng } from './rng.js';
import { intervalOverlapsBand, MAX_FORCED_RATIO, predictFailRate, solve, validateStructure } from './solver.js';
import {
  BAR_SLOTS,
  SCREW_COLORS,
  type Band,
  type BoardDef,
  type Cell,
  type PlateDef,
  type PlateMaterial,
  type ScrewColor,
  type ScrewDef,
  type ScrewType,
} from './types.js';

// ---------------------------------------------------------------------------
// Bands (GDD §6 "Banding & Target Fail Rates")
// ---------------------------------------------------------------------------

export interface BandSpec {
  readonly band: Band;
  readonly failMin: number;
  readonly failMax: number;
  /** Reward tier, kept flat within a band — §5: never "paid more to suffer more". */
  readonly gearReward: number;
}

export const BANDS: Record<Band, BandSpec> = {
  easy: { band: 'easy', failMin: 0.0, failMax: 0.03, gearReward: 28 },
  medium: { band: 'medium', failMin: 0.08, failMax: 0.12, gearReward: 30 },
  hard: { band: 'hard', failMin: 0.18, failMax: 0.25, gearReward: 34 },
  showcase: { band: 'showcase', failMin: 0.22, failMax: 0.3, gearReward: 38 },
};

/** GDD §6 mechanic introduction schedule. A mechanic may not appear before its level. */
export const MECHANIC_GATES = {
  rusted: 18,
  linked: 30,
  gilded: 35,
  glass: 45,
  mystery: 60,
  fourBars: 80,
} as const;

/**
 * Teaching windows: the 3 boards after an introduction run the mechanic at
 * ≤5% fail, alone, before it may be mixed with anything else (§6).
 */
export const TEACHING_WINDOWS: { readonly mechanic: keyof typeof MECHANIC_GATES; readonly from: number; readonly to: number }[] = [
  { mechanic: 'rusted', from: 18, to: 20 },
  { mechanic: 'linked', from: 30, to: 32 },
  { mechanic: 'gilded', from: 35, to: 35 },
  { mechanic: 'glass', from: 45, to: 47 },
  { mechanic: 'mystery', from: 60, to: 62 },
];

export function teachingWindowAt(levelIdx: number): (keyof typeof MECHANIC_GATES) | null {
  for (const w of TEACHING_WINDOWS) {
    if (levelIdx >= w.from && levelIdx <= w.to) return w.mechanic;
  }
  return null;
}

// ---------------------------------------------------------------------------
// Difficulty scaling (GDD §4 "Difficulty Scaling Rules")
// ---------------------------------------------------------------------------

export interface BoardShape {
  readonly screws: number;
  readonly colors: number;
  readonly layers: number;
  readonly gridW: number;
  readonly gridH: number;
  readonly activeBars: number;
  readonly traySize: number;
}

/** "Screw count 12→45, colors 4→8, layers 3→9 across phases." */
export function shapeForLevel(levelIdx: number, band: Band): BoardShape {
  const t = Math.min(1, Math.max(0, (levelIdx - 1) / 400));
  const bandBump = band === 'hard' ? 1 : band === 'showcase' ? 2 : 0;

  const rawScrews = Math.round(12 + t * 33) + bandBump * 3;
  const screws = Math.max(6, Math.round(rawScrews / BAR_SLOTS) * BAR_SLOTS);
  const colors = Math.min(SCREW_COLORS.length, Math.round(4 + t * 4) + (band === 'easy' ? 0 : bandBump));
  const layers = Math.min(9, Math.round(3 + t * 6) + (band === 'easy' ? 0 : bandBump > 0 ? 1 : 0));

  // The grid has to actually hold the stack: every plate needs at least a cell,
  // and plates want ~3 cells each to look like plates rather than confetti.
  const gridW = Math.min(6, Math.max(3, 3 + Math.floor(screws / 12)));
  const gridH = Math.min(9, Math.max(4, 4 + Math.floor(screws / 9)));

  return {
    // Every colour must divide into whole bars, so the total must too.
    screws,
    colors: Math.max(2, colors),
    layers: Math.max(2, layers),
    gridW,
    gridH,
    activeBars: levelIdx >= MECHANIC_GATES.fourBars ? 4 : 3,
    // A/B test T3 (§17) runs 6 holes for levels 1–30; 5 is the shipped default.
    traySize: 5,
  };
}

// ---------------------------------------------------------------------------
// Step 1 — geometry
// ---------------------------------------------------------------------------

interface Socket {
  readonly plateId: number;
  readonly cell: Cell;
}

interface Geometry {
  readonly plates: PlateDef[];
  readonly sockets: Socket[];
}

function rectCells(x0: number, y0: number, x1: number, y1: number): Cell[] {
  const out: Cell[] = [];
  for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) out.push([x, y] as const);
  return out;
}

type Rect = readonly [x0: number, y0: number, x1: number, y1: number];

const rectArea = (r: Rect): number => (r[2] - r[0] + 1) * (r[3] - r[1] + 1);

/** Split a rect into `n` non-overlapping parts, always cutting the longer axis. */
function splitRect(rng: Rng, rect: Rect, n: number): Rect[] {
  if (n <= 1 || rectArea(rect) < 2) return [rect];
  const [x0, y0, x1, y1] = rect;
  const w = x1 - x0 + 1;
  const h = y1 - y0 + 1;

  let a: Rect;
  let b: Rect;
  if (w >= h && w >= 2) {
    const cut = x0 + rng.range(0, w - 2);
    a = [x0, y0, cut, y1];
    b = [cut + 1, y0, x1, y1];
  } else if (h >= 2) {
    const cut = y0 + rng.range(0, h - 2);
    a = [x0, y0, x1, cut];
    b = [x0, cut + 1, x1, y1];
  } else {
    return [rect];
  }

  // Give each half a share of the remaining splits proportional to its area.
  const left = Math.max(1, Math.min(n - 1, Math.round(((n * rectArea(a)) / rectArea(rect)) || 1)));
  return [...splitRect(rng, a, left), ...splitRect(rng, b, n - left)];
}

/** Spread `total` items over `buckets`, weighted toward the bottom of the stack. */
function distributeBottomHeavy(total: number, buckets: number): number[] {
  const weights = Array.from({ length: buckets }, (_, i) => buckets - i);
  const sum = weights.reduce((a, b) => a + b, 0);
  const out = weights.map((w) => Math.max(1, Math.round((total * w) / sum)));
  // Reconcile rounding drift against the exact total.
  let drift = out.reduce((a, b) => a + b, 0) - total;
  for (let i = out.length - 1; i >= 0 && drift > 0; i--) {
    while (drift > 0 && out[i]! > 1) {
      out[i]!--;
      drift--;
    }
  }
  for (let i = 0; drift < 0; i = (i + 1) % out.length) {
    out[i]!++;
    drift++;
  }
  return out;
}

/**
 * Stacks shrinking rectangles: the bottom layer spans the bench, each layer up
 * covers less of it. That silhouette is what produces §2's Curiosity Gap —
 * "a glint of teal under the steel plate, half a gilded edge showing".
 *
 * Plate count is derived from the target screw count so the board actually
 * lands on the §4 curve (12 screws → 45) instead of on whatever the geometry
 * happened to leave room for.
 */
function buildGeometry(rng: Rng, shape: BoardShape): Geometry {
  const plates: PlateDef[] = [];
  const sockets: Socket[] = [];

  const MAX_SCREWS_PER_PLATE = 4;
  const plateCount = Math.max(
    shape.layers,
    Math.min(shape.layers * 3, Math.ceil(shape.screws / 2.4)),
  );
  const perLayer = distributeBottomHeavy(plateCount, shape.layers);

  let plateId = 0;
  for (let layer = 0; layer < shape.layers; layer++) {
    const shrink = layer / Math.max(1, shape.layers);
    const want = perLayer[layer]!;
    // A layer must stay wide enough to host its plates with a cell each.
    const minCells = want;
    let w = Math.max(2, Math.round(shape.gridW * (1 - shrink * 0.55)));
    let h = Math.max(2, Math.round(shape.gridH * (1 - shrink * 0.55)));
    while (w * h < minCells && (w < shape.gridW || h < shape.gridH)) {
      if (w < shape.gridW) w++;
      else h++;
    }
    const x0 = rng.int(Math.max(1, shape.gridW - w + 1));
    const y0 = rng.int(Math.max(1, shape.gridH - h + 1));
    const rect: Rect = [x0, y0, x0 + w - 1, y0 + h - 1];

    for (const r of splitRect(rng, rect, want)) {
      const cells = rectCells(r[0], r[1], r[2], r[3]);
      if (cells.length === 0) continue;
      plates.push({ id: plateId++, layer, cells, material: 'steel' });
    }
  }

  // Distribute the screw budget: one per plate first (a plate with no screws
  // would fall at t=0), then the remainder by area, capped so plates read as
  // pinned rather than stapled.
  const budget = Math.min(
    shape.screws,
    plates.reduce((a, p) => a + Math.min(MAX_SCREWS_PER_PLATE, p.cells.length), 0),
  );
  const counts = new Map<number, number>();
  for (const p of plates) counts.set(p.id, 1);
  let placed = plates.length;

  const room = (p: PlateDef): number => Math.min(MAX_SCREWS_PER_PLATE, p.cells.length) - counts.get(p.id)!;
  const byArea = [...plates].sort((a, b) => b.cells.length - a.cells.length);
  while (placed < budget) {
    const eligible = byArea.filter((p) => room(p) > 0);
    if (eligible.length === 0) break;
    // Area-weighted so big plates carry more screws.
    const pick = rng.weighted(eligible, eligible.map((p) => p.cells.length));
    counts.set(pick.id, counts.get(pick.id)! + 1);
    placed++;
  }

  for (const p of plates) {
    const picks = rng.shuffle([...p.cells]).slice(0, counts.get(p.id)!);
    for (const c of picks) sockets.push({ plateId: p.id, cell: c });
  }

  return { plates, sockets };
}

/** A screw socket is reachable when no surviving higher plate covers its cell. */
function isCovered(plates: readonly PlateDef[], fallen: ReadonlySet<number>, socket: Socket, ownLayer: number): boolean {
  for (const p of plates) {
    if (p.layer <= ownLayer || fallen.has(p.id)) continue;
    if (p.cells.some((c) => c[0] === socket.cell[0] && c[1] === socket.cell[1])) return true;
  }
  return false;
}

/**
 * Step 2 — a legal free order through the raw geometry, before colours exist.
 * Guaranteed to terminate: the highest surviving plate is by definition
 * unoccluded, so there is always at least one reachable socket.
 */
function naturalOrder(rng: Rng, geo: Geometry): number[] | null {
  const layerOf = new Map(geo.plates.map((p) => [p.id, p.layer]));
  const remainingPerPlate = new Map<number, number>();
  for (const s of geo.sockets) remainingPerPlate.set(s.plateId, (remainingPerPlate.get(s.plateId) ?? 0) + 1);

  const freed = new Set<number>();
  const fallen = new Set<number>();
  const order: number[] = [];

  while (order.length < geo.sockets.length) {
    const legal: number[] = [];
    for (let i = 0; i < geo.sockets.length; i++) {
      if (freed.has(i)) continue;
      const s = geo.sockets[i]!;
      if (!isCovered(geo.plates, fallen, s, layerOf.get(s.plateId)!)) legal.push(i);
    }
    if (legal.length === 0) return null;

    const pick = rng.pick(legal);
    freed.add(pick);
    order.push(pick);
    const pid = geo.sockets[pick]!.plateId;
    const left = remainingPerPlate.get(pid)! - 1;
    remainingPerPlate.set(pid, left);
    if (left === 0) fallen.add(pid);
  }
  return order;
}

// ---------------------------------------------------------------------------
// Steps 3 & 4 — colours from the solution, then scramble
// ---------------------------------------------------------------------------

interface Painted {
  readonly colors: ScrewColor[];
  readonly barQueue: ScrewColor[];
}

/**
 * Paint chunks of the free order, then scramble by `chunkSwaps` colour swaps
 * between screws and `queueSwaps` transpositions of the bar queue. Zero swaps
 * is a board that solves itself; the dial upward is the tray filling up.
 */
function paint(rng: Rng, order: number[], nColors: number, chunkSwaps: number, queueSwaps: number): Painted {
  const chunks = Math.floor(order.length / BAR_SLOTS);
  const palette = SCREW_COLORS.slice(0, nColors);

  // Spread bars round-robin so no colour monopolises the early queue.
  const chunkColors: ScrewColor[] = [];
  for (let i = 0; i < chunks; i++) chunkColors.push(palette[i % palette.length]!);

  const colors: ScrewColor[] = new Array(order.length);
  for (let i = 0; i < chunks; i++) {
    for (let k = 0; k < BAR_SLOTS; k++) colors[order[i * BAR_SLOTS + k]!] = chunkColors[i]!;
  }

  // Scramble which screws carry which colour. Swapping two screws' colours
  // preserves every per-colour count, so the bar queue stays exactly right.
  for (let i = 0; i < chunkSwaps; i++) {
    const a = rng.int(order.length);
    const b = rng.int(order.length);
    const ca = colors[a]!;
    colors[a] = colors[b]!;
    colors[b] = ca;
  }

  // Bar-queue order is the strongest tray-pressure lever there is: a queue that
  // matches the natural reveal order needs no tray at all, a scrambled one
  // forces every mismatch into a hole. It gets to shuffle all the way.
  const barQueue = [...chunkColors];
  for (let i = 0; i < queueSwaps; i++) {
    const a = rng.int(barQueue.length);
    const b = rng.int(barQueue.length);
    const t = barQueue[a]!;
    barQueue[a] = barQueue[b]!;
    barQueue[b] = t;
  }

  return { colors, barQueue };
}

// ---------------------------------------------------------------------------
// Special screws & materials
// ---------------------------------------------------------------------------

interface SpecialPlan {
  readonly rusted: number;
  readonly linked: number;
  readonly mystery: number;
  readonly gilded: boolean;
  readonly glass: number;
}

function planSpecials(rng: Rng, levelIdx: number, band: Band, screwCount: number, gilded: boolean): SpecialPlan {
  const teaching = teachingWindowAt(levelIdx);
  const allow = (m: keyof typeof MECHANIC_GATES): boolean => {
    if (levelIdx < MECHANIC_GATES[m]) return false;
    // §6: a teaching window isolates its mechanic. Nothing else may share the board.
    if (teaching !== null && teaching !== m) return false;
    return true;
  };

  const density = band === 'easy' ? 0.06 : band === 'medium' ? 0.1 : 0.16;
  const some = (on: boolean, max: number): number => (on ? Math.max(1, Math.round(screwCount * density * rng.range(1, max) * 0.5)) : 0);

  return {
    rusted: allow('rusted') ? some(true, 2) : 0,
    // Chains of 3; one chain on teaching boards, up to two later.
    linked: allow('linked') ? (teaching === 'linked' ? 3 : 3 * rng.range(1, 2)) : 0,
    mystery: allow('mystery') ? some(true, 2) : 0,
    gilded: allow('gilded') && gilded,
    glass: allow('glass') ? (teaching === 'glass' ? 1 : rng.range(1, 2)) : 0,
  };
}

// ---------------------------------------------------------------------------
// Assembly
// ---------------------------------------------------------------------------

export interface ForgeRequest {
  readonly levelIdx: number;
  readonly band: Band;
  readonly seed?: number | string;
  /** Force a gilded plate (a golden bolt) into this board — §10 pity handling. */
  readonly gilded?: boolean;
  /** Trials for the fail-rate model. Lower for bulk generation, higher for QA. */
  readonly trials?: number;
}

export interface ForgeResult {
  readonly board: BoardDef;
  readonly predictedFailRate: number;
  readonly forcedMoveRatio: number;
  readonly avgBranching: number;
  readonly attempts: number;
  /** True when the board landed inside its band; false means best-effort. */
  readonly inBand: boolean;
  /**
   * True when it landed inside the band *with margin to spare*, which is what
   * the tuner actually accepts. See the note in `tune`.
   */
  readonly settled: boolean;
}

function assemble(
  rng: Rng,
  req: ForgeRequest,
  shape: BoardShape,
  geo: Geometry,
  order: number[],
  painted: Painted,
  specials: SpecialPlan,
): BoardDef {
  const layerOf = new Map(geo.plates.map((p) => [p.id, p.layer]));
  const plates: PlateDef[] = geo.plates.map((p) => ({ ...p }));

  // Materials. Glass only goes on plates whose own screws are all reachable at
  // t=0 — otherwise "clear the glass first" would be an instruction the player
  // physically cannot follow.
  const noFallen = new Set<number>();
  const glassCandidates = plates
    .filter((p) => p.layer > 0 && p.layer < shape.layers - 1)
    .filter((p) =>
      geo.sockets
        .filter((s) => s.plateId === p.id)
        .every((s) => !isCovered(geo.plates, noFallen, s, p.layer)),
    );
  const glassIds = new Set(rng.shuffle([...glassCandidates]).slice(0, specials.glass).map((p) => p.id));

  let gildedPlateId: number | null = null;
  if (specials.gilded) {
    // The gilded plate sits low so its glint reads two layers early (§2).
    const deep = plates.filter((p) => p.layer <= 1 && !glassIds.has(p.id));
    gildedPlateId = deep.length > 0 ? rng.pick(deep).id : null;
  }

  const materialised: PlateDef[] = plates.map((p) => {
    let material: PlateMaterial = p.layer === 0 || p.layer % 2 === 0 ? 'wood' : 'steel';
    if (glassIds.has(p.id)) material = 'glass';
    if (p.id === gildedPlateId) material = 'gilded';
    return { ...p, material };
  });

  // Special screw types, assigned over the free order so that linked chains
  // read left-to-right in time rather than at random depths.
  const types: ScrewType[] = new Array(order.length).fill('normal');
  const linkGroup: (number | undefined)[] = new Array(order.length).fill(undefined);
  const linkOrder: (number | undefined)[] = new Array(order.length).fill(undefined);
  const taken = new Set<number>();

  const takeFree = (predicate?: (socketIdx: number) => boolean): number | null => {
    const pool = order.filter((i) => !taken.has(i) && (predicate ? predicate(i) : true));
    if (pool.length === 0) return null;
    const pick = rng.pick(pool);
    taken.add(pick);
    return pick;
  };

  // Linked chains follow the natural order, so the chain is solvable by
  // construction: predecessors are always reachable before successors.
  let group = 0;
  for (let placed = 0; placed + BAR_SLOTS <= specials.linked; placed += BAR_SLOTS) {
    const chain: number[] = [];
    for (const i of order) {
      if (taken.has(i)) continue;
      chain.push(i);
      if (chain.length === BAR_SLOTS) break;
    }
    if (chain.length < BAR_SLOTS) break;
    chain.forEach((socketIdx, k) => {
      taken.add(socketIdx);
      types[socketIdx] = 'linked';
      linkGroup[socketIdx] = group;
      linkOrder[socketIdx] = k;
    });
    group++;
  }

  for (let i = 0; i < specials.rusted; i++) {
    const idx = takeFree();
    if (idx === null) break;
    types[idx] = 'rusted';
  }
  for (let i = 0; i < specials.mystery; i++) {
    const idx = takeFree();
    if (idx === null) break;
    types[idx] = 'mystery';
  }
  if (gildedPlateId !== null) {
    const idx = takeFree((i) => geo.sockets[i]!.plateId === gildedPlateId);
    if (idx !== null) types[idx] = 'golden';
  }

  const screws: ScrewDef[] = geo.sockets.map((s, i) => ({
    id: i,
    plateId: s.plateId,
    cell: s.cell,
    color: painted.colors[i]!,
    type: types[i]!,
    ...(linkGroup[i] !== undefined ? { linkGroup: linkGroup[i], linkOrder: linkOrder[i] } : {}),
  }));

  // §16 `par_time_s`: the star threshold, not a timer — nothing in core play
  // has a clock (§2 Flow). ~1.6s of thinking per screw plus a scan allowance.
  const parTimeS = Math.round(screws.length * 1.6 + (layerOf.size ?? 0) * 1.2 + 6);

  return {
    id: `L${req.levelIdx}-${req.band}-${rng.state.toString(36)}`,
    levelIdx: req.levelIdx,
    gridW: shape.gridW,
    gridH: shape.gridH,
    plates: materialised,
    screws,
    barQueue: painted.barQueue,
    activeBars: shape.activeBars,
    traySize: shape.traySize,
    parTimeS,
    band: req.band,
  };
}

/**
 * Forge one validated board. Walks the scramble dial from calm to chaotic and
 * keeps the first candidate whose predicted fail rate lands in band; if none
 * does, returns the closest and flags `inBand: false` so the bank report can
 * surface it for a designer pass.
 */
export function forgeBoard(req: ForgeRequest): ForgeResult {
  const seed = req.seed ?? `${req.levelIdx}:${req.band}`;
  const spec = BANDS[req.band];
  const shape = shapeForLevel(req.levelIdx, req.band);
  const trials = req.trials ?? 160;
  const target = (spec.failMin + spec.failMax) / 2;

  let best: ForgeResult | null = null;
  let attempts = 0;

  for (let geoAttempt = 0; geoAttempt < 6; geoAttempt++) {
    const rng = new Rng(`${seed}#${geoAttempt}`);
    const geo = buildGeometry(rng, shape);
    if (geo.sockets.length < BAR_SLOTS) continue;

    // Trim to a whole number of bars — leftovers would squat in the tray forever.
    const usable = Math.floor(geo.sockets.length / BAR_SLOTS) * BAR_SLOTS;
    const order = naturalOrder(rng, geo);
    if (order === null) continue;
    if (usable !== geo.sockets.length) {
      const drop = new Set(order.slice(usable));
      // Never orphan a plate: dropping its last screw would make it fall at t=0.
      const perPlate = new Map<number, number>();
      for (let i = 0; i < geo.sockets.length; i++) {
        if (!drop.has(i)) perPlate.set(geo.sockets[i]!.plateId, (perPlate.get(geo.sockets[i]!.plateId) ?? 0) + 1);
      }
      if ([...perPlate.values()].some((v) => v === 0)) continue;
      let ok = true;
      for (const p of geo.plates) if (!perPlate.has(p.id)) ok = false;
      if (!ok) continue;

      const keep = order.filter((i) => !drop.has(i));
      const remap = new Map(keep.map((old, idx) => [old, idx]));
      const sockets = keep.map((i) => geo.sockets[i]!);
      const trimmedGeo: Geometry = { plates: geo.plates, sockets };
      const trimmedOrder = keep.map((i) => remap.get(i)!);
      const r = tune(rng, req, shape, trimmedGeo, trimmedOrder, spec, target, trials);
      attempts += r.attempts;
      if (r.result && (best === null || score(r.result, target) < score(best, target))) best = r.result;
      if (best?.inBand) break;
      continue;
    }

    const r = tune(rng, req, shape, geo, order, spec, target, trials);
    attempts += r.attempts;
    if (r.result && (best === null || score(r.result, target) < score(best, target))) best = r.result;
    if (best?.inBand) break;
  }

  if (!best) throw new Error(`Board Forge could not build level ${req.levelIdx} (${req.band})`);
  return { ...best, attempts };
}

function score(r: ForgeResult, target: number): number {
  return Math.abs(r.predictedFailRate - target) + (r.inBand ? 0 : 1);
}

function tune(
  rng: Rng,
  req: ForgeRequest,
  shape: BoardShape,
  geo: Geometry,
  order: number[],
  spec: BandSpec,
  target: number,
  trials: number,
): { result: ForgeResult | null; attempts: number } {
  const specials = planSpecials(rng, req.levelIdx, req.band, order.length, req.gilded ?? false);
  // Shrink the band by ~a quarter of its width on each side. A floor of exactly
  // zero needs no lower margin — 0% fail is a stable measurement, not an edge.
  const width = spec.failMax - spec.failMin;
  const margin = Math.min(0.02, width * 0.25);
  const acceptMin = spec.failMin === 0 ? 0 : spec.failMin + margin;
  const acceptMax = spec.failMax - margin;
  const dial = [0, 1, 2, 3, 5, 7, 10, 14, 19, 25, 34, 46, 62];
  // A holder rather than a bare `let`: `probe` assigns it from inside a
  // closure, and TypeScript's flow analysis would otherwise narrow it to null.
  const bestRef: { value: ForgeResult | null } = { value: null };
  let attempts = 0;

  /** Build, validate and measure one point on the difficulty surface. */
  const probe = (nColors: number, step: number, tag: string): ForgeResult | null => {
    attempts++;
    const painted = paint(new Rng(`${rng.state}:${nColors}:${step}:${tag}`), order, nColors, step, step);
    const board = assemble(new Rng(`${rng.state}:${nColors}:${step}:${tag}:a`), req, shape, geo, order, painted, specials);

    if (validateStructure(board).length > 0) return null;

    // §8 anti-dark-pattern #2 — a board that needs a booster never ships.
    const s = solve(board, 60_000);
    if (!s.solvable) return null;
    if (s.forcedMoveRatio > MAX_FORCED_RATIO && req.band !== 'easy') return null;

    const fr = predictFailRate(board, trials, `${board.id}:fr`);
    const candidate: ForgeResult = {
      board,
      predictedFailRate: fr.failRate,
      forcedMoveRatio: s.forcedMoveRatio,
      avgBranching: s.avgBranching,
      attempts: 1,
      inBand: fr.failRate >= spec.failMin && fr.failRate <= spec.failMax,
      /**
       * Accepting a board that measures at the very edge of its band is a trap:
       * the fail rate is a Monte-Carlo estimate with a standard error of about
       * 1.5pts at these trial counts, so an edge board re-measures out of band
       * roughly half the time. Acceptance therefore takes two things — the
       * estimate has to sit inside a margin, *and* it has to survive a second
       * read on an independent seed. Tuning against one sample and shipping on
       * the strength of that same sample is just measuring the seed.
       */
      settled:
        fr.failRate >= acceptMin &&
        fr.failRate <= acceptMax &&
        intervalOverlapsBand(
          predictFailRate(board, Math.round(trials * 1.5), `${board.id}:confirm`).ci,
          spec.failMin,
          spec.failMax,
        ),
    };
    if (bestRef.value === null || score(candidate, target) < score(bestRef.value, target)) {
      bestRef.value = candidate;
    }
    return candidate;
  };

  // Two difficulty levers, tried in order of how much they change the board's
  // character. Scramble first (same palette, more tray traffic); only widen the
  // palette if the board still cannot be made hard enough, since extra colours
  // mean fewer bars per colour and a structurally tighter tray.
  for (const colorBump of [0, 1, 2]) {
    const nColors = Math.min(SCREW_COLORS.length, shape.colors + colorBump);

    // Coarse sweep to bracket the band.
    let lo = 0;
    let hi: number | null = null;
    for (const step of dial) {
      const c = probe(nColors, step, 'a');
      if (c?.settled) return { result: bestRef.value, attempts };
      if (!c) continue;
      if (c.predictedFailRate > spec.failMax) {
        hi = step;
        break;
      }
      lo = step;
    }

    // The dial's late steps jump by 5–9 scrambles at a time, which can step
    // clean over a 4-point band. Bisect the bracket, then jiggle the seed —
    // scramble count sets the difficulty *distribution*, and a couple of draws
    // from it usually lands inside.
    if (hi !== null) {
      let a = lo;
      let b = hi;
      while (b - a > 1) {
        const mid = Math.floor((a + b) / 2);
        const c = probe(nColors, mid, 'r');
        if (c?.settled) return { result: bestRef.value, attempts };
        if (c && c.predictedFailRate > spec.failMax) b = mid;
        else a = mid;
      }
      for (const step of [a, b]) {
        for (const tag of ['s1', 's2', 's3', 's4']) {
          const c = probe(nColors, step, tag);
          if (c?.settled) return { result: bestRef.value, attempts };
        }
      }
    }

    // Widening the palette only helps a board that is still too *easy*.
    if (bestRef.value !== null && bestRef.value.predictedFailRate >= spec.failMin) break;
  }

  return { result: bestRef.value, attempts };
}
