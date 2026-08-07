/**
 * The presentation layer (GDD §12 "Visual Direction").
 *
 * Strictly downstream of BoardSim: this file reads sim state and plays sim
 * events, and it never decides anything about the game. Plates that fall here
 * are already gone from the simulation — §15's guarantee that "game state can
 * never be corrupted by physics wobble".
 *
 * Camera: a fixed top-down tilt with a per-layer vertical lift, so depth
 * ordering is legible at a glance. Warm key from the upper left with a
 * volumetric shaft and dust motes; cool teal fill; contact shadows under every
 * screw head.
 */

import { BoardSim } from '../sim/boardSim.js';
import { HEAD_SHAPE, type HeadShape, type PlateDef, type ScrewColor, type ScrewDef } from '../sim/types.js';
import { MATERIAL_FILL, PALETTE, SCREW_HEX, shade } from '../content/palette.js';
import { clamp01, outCubic, outQuint, pulse, springDecay } from './ease.js';

/**
 * The unscrew, in three beats (§12 "Animation Principles").
 *
 *   bite  the head counter-turns an eighth and sinks — resistance before release
 *   spin  3.5 turns easing out as it unthreads and rises toward the camera
 *   fly   it lets go and arcs to its slot
 *
 * Exported because the audio has to land on the same beats: the five ratchet
 * ticks belong to `spin`, and the seat snick belongs to the end of `fly`.
 */
export const UNSCREW = { biteS: 0.07, spinS: 0.33, flyS: 0.32 } as const;
export const UNSCREW_LEAVES_BOARD_MS = (UNSCREW.biteS + UNSCREW.spinS) * 1000;
export const UNSCREW_TOTAL_MS = (UNSCREW.biteS + UNSCREW.spinS + UNSCREW.flyS) * 1000;

/** §12: "plates fall with authored-then-physics blend (first 0.2s authored)". */
const PLATE_AUTHORED_S = 0.2;

const Y_SQUASH = 0.8;
const LAYER_LIFT = 0.28;
const PLATE_THICKNESS = 0.14;
const PLATE_INSET = 0.06;

/** A screw mid-exit: on the board for `bite` + `spin`, in the air for `fly`. */
interface ExitingScrew {
  id: number;
  color: ScrewColor;
  shape: HeadShape;
  golden: boolean;
  rusted: boolean;
  /** Board-space origin, captured before the plate underneath is allowed to go. */
  ox: number;
  oy: number;
  /** Canvas-space slot to land in. */
  tx: number;
  ty: number;
  t: number;
  /** Fired when the screw actually seats — in animation time, not wall time. */
  onLand?: () => void;
}

interface FallingPlate {
  plate: PlateDef;
  t: number;
  /** Authored phase: the direction the plate is pushed clear of the stack. */
  outX: number;
  outY: number;
  /** Ballistic phase, handed the authored phase's exit velocity. */
  vx: number;
  vy: number;
  rot: number;
  vrot: number;
}

interface Mote {
  x: number;
  y: number;
  vy: number;
  r: number;
  a: number;
}

interface Burst {
  x: number;
  y: number;
  vx: number;
  vy: number;
  t: number;
  life: number;
  color: string;
  size: number;
}

export interface RenderTarget {
  /** Canvas-space point a freed screw should fly to. */
  point: { x: number; y: number };
}

/** Everything about a plate that never changes, computed once per board. */
interface PlateCache {
  readonly footprint: Set<string>;
  readonly minX: number;
  readonly maxX: number;
  readonly minY: number;
  readonly maxY: number;
  readonly cx: number;
  readonly cy: number;
}

/** Plates and screws bucketed by layer, so the draw loop is not a filter. */
interface LayerBucket {
  readonly plates: PlateDef[];
  readonly screws: number[];
}

export class Renderer {
  private ctx: CanvasRenderingContext2D;
  private w = 0;
  private h = 0;
  private dpr = 1;

  private cell = 40;
  private originX = 0;
  private originY = 0;

  private exiting: ExitingScrew[] = [];
  private falling: FallingPlate[] = [];
  /**
   * Plates the simulation has already removed but which the presentation is
   * still holding on screen until their fall animation starts. Without this
   * the plate blinks out of existence the instant its last screw is freed and
   * a copy starts falling ~400ms later — a visible pop on every plate drop.
   */
  private held = new Map<number, number>();
  private bursts: Burst[] = [];
  private motes: Mote[] = [];

  // Per-board caches. drawPlate used to rebuild a Set of cell keys and two
  // coordinate arrays on every plate on every frame — several hundred throwaway
  // allocations per frame, feeding the garbage collector for no reason.
  private plateCache = new Map<number, PlateCache>();
  private screwById = new Map<number, ScrewDef>();
  private plateById = new Map<number, PlateDef>();
  private layers: LayerBucket[] = [];

