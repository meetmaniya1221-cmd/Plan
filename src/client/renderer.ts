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
import { HEAD_SHAPE, type HeadShape, type PlateDef, type ScrewColor } from '../sim/types.js';
import { MATERIAL_FILL, PALETTE, SCREW_HEX, shade } from '../content/palette.js';

const Y_SQUASH = 0.8;
const LAYER_LIFT = 0.28;
const PLATE_THICKNESS = 0.14;
const PLATE_INSET = 0.06;

interface FlyingScrew {
  color: ScrewColor;
  shape: HeadShape;
  golden: boolean;
  x: number;
  y: number;
  tx: number;
  ty: number;
  t: number;
  dur: number;
  spin: number;
}

interface FallingPlate {
  plate: PlateDef;
  t: number;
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

export class Renderer {
  private ctx: CanvasRenderingContext2D;
  private w = 0;
  private h = 0;
  private dpr = 1;

  private cell = 40;
  private originX = 0;
  private originY = 0;

  private flying: FlyingScrew[] = [];
  private falling: FallingPlate[] = [];
  private bursts: Burst[] = [];
  private motes: Mote[] = [];

  private wiggle = new Map<number, number>();
  private flash = new Map<number, number>();
  private pulse: number | null = null;
  private glint = 0;

  /** Slow-mo, driven by the final-screw ritual (§12). */
  private timeScale = 1;
  private timeScaleUntil = 0;

  private reducedMotion = false;
  private patternBoost = false;

  constructor(
    private canvas: HTMLCanvasElement,
    private sim: BoardSim,
  ) {
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('2D canvas unavailable');
    this.ctx = ctx;
    this.resize();
  }

  setSim(sim: BoardSim): void {
    this.sim = sim;
    this.flying = [];
    this.falling = [];
    this.bursts = [];
    this.wiggle.clear();
    this.flash.clear();
    this.pulse = null;
    this.timeScale = 1;
    this.layout();
  }

  setAccessibility(opts: { reducedMotion: boolean; patternBoost: boolean }): void {
    this.reducedMotion = opts.reducedMotion;
    this.patternBoost = opts.patternBoost;
  }

  // -------------------------------------------------------------- layout ---