  private wiggle = new Map<number, number>();
  private flash = new Map<number, number>();
  private pulse: number | null = null;
  /** Save-me's 15s of highlighted legal moves — a different channel from the hint. */
  private guidance = new Set<number>();
  private glint = 0;

  /** Slow-mo, driven by the final-screw ritual (§12). */
  private timeScale = 1;
  private timeScaleUntil = 0;

  /** §12 juice policy: screen shake ≤2px, and only on bar-pack and final screw. */
  private shakeAmp = 0;
  private shakeT = 0;
  private shakeDur = 0;

  private reducedMotion = false;
  private patternBoost = false;

  constructor(
    private canvas: HTMLCanvasElement,
    private sim: BoardSim,
  ) {
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('2D canvas unavailable');
    this.ctx = ctx;
    this.buildCaches();
    this.resize();
  }

  setSim(sim: BoardSim): void {
    this.sim = sim;
    this.exiting = [];
    this.falling = [];
    this.held.clear();
    this.bursts = [];
    this.shakeAmp = 0;
    this.wiggle.clear();
    this.flash.clear();
    this.pulse = null;
    this.guidance.clear();
    this.timeScale = 1;
    this.buildCaches();
    this.layout();
  }

  /**
   * Everything derivable from the BoardDef, derived once.
   *
   * The draw loop previously rebuilt a Set of cell keys and two coordinate
   * arrays per plate per frame, and located every screw's plate with a linear
   * scan. None of that changes while a board is being played, so none of it
   * belongs in a function that runs sixty times a second.
   */
  private buildCaches(): void {
    const def = this.sim.def;
    this.plateCache.clear();
    this.screwById = new Map(def.screws.map((s) => [s.id, s]));
    this.plateById = new Map(def.plates.map((p) => [p.id, p]));

    for (const p of def.plates) {
      let minX = Infinity;
      let maxX = -Infinity;
      let minY = Infinity;
      let maxY = -Infinity;
      const footprint = new Set<string>();
      for (const [x, y] of p.cells) {
        footprint.add(`${x},${y}`);
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
      this.plateCache.set(p.id, {
        footprint,
        minX,
        maxX,
        minY,
        maxY,
        cx: (minX + maxX + 1) / 2,
        cy: (minY + maxY + 1) / 2,
      });
    }

    const maxLayer = Math.max(0, ...def.plates.map((p) => p.layer));
    this.layers = Array.from({ length: maxLayer + 1 }, () => ({ plates: [] as PlateDef[], screws: [] as number[] }));
    for (const p of def.plates) this.layers[p.layer]!.plates.push(p);
    for (const s of def.screws) {
      const plate = this.plateById.get(s.plateId);
      if (plate) this.layers[plate.layer]!.screws.push(s.id);
    }
  }

  setAccessibility(opts: { reducedMotion: boolean; patternBoost: boolean }): void {
    this.reducedMotion = opts.reducedMotion;
    this.patternBoost = opts.patternBoost;
  }

  // -------------------------------------------------------------- layout ---

  resize(): void {
    const rect = this.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    const w = Math.max(1, rect.width);
    const h = Math.max(1, rect.height);
    // Mobile browsers fire resize continuously while their chrome slides in and
    // out. Re-scattering the dust on every one of those made the whole light
    // shaft twitch; bailing on a no-op resize also skips a needless reflow.
    if (w === this.w && h === this.h && dpr === this.dpr) return;

    const hadMotes = this.motes.length > 0;
    this.dpr = dpr;
    this.w = w;
    this.h = h;
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.layout();
    if (hadMotes) this.rescaleMotes();
    else this.seedMotes();
  }

  /** Keep the existing dust, just re-fit it to the new canvas. */
  private rescaleMotes(): void {
    for (const m of this.motes) {
      m.x = Math.min(m.x, this.w);
      m.y = Math.min(m.y, this.h);
    }
  }

  private layout(): void {
    const def = this.sim.def;
    const maxLayer = Math.max(0, this.layers.length - 1);
    const boardW = def.gridW;
    const boardH = def.gridH * Y_SQUASH + maxLayer * LAYER_LIFT + PLATE_THICKNESS;

    // §12: the board owns the screen. Leave a small margin and fit the larger axis.
    const cell = Math.min((this.w * 0.9) / boardW, (this.h * 0.88) / boardH);
    this.cell = cell;
    this.originX = (this.w - boardW * cell) / 2;
    this.originY = (this.h - boardH * cell) / 2 + maxLayer * LAYER_LIFT * cell;
  }

  private sx(x: number): number {
    return this.originX + x * this.cell;
  }
  private sy(y: number, layer: number): number {
    return this.originY + y * this.cell * Y_SQUASH - layer * LAYER_LIFT * this.cell;
  }

  /** Canvas-space centre of a screw head. */
  screwPoint(screwId: number): { x: number; y: number } {
    const s = this.screwById.get(screwId);
    if (!s) return { x: this.w / 2, y: this.h / 2 };
    const plate = this.plateById.get(s.plateId)!;
    return {
      x: this.sx(s.cell[0] + 0.5),
      y: this.sy(s.cell[1] + 0.5, plate.layer) - PLATE_THICKNESS * this.cell * 0.5,
    };
  }

  /** Hit test. Only unfreed screws are candidates; nearest within a forgiving radius wins. */
  pick(clientX: number, clientY: number): number | null {
    const rect = this.canvas.getBoundingClientRect();
    const px = clientX - rect.left;
    const py = clientY - rect.top;
    // §14: "All timings generous by design" — the same applies to touch targets.
    const r = Math.max(this.cell * 0.42, 22);

    let best: number | null = null;
    let bestD = Infinity;
    let bestLayer = -1;

    for (const s of this.sim.def.screws) {
      if (this.sim.getScrewState(s.id)!.freed) continue;
      const plate = this.plateById.get(s.plateId)!;
      const pt = this.screwPoint(s.id);
      const d = Math.hypot(pt.x - px, pt.y - py);
      if (d > r) continue;
      // A screw on a higher plate wins ties — it is the one the player can see.
      if (plate.layer > bestLayer || (plate.layer === bestLayer && d < bestD)) {
        best = s.id;
        bestD = d;
        bestLayer = plate.layer;
      }
    }
    return best;
  }

  // ------------------------------------------------------------ feedback ---

  /** §12 hierarchy #2: head wiggle + the blocking plate flashes its outline. */
  playIllegal(screwId: number, blockingPlateId?: number): void {
    this.wiggle.set(screwId, 0);
    if (blockingPlateId !== undefined) this.flash.set(blockingPlateId, 0);
  }

  /**
   * The core verb. Runs the whole bite → spin → fly arc; the caller does not
   * stage it, because splitting the beats across the caller and the renderer is
   * how the phases drift apart.
   */
  playScrewExit(
    screwId: number,
    target: { x: number; y: number },
    golden: boolean,
    onLand?: () => void,
  ): void {
    const s = this.screwById.get(screwId);
    if (!s) return;
    const from = this.screwPoint(screwId);
    const rect = this.canvas.getBoundingClientRect();
    this.exiting.push({
      id: screwId,
      color: s.color,
      shape: HEAD_SHAPE[s.color],
      golden,
      rusted: s.type === 'rusted',
      ox: from.x,
      oy: from.y,
      tx: target.x - rect.left,
      ty: target.y - rect.top,
      t: 0,
      onLand,
    });
  }

  /**
   * Keep drawing a plate the simulation has already removed, until its fall
   * begins. The sim is authoritative about *whether* the plate is gone; the
   * renderer is authoritative about *when the player sees it go*.
   */
  holdPlate(plateId: number): void {
    if (!this.held.has(plateId)) this.held.set(plateId, 0);
  }

  /** §12: shake is a seasoning — ≤2px, bar-pack and final screw only. */
  punch(pixels: number, seconds = 0.22): void {
    if (this.reducedMotion) return;
    this.shakeAmp = Math.min(2, pixels);
    this.shakeDur = seconds;
    this.shakeT = 0;
  }

  playPlateFall(plateId: number): void {
    this.held.delete(plateId);
    const plate = this.plateById.get(plateId);
    if (!plate) return;
    if (this.reducedMotion) return; // §14: instant removal with a fade instead

    // Authored phase direction: push the plate *outward* from the middle of the
    // board. Falling straight down would drop it through whatever is still
    // standing underneath — the clipping the blend exists to prevent.
    const pc = this.plateCache.get(plateId)!;
    const cx = pc.cx;
    const cy = pc.cy;
    let dx = cx - this.sim.def.gridW / 2;
    let dy = cy - this.sim.def.gridH / 2;
    const len = Math.hypot(dx, dy) || 1;
    // A plate sitting dead centre still has to go somewhere; bias it sideways.
    dx = len < 0.4 ? (cx < this.sim.def.gridW / 2 ? -1 : 1) : dx / len;
    dy = len < 0.4 ? 0.2 : dy / len;

    this.falling.push({
      plate,
      t: 0,
      outX: dx * this.cell * 1.5,
      outY: dy * this.cell * 0.55 - this.cell * 0.34,
      vx: dx * this.cell * 4.6,
      vy: -this.cell * 1.3,
      rot: 0,
      // Heavier plates tumble less. Cheap, and it sells the weight difference.
      vrot: (dx > 0 ? 1 : -1) * (1.4 + Math.random() * 1.1) * (plate.material === 'wood' ? 1.25 : 0.85),
    });
  }

  /** Parts bursting toward the workshop meter — the peak of the §12 final-screw ritual. */
  playBurst(at: { x: number; y: number }, color = PALETTE.brass, n = 14): void {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = this.cell * (1 + Math.random() * 2);
      this.bursts.push({
        x: at.x,
        y: at.y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - this.cell,
        t: 0,
        life: 0.7 + Math.random() * 0.4,
        color,
        size: 2 + Math.random() * 3,
      });
    }
  }

  /** §12: 0.9s slow-motion quarter-turn on the last screw of a board. */
  playSlowMo(seconds = 0.9): void {
    if (this.reducedMotion) return;
    this.timeScale = 0.35;
    this.timeScaleUntil = performance.now() + seconds * 1000;
  }

  /** §14 FTUE: one pulsing screw, zero text. */
  setPulse(screwId: number | null): void {
    this.pulse = screwId;
  }

  /**
   * §8 save-me: 15 seconds of highlighted legal moves. Deliberately separate
   * from `setPulse` — the tutorial hint and the rescue hint are different
   * things, and folding them into one field meant whichever ran last silently
   * erased the other.
   */
  setGuidance(screwIds: readonly number[]): void {
    this.guidance = new Set(screwIds);
  }

  // -------------------------------------------------------------- render ---

  private seedMotes(): void {
    this.motes = Array.from({ length: 26 }, () => ({
      x: Math.random() * this.w,
      y: Math.random() * this.h,
      vy: 4 + Math.random() * 9,
      r: 0.7 + Math.random() * 1.6,
      a: 0.05 + Math.random() * 0.16,
    }));
  }

  frame(dtMs: number): void {
    const now = performance.now();
    if (this.timeScale !== 1 && now > this.timeScaleUntil) this.timeScale = 1;
    const dt = Math.min(0.05, (dtMs / 1000) * this.timeScale);

    if (this.shakeAmp > 0) {
      this.shakeT += dt;
      if (this.shakeT >= this.shakeDur) this.shakeAmp = 0;
    }
    for (const [id, t] of this.held) this.held.set(id, t + dt);

    const { ctx } = this;
    ctx.clearRect(0, 0, this.w, this.h);
    this.drawLightShaft(dt);

    // The shake moves the bench, not the room: the light shaft and dust stay
    // put, which reads as an impact rather than as a camera fault.
    ctx.save();
    if (this.shakeAmp > 0) {
      const k = this.shakeAmp * springDecay(this.shakeT / this.shakeDur);
      ctx.translate(k, k * 0.6);
    }
    this.drawStack();
    this.drawFalling(dt);
    this.drawExiting(dt);
    ctx.restore();

    this.drawBursts(dt);
    this.tickFeedback(dt);
    this.glint += dt;
  }