  resize(): void {
    const rect = this.canvas.getBoundingClientRect();
    this.dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    this.w = Math.max(1, rect.width);
    this.h = Math.max(1, rect.height);
    this.canvas.width = Math.round(this.w * this.dpr);
    this.canvas.height = Math.round(this.h * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.layout();
    this.seedMotes();
  }

  private layout(): void {
    const def = this.sim.def;
    const maxLayer = Math.max(0, ...def.plates.map((p) => p.layer));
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
    const s = this.sim.def.screws.find((v) => v.id === screwId);
    if (!s) return { x: this.w / 2, y: this.h / 2 };
    const plate = this.sim.def.plates.find((p) => p.id === s.plateId)!;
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
      const plate = this.sim.def.plates.find((p) => p.id === s.plateId)!;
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

  /** The screw spins out of the board and flies to its bar slot or tray hole. */
  playFreed(screwId: number, target: { x: number; y: number }, golden: boolean): void {
    const s = this.sim.def.screws.find((v) => v.id === screwId);
    if (!s) return;
    const from = this.screwPoint(screwId);
    const rect = this.canvas.getBoundingClientRect();
    this.flying.push({
      color: s.color,
      shape: HEAD_SHAPE[s.color],
      golden,
      x: from.x,
      y: from.y,
      tx: target.x - rect.left,
      ty: target.y - rect.top,
      t: 0,
      // §12: "3.5 turns in 0.45s".
      dur: this.reducedMotion ? 0.12 : 0.45,
      spin: 0,
    });
  }

  playPlateFall(plateId: number): void {
    const plate = this.sim.def.plates.find((p) => p.id === plateId);
    if (!plate) return;
    if (this.reducedMotion) return; // §14: instant removal with a fade instead
    this.falling.push({
      plate,
      t: 0,
      vx: (Math.random() - 0.5) * this.cell * 1.2,
      vy: -this.cell * 0.5,
      rot: 0,
      vrot: (Math.random() - 0.5) * 4,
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

    const { ctx } = this;
    ctx.clearRect(0, 0, this.w, this.h);
    this.drawLightShaft(dt);
    this.drawStack();
    this.drawFalling(dt);
    this.drawFlying(dt);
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
    const def = this.sim.def;
    const maxLayer = Math.max(0, ...def.plates.map((p) => p.layer));

    for (let layer = 0; layer <= maxLayer; layer++) {
      for (const p of def.plates) {
        if (p.layer !== layer) continue;
        if (this.sim.getPlateState(p.id)!.fallen) continue;
        this.drawPlate(p);
      }
      for (const s of def.screws) {
        const plate = def.plates.find((v) => v.id === s.plateId)!;
        if (plate.layer !== layer) continue;
        if (this.sim.getScrewState(s.id)!.freed) continue;
        if (this.sim.getPlateState(plate.id)!.fallen) continue;
        this.drawScrew(s.id);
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

  private static footprint(p: PlateDef): Set<string> {
    return new Set(p.cells.map(([x, y]) => `${x},${y}`));
  }

  private fillPlateCells(p: PlateDef, dy: number, fill: string, inset = PLATE_INSET, own?: ReadonlySet<string>): void {
    const { ctx } = this;
    const set = own ?? Renderer.footprint(p);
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
    const own = Renderer.footprint(p);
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
    const xs = p.cells.map((c) => c[0]);
    const ys = p.cells.map((c) => c[1]);
    const corners: [number, number][] = [
      [Math.min(...xs), Math.min(...ys)],
      [Math.max(...xs), Math.min(...ys)],
      [Math.min(...xs), Math.max(...ys)],
      [Math.max(...xs), Math.max(...ys)],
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
    const s = this.sim.def.screws.find((v) => v.id === screwId)!;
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
    const base = revealed ? SCREW_HEX[s.color] : '#6E6A63';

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

    if (s.type === 'rusted') {
      ctx.fillStyle = st.loosened > 0 ? 'rgba(217,164,65,0.4)' : 'rgba(166,90,46,0.72)';
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.98, 0, Math.PI * 2);
      ctx.fill();
    }
    if (s.type === 'golden') {
      ctx.strokeStyle = PALETTE.brass;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.16, 0, Math.PI * 2);
      ctx.stroke();
    }

    // The engraved head shape — the second, colour-independent channel (§14).
    ctx.strokeStyle = 'rgba(0,0,0,0.62)';
    ctx.lineWidth = Math.max(1.6, r * 0.19);
    ctx.lineCap = 'round';
    if (revealed) this.drawHead(HEAD_SHAPE[s.color], r * 0.55);
    else {
      ctx.fillStyle = 'rgba(255,255,255,0.72)';
      ctx.font = `700 ${r * 1.1}px ui-rounded, system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('?', 0, 1);
    }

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

    if (this.pulse === screwId && !this.reducedMotion) {
      const p = (Math.sin(this.glint * 5) + 1) / 2;
      ctx.strokeStyle = `rgba(242,232,213,${0.35 + p * 0.5})`;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, 0, r * (1.3 + p * 0.35), 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.restore();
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

  private drawFalling(dt: number): void {
    const { ctx } = this;
    const g = this.cell * 26;
    for (let i = this.falling.length - 1; i >= 0; i--) {
      const f = this.falling[i]!;
      f.t += dt;
      f.vy += g * dt;
      f.rot += f.vrot * dt;

      const alpha = Math.max(0, 1 - Math.max(0, f.t - 0.45) / 0.5);
      if (f.t > 1.1 || alpha <= 0) {
        this.falling.splice(i, 1);
        continue;
      }

      const xs = f.plate.cells.map((c) => c[0]);
      const ys = f.plate.cells.map((c) => c[1]);
      const cx = this.sx((Math.min(...xs) + Math.max(...xs) + 1) / 2);
      const cy = this.sy((Math.min(...ys) + Math.max(...ys) + 1) / 2, f.plate.layer);

      ctx.save();
      ctx.translate(cx + f.vx * f.t, cy + f.vy * f.t + 0.5 * g * f.t * f.t);
      ctx.rotate(f.rot);
      ctx.translate(-cx, -cy);
      this.drawPlate(f.plate, alpha);
      ctx.restore();
    }
  }

  private drawFlying(dt: number): void {
    const { ctx } = this;
    for (let i = this.flying.length - 1; i >= 0; i--) {
      const f = this.flying[i]!;
      f.t += dt;
      const k = Math.min(1, f.t / f.dur);
      if (k >= 1) {
        this.flying.splice(i, 1);
        continue;
      }
      // Ease-out, with an arc so the screw lifts off the bench before it flies.
      const e = 1 - Math.pow(1 - k, 2.2);
      const x = f.x + (f.tx - f.x) * e;
      const y = f.y + (f.ty - f.y) * e - Math.sin(k * Math.PI) * this.cell * 1.3;
      // §12: 3.5 turns over the spin.
      f.spin = k * Math.PI * 7;

      const r = this.cell * 0.3 * (1 - k * 0.42);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(f.spin);
      // A spinning screw foreshortens as it turns — cheap, and it sells rotation.
      ctx.scale(1, Math.abs(Math.cos(f.spin)) * 0.5 + 0.5);
      const base = f.golden ? PALETTE.brass : SCREW_HEX[f.color];
      ctx.fillStyle = base;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,0.6)';
      ctx.lineWidth = Math.max(1.4, r * 0.19);
      this.drawHead(f.shape, r * 0.55);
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
}