  private drawLightShaft(dt: number): void {
    const { ctx } = this;
    // One warm key from the upper left, volumetric, with dust motes drifting.
    const g = ctx.createLinearGradient(this.w * 0.1, 0, this.w * 0.75, this.h);
    g.addColorStop(0, 'rgba(255, 224, 170, 0.13)');
    g.addColorStop(0.55, 'rgba(255, 224, 170, 0.03)');
    g.addColorStop(1, 'rgba(255, 224, 170, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(this.w * 0.02, 0);
    ctx.lineTo(this.w * 0.52, 0);
    ctx.lineTo(this.w * 1.02, this.h);
    ctx.lineTo(this.w * 0.3, this.h);
    ctx.closePath();
    ctx.fill();

    if (this.reducedMotion) return;
    for (const m of this.motes) {
      m.y += m.vy * dt;
      m.x += Math.sin(m.y * 0.01) * 6 * dt;
      if (m.y > this.h + 4) {
        m.y = -4;
        m.x = Math.random() * this.w;
      }
      ctx.globalAlpha = m.a;
      ctx.fillStyle = '#ffe6b8';
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  /** Bottom-up, plate then its own screws, so higher plates occlude lower heads. */
  private drawStack(): void {
    const { ctx } = this;

    for (const bucket of this.layers) {
      for (const p of bucket.plates) {
        const heldFor = this.held.get(p.id);
        // A plate the sim has removed stays on screen until its fall starts.
        if (this.sim.getPlateState(p.id)!.fallen && heldFor === undefined) continue;

        if (heldFor === undefined) {
          this.drawPlate(p);
          continue;
        }
        // Anticipation (§12). Its last screw is out, so it is no longer held —
        // it sags and tips a little before it lets go. Without this the plate
        // hangs perfectly still with nothing pinning it, and reads as floating.
        const k = clamp01(heldFor / (UNSCREW.spinS * 0.9)) ** 2;
        ctx.save();
        ctx.translate(0, k * this.cell * 0.055);
        ctx.rotate((p.id % 2 === 0 ? 1 : -1) * k * 0.022);
        this.drawPlate(p);
        ctx.restore();
      }
      for (const id of bucket.screws) {
        if (this.sim.getScrewState(id)!.freed) continue;
        const plateId = this.screwById.get(id)!.plateId;
        if (this.sim.getPlateState(plateId)!.fallen && !this.held.has(plateId)) continue;
        this.drawScrew(id);
      }
    }
  }

  /**
   * A plate is drawn cell by cell, but it has to *read* as one slab. So the
   * inset is applied only on edges that face outward — an edge shared with
   * another cell of the same plate gets none, and the two rects meet exactly.
   * Insetting every edge instead turns a 3×3 plate into nine floating tiles.
   */
  private cellQuad(
    x: number,
    y: number,
    layer: number,
    inset: number,
    own?: ReadonlySet<string>,
  ): [number, number, number, number] {
    const c = this.cell;
    const l = own?.has(`${x - 1},${y}`) ? 0 : inset;
    const r = own?.has(`${x + 1},${y}`) ? 0 : inset;
    const t = own?.has(`${x},${y - 1}`) ? 0 : inset;
    const b = own?.has(`${x},${y + 1}`) ? 0 : inset;
    return [
      this.sx(x) + l * c,
      this.sy(y, layer) + t * c * Y_SQUASH,
      c * (1 - l - r),
      c * Y_SQUASH * (1 - t - b),
    ];
  }

  private fillPlateCells(p: PlateDef, dy: number, fill: string, inset = PLATE_INSET, own?: ReadonlySet<string>): void {
    const { ctx } = this;
    const set = own ?? this.plateCache.get(p.id)!.footprint;
    ctx.fillStyle = fill;
    ctx.beginPath();
    for (const [x, y] of p.cells) {
      const [qx, qy, qw, qh] = this.cellQuad(x, y, p.layer, inset, set);
      ctx.rect(qx, qy + dy, qw, qh);
    }
    ctx.fill();
  }

  private drawPlate(p: PlateDef, alpha = 1): void {
    const { ctx } = this;
    const mat = MATERIAL_FILL[p.material];
    const state = this.sim.getPlateState(p.id)!;
    const own = this.plateCache.get(p.id)!.footprint;
    ctx.save();
    ctx.globalAlpha = alpha;

    // Contact shadow — baked AO, so depth ordering reads without a light model.
    ctx.globalAlpha = alpha * 0.3;
    this.fillPlateCells(p, this.cell * PLATE_THICKNESS * 1.5, 'rgba(0,0,0,1)', PLATE_INSET + 0.02, own);
    ctx.globalAlpha = alpha;

    // Extruded side, then the top face.
    this.fillPlateCells(p, this.cell * PLATE_THICKNESS, mat.side, PLATE_INSET, own);
    this.fillPlateCells(p, 0, mat.top, PLATE_INSET, own);

    // Boundary outline: only edges with no same-plate neighbour, so arbitrary
    // plate shapes read as one object rather than a grid of tiles.
    ctx.strokeStyle = mat.edge;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    for (const [x, y] of p.cells) {
      const [qx, qy, qw, qh] = this.cellQuad(x, y, p.layer, PLATE_INSET, own);
      if (!own.has(`${x},${y - 1}`)) {
        ctx.moveTo(qx, qy);
        ctx.lineTo(qx + qw, qy);
      }
      if (!own.has(`${x},${y + 1}`)) {
        ctx.moveTo(qx, qy + qh);
        ctx.lineTo(qx + qw, qy + qh);
      }
      if (!own.has(`${x - 1},${y}`)) {
        ctx.moveTo(qx, qy);
        ctx.lineTo(qx, qy + qh);
      }
      if (!own.has(`${x + 1},${y}`)) {
        ctx.moveTo(qx + qw, qy);
        ctx.lineTo(qx + qw, qy + qh);
      }
    }
    ctx.stroke();

    // Gilded plates glint two layers early (§2 Reward Prediction).
    if (p.material === 'gilded') {
      const sweep = (Math.sin(this.glint * 1.6) + 1) / 2;
      ctx.globalAlpha = alpha * (0.18 + sweep * 0.4);
      this.fillPlateCells(p, 0, '#fff2c8', PLATE_INSET, own);
      ctx.globalAlpha = alpha;
    }

    // Glass that has taken a hit shows the crack it is one impact from failing on.
    if (p.material === 'glass' && state.integrity === 1) {
      ctx.strokeStyle = 'rgba(255,255,255,0.85)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (const [x, y] of p.cells) {
        const [qx, qy, qw, qh] = this.cellQuad(x, y, p.layer, PLATE_INSET, own);
        ctx.moveTo(qx + qw * 0.2, qy + qh * 0.1);
        ctx.lineTo(qx + qw * 0.55, qy + qh * 0.6);
        ctx.lineTo(qx + qw * 0.35, qy + qh * 0.95);
        ctx.moveTo(qx + qw * 0.55, qy + qh * 0.6);
        ctx.lineTo(qx + qw * 0.9, qy + qh * 0.72);
      }
      ctx.stroke();
    }

    // Rivets at the corners of the footprint (§12 riveted corners).
    const c = this.plateCache.get(p.id)!;
    const corners: [number, number][] = [
      [c.minX, c.minY],
      [c.maxX, c.minY],
      [c.minX, c.maxY],
      [c.maxX, c.maxY],
    ];
    ctx.fillStyle = 'rgba(0,0,0,0.24)';
    for (const [cx, cy] of corners) {
      if (!own.has(`${cx},${cy}`)) continue;
      const [qx, qy, qw, qh] = this.cellQuad(cx, cy, p.layer, PLATE_INSET, own);
      ctx.beginPath();
      ctx.arc(qx + qw * 0.5, qy + qh * 0.5, Math.max(1.2, this.cell * 0.035), 0, Math.PI * 2);
      ctx.fill();
    }

    // Blocking-plate outline flash after an illegal tap — teaches, never scolds.
    const flashT = this.flash.get(p.id);
    if (flashT !== undefined) {
      ctx.strokeStyle = `rgba(232,161,60,${Math.max(0, 1 - flashT / 0.5)})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (const [x, y] of p.cells) {
        const [qx, qy, qw, qh] = this.cellQuad(x, y, p.layer, PLATE_INSET, own);
        if (!own.has(`${x},${y - 1}`)) {
          ctx.moveTo(qx, qy);
          ctx.lineTo(qx + qw, qy);
        }
        if (!own.has(`${x},${y + 1}`)) {
          ctx.moveTo(qx, qy + qh);
          ctx.lineTo(qx + qw, qy + qh);
        }
        if (!own.has(`${x - 1},${y}`)) {
          ctx.moveTo(qx, qy);
          ctx.lineTo(qx, qy + qh);
        }
        if (!own.has(`${x + 1},${y}`)) {
          ctx.moveTo(qx + qw, qy);
          ctx.lineTo(qx + qw, qy + qh);
        }
      }
      ctx.stroke();
    }

    ctx.restore();
  }

  private drawScrew(screwId: number): void {
    const { ctx } = this;
    const s = this.screwById.get(screwId)!;
    const st = this.sim.getScrewState(screwId)!;
    const pt = this.screwPoint(screwId);
    const r = this.cell * 0.3;

    const blocked = this.sim.isBlocked(screwId) || this.sim.linkPredecessor(screwId) !== undefined;
    const wig = this.wiggle.get(screwId);
    const dx = wig !== undefined ? Math.sin(wig * 60) * (1 - wig / 0.35) * 4 : 0;

    ctx.save();
    ctx.translate(pt.x + dx, pt.y);

    // Contact shadow so the head reads as sitting on the plate, not painted on.
    ctx.fillStyle = 'rgba(0,0,0,0.32)';
    ctx.beginPath();
    ctx.ellipse(1.5, r * 0.5, r * 0.95, r * 0.55, 0, 0, Math.PI * 2);
    ctx.fill();

    // Mystery screws hide their colour until they pop free (§6).
    const revealed = st.revealed;
    this.paintScrewHead({
      r,
      color: s.color,
      shape: HEAD_SHAPE[s.color as ScrewColor],
      revealed,
      golden: s.type === 'golden',
      rusted: s.type === 'rusted',
      loosened: st.loosened > 0,
    });

    if (this.patternBoost && revealed) {
      ctx.globalAlpha = 0.35;
      ctx.strokeStyle = '#000';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = -2; i <= 2; i++) {
        ctx.moveTo(-r, i * r * 0.4);
        ctx.lineTo(r, i * r * 0.4);
      }
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    // Linked bolts show their chain position; blocked ones sit back visually.
    if (s.type === 'linked' && s.linkOrder !== undefined) {
      ctx.fillStyle = 'rgba(255,255,255,0.9)';
      ctx.font = `700 ${r * 0.72}px ui-rounded, system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(s.linkOrder + 1), r * 0.86, -r * 0.86);
    }

    if (blocked) {
      ctx.fillStyle = 'rgba(20,14,8,0.34)';
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
    }

    if ((this.pulse === screwId || this.guidance.has(screwId)) && !this.reducedMotion) {
      const p = (Math.sin(this.glint * 5) + 1) / 2;
      const guiding = this.guidance.has(screwId);
      ctx.strokeStyle = guiding
        ? `rgba(217,164,65,${0.4 + p * 0.5})`
        : `rgba(242,232,213,${0.35 + p * 0.5})`;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, 0, r * (1.3 + p * 0.35), 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.restore();
  }

  /**
   * The screw head itself, at the current transform. Shared by the board and
   * by a screw in flight so the two can never drift out of visual step.
   */
  private paintScrewHead(opts: {
    r: number;
    color: ScrewColor;
    shape: HeadShape;
    revealed: boolean;
    golden: boolean;
    rusted: boolean;
    loosened: boolean;
  }): void {
    const { ctx } = this;
    const { r } = opts;
    const base = opts.revealed ? SCREW_HEX[opts.color] : '#6E6A63';

    const g = ctx.createRadialGradient(-r * 0.35, -r * 0.4, r * 0.1, 0, 0, r);
    g.addColorStop(0, shade(base, 0.3));
    g.addColorStop(0.65, base);
    g.addColorStop(1, shade(base, -0.3));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();

    // Soft specular rim so colour reads instantly at thumb size.
    ctx.strokeStyle = 'rgba(255,255,255,0.5)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.92, Math.PI * 1.05, Math.PI * 1.75);
    ctx.stroke();

    if (opts.rusted) {
      ctx.fillStyle = opts.loosened ? 'rgba(217,164,65,0.4)' : 'rgba(166,90,46,0.72)';
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.98, 0, Math.PI * 2);
      ctx.fill();
    }
    if (opts.golden) {
      ctx.strokeStyle = PALETTE.brass;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.16, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(0,0,0,0.62)';
    ctx.lineWidth = Math.max(1.6, r * 0.19);
    ctx.lineCap = 'round';
    if (opts.revealed) this.drawHead(opts.shape, r * 0.55);
    else {
      ctx.fillStyle = 'rgba(255,255,255,0.72)';
      ctx.font = `700 ${r * 1.1}px ui-rounded, system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('?', 0, 1);
    }
  }

  private drawHead(shape: HeadShape, s: number): void {
    const { ctx } = this;
    ctx.beginPath();
    switch (shape) {
      case 'slot':
        ctx.moveTo(-s, 0);
        ctx.lineTo(s, 0);
        break;
      case 'cross':
        ctx.moveTo(-s, 0);
        ctx.lineTo(s, 0);
        ctx.moveTo(0, -s);
        ctx.lineTo(0, s);
        break;
      case 'hex':
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2;
          const fn = i === 0 ? 'moveTo' : 'lineTo';
          ctx[fn](Math.cos(a) * s, Math.sin(a) * s);
        }
        ctx.closePath();
        break;
      case 'square':
        ctx.rect(-s * 0.75, -s * 0.75, s * 1.5, s * 1.5);
        break;
      case 'torx':
        for (let i = 0; i < 12; i++) {
          const a = (i / 12) * Math.PI * 2;
          const rr = i % 2 === 0 ? s : s * 0.55;
          const fn = i === 0 ? 'moveTo' : 'lineTo';
          ctx[fn](Math.cos(a) * rr, Math.sin(a) * rr);
        }
        ctx.closePath();
        break;
      case 'tri':
        for (let i = 0; i < 3; i++) {
          const a = (i / 3) * Math.PI * 2 - Math.PI / 2;
          const fn = i === 0 ? 'moveTo' : 'lineTo';
          ctx[fn](Math.cos(a) * s, Math.sin(a) * s);
        }
        ctx.closePath();
        break;
      case 'ring':
        ctx.arc(0, 0, s * 0.78, 0, Math.PI * 2);
        break;
      case 'dot':
        ctx.arc(0, 0, s * 0.32, 0, Math.PI * 2);
        break;
    }
    ctx.stroke();
  }

  // ---------------------------------------------------------- animations ---

  /**
   * §12: "plates fall with authored-then-physics blend (first 0.2s authored so
   * they never clip the stack, then rigidbody)".
   *
   * The authored beat pushes the plate clear of the silhouette on a controlled
   * curve. Only once it is outside does gravity take over — which is what stops
   * a plate dropping straight through whatever is still standing beneath it.
   */
  private drawFalling(dt: number): void {
    const { ctx } = this;
    const g = this.cell * 26;

    for (let i = this.falling.length - 1; i >= 0; i--) {
      const f = this.falling[i]!;
      f.t += dt;

      // Held fully opaque until it is genuinely leaving frame, then taken out
      // quickly. A slab fading slowly over the layer it just uncovered turns
      // the reveal — the whole point of dropping it — into a ghost.
      const alpha = 1 - clamp01((f.t - 0.62) / 0.22);
      if (alpha <= 0) {
        this.falling.splice(i, 1);
        continue;
      }

      let px: number;
      let py: number;
      if (f.t < PLATE_AUTHORED_S) {
        const k = outCubic(f.t / PLATE_AUTHORED_S);
        px = f.outX * k;
        py = f.outY * k;
        f.rot = f.vrot * f.t * 0.5;
      } else {
        const ft = f.t - PLATE_AUTHORED_S;
        px = f.outX + f.vx * ft;
        py = f.outY + f.vy * ft + 0.5 * g * ft * ft;
        f.rot = f.vrot * (PLATE_AUTHORED_S * 0.5 + ft);
      }

      const pc = this.plateCache.get(f.plate.id)!;
      const cx = this.sx(pc.cx);
      const cy = this.sy(pc.cy, f.plate.layer);

      ctx.save();
      ctx.translate(cx + px, cy + py);
      ctx.rotate(f.rot);
      ctx.translate(-cx, -cy);
      this.drawPlate(f.plate, alpha);
      ctx.restore();
    }
  }

  /**
   * The unscrew, drawn. Three beats, one object, no hand-offs:
   *
   *   bite  counter-turn an eighth of a turn and sink — the resistance
   *   spin  3.5 turns easing out while it unthreads and rises toward the camera
   *   fly   it lets go, tumbles, and arcs into its slot
   *
   * Drawn after the stack because a screw coming out is in front of everything.
   */
  private drawExiting(dt: number): void {
    const { ctx } = this;
    const { biteS: B, spinS: S, flyS: F } = UNSCREW;

    for (let i = this.exiting.length - 1; i >= 0; i--) {
      const e = this.exiting[i]!;
      e.t += dt;
      if (e.t >= B + S + F) {
        this.exiting.splice(i, 1);
        // Fired here rather than on a timer, because `dt` is scaled by slow-mo:
        // during the final-screw ritual the arc takes ~1.3s of wall time to
        // play out 0.72s of animation, and anything scheduled on wall time
        // lands while the screw is still in the air.
        e.onLand?.();
        continue;
      }

      let x = e.ox;
      let y = e.oy;
      let angle: number;
      let scale: number;
      let squash = 1;
      // §14 reduced motion: the *timing* is kept so the audio still lands on
      // the same beats, but the rotation, the arc and the scale pulse — the
      // parts that actually trigger motion sensitivity — are dropped.
      const motion = this.reducedMotion ? 0 : 1;

      if (e.t < B) {
        // Anticipation. It fights back before it gives.
        const k = outCubic(e.t / B);
        angle = -(Math.PI / 4) * k * motion;
        scale = 1 - 0.07 * k * motion;
        y += this.cell * 0.035 * k * motion;
        squash = 1 + 0.05 * k * motion; // compresses into the plate
      } else if (e.t < B + S) {
        const u = (e.t - B) / S;
        const k = outQuint(u);
        // §12: 3.5 turns, easing out. Starts from where the bite left it.
        angle = (-(Math.PI / 4) + k * (Math.PI / 4 + Math.PI * 2 * 3.5)) * motion;
        y -= this.cell * 0.44 * k * motion; // unthreading upward
        scale = 1 + (0.25 * k - 0.07) * motion; // and toward the camera
      } else {
        const u = (e.t - B - S) / F;
        const k = outCubic(u);
        const sx = e.ox;
        const sy = e.oy - this.cell * 0.44 * motion;
        x = sx + (e.tx - sx) * k;
        y = sy + (e.ty - sy) * k - pulse(u) * this.cell * 1.15 * motion;
        angle = (Math.PI * 2 * 3.5 + u * Math.PI * 2.4) * motion;
        scale = (1 + 0.18 * motion) * (1 - k * 0.55);
        // Tumbling through the air reads as foreshortening; on the board it
        // would not, because the camera is looking straight down the thread.
        squash = this.reducedMotion ? 1 : Math.abs(Math.cos(angle * 0.5)) * 0.35 + 0.65;
      }

      const r = this.cell * 0.3 * scale;

      // The contact shadow shrinks and softens as the screw rises. It has to be
      // sized off the *base* radius, not the animated one: the screw scales up
      // as it comes toward the camera, so a shadow tracking that scale would
      // grow while the object lifts away from the surface casting it.
      if (e.t < B + S) {
        const base = this.cell * 0.3;
        const lift = clamp01((e.t - B) / S);
        ctx.globalAlpha = 0.28 * (1 - lift) ** 1.4;
        ctx.fillStyle = '#000';
        ctx.beginPath();
        ctx.ellipse(e.ox + 1.5, e.oy + base * 0.5, base * (0.9 - lift * 0.45), base * (0.52 - lift * 0.24), 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.scale(1, squash);
      this.paintScrewHead({
        r,
        color: e.color,
        shape: e.shape,
        revealed: true,
        golden: e.golden,
        rusted: e.rusted,
        loosened: true,
      });
      ctx.restore();
    }
  }

  private drawBursts(dt: number): void {
    const { ctx } = this;
    const g = this.cell * 10;
    for (let i = this.bursts.length - 1; i >= 0; i--) {
      const b = this.bursts[i]!;
      b.t += dt;
      if (b.t > b.life) {
        this.bursts.splice(i, 1);
        continue;
      }
      b.vy += g * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      ctx.globalAlpha = Math.max(0, 1 - b.t / b.life);
      ctx.fillStyle = b.color;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  private tickFeedback(dt: number): void {
    for (const [id, t] of this.wiggle) {
      if (t + dt > 0.35) this.wiggle.delete(id);
      else this.wiggle.set(id, t + dt);
    }
    for (const [id, t] of this.flash) {
      if (t + dt > 0.5) this.flash.delete(id);
      else this.flash.set(id, t + dt);
    }
  }

  /** §12 juice budget: ≤120 particles on screen on mid-tier hardware. */
  particleCount(): number {
    return this.bursts.length + this.motes.length;
  }

  /** True while anything is still moving — QA waits on this instead of guessing. */
  isAnimating(): boolean {
    return this.exiting.length > 0 || this.falling.length > 0 || this.bursts.length > 0;
  }
}
