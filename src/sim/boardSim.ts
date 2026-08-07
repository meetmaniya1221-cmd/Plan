/**
 * BoardSim — the deterministic grip-graph simulation (GDD §15).
 *
 * Rules, in the order they matter:
 *
 *  1. OCCLUSION. A screw is tappable only if no surviving plate on a higher
 *     layer covers its cell. This is the whole reason plates falling is
 *     "paid-off curiosity" (§2) — dropping a plate is what unblocks the layer
 *     beneath it.
 *  2. SUPPORT. A plate falls the instant its last screw leaves. Falling is a
 *     consequence of the sim, never of the physics; the presentation layer
 *     spawns a rigidbody *after* being told the plate is gone, so a physics
 *     wobble can never corrupt game state.
 *  3. ROUTING. A freed screw seats in an open bar of its colour, else it waits
 *     in the parts tray. Overflow the tray and the board jams.
 *  4. GLASS. Steel landing on glass cracks it. Two cracks shatter it and the
 *     board is lost — the order-consequence mechanic of §6.
 *
 * No DOM, no timers, no randomness: given the same BoardDef and the same tap
 * sequence this produces the same result on a phone, in a unit test, and inside
 * the solver bot.
 */

import {
  BAR_SLOTS,
  type BarState,
  type BoardDef,
  type BoardStatus,
  type Cell,
  type IllegalReason,
  type PlateDef,
  type PlateState,
  type ScrewColor,
  type ScrewDef,
  type ScrewState,
  type SimEvent,
  type TapResult,
} from './types.js';

const cellKey = (c: Cell): number => c[0] * 1000 + c[1];

/** Serialisable mid-board state — GDD §2/§7: quitting mid-board preserves it exactly. */
export interface BoardSnapshot {
  readonly boardId: string;
  readonly screws: { id: number; loosened: number; freed: boolean; revealed: boolean }[];
  readonly plates: { id: number; integrity: number; fallen: boolean }[];
  readonly bars: { queueIdx: number; color: ScrewColor; slots: number[] }[];
  readonly nextQueueIdx: number;
  readonly tray: number[];
  readonly tempHoles: number;
  readonly status: BoardStatus;
  readonly pendingOverflow: number | null;
  readonly taps: number;
  readonly maxTrayFill: number;
  readonly goldenBolts: number;
}

export class BoardSim {
  readonly def: BoardDef;

  private screwState = new Map<number, ScrewState>();
  private plateState = new Map<number, PlateState>();
  private screwById = new Map<number, ScrewDef>();
  private plateById = new Map<number, PlateDef>();
  /** plateId -> screw ids still holding it down. */
  private plateScrews = new Map<number, Set<number>>();
  /** cell key -> plates covering that cell, sorted by layer descending. */
  private cellPlates = new Map<number, PlateDef[]>();
  /**
   * linkGroup -> its screws in chain order. Built once, because the naive form
   * ("scan every screw looking for a lower order in my group") is O(screws) per
   * legality check, and legality checks are the solver's innermost loop — the
   * cost lands as O(screws²) on every node it expands.
   */
  private linkChains = new Map<number, ScrewDef[]>();

  private bars: BarState[] = [];
  private nextQueueIdx = 0;
  private tray: number[] = [];
  private tempHoles = 0;
  private status: BoardStatus = 'playing';
  private pendingOverflow: number | null = null;

  // Telemetry the result card and §16 analytics read back out.
  private taps = 0;
  private maxTrayFill = 0;
  private goldenBolts = 0;

  constructor(def: BoardDef) {
    this.def = def;

    for (const p of def.plates) {
      this.plateById.set(p.id, p);
      this.plateState.set(p.id, {
        id: p.id,
        integrity: p.material === 'glass' ? 2 : Infinity,
        fallen: false,
      });
      this.plateScrews.set(p.id, new Set());
      for (const c of p.cells) {
        const k = cellKey(c);
        let list = this.cellPlates.get(k);
        if (!list) this.cellPlates.set(k, (list = []));
        list.push(p);
      }
    }
    for (const list of this.cellPlates.values()) list.sort((a, b) => b.layer - a.layer);

    for (const s of def.screws) {
      this.screwById.set(s.id, s);
      if (s.linkGroup !== undefined) {
        let chain = this.linkChains.get(s.linkGroup);
        if (!chain) this.linkChains.set(s.linkGroup, (chain = []));
        chain.push(s);
      }
      this.screwState.set(s.id, {
        id: s.id,
        loosened: 0,
        freed: false,
        revealed: s.type !== 'mystery',
      });
      this.plateScrews.get(s.plateId)?.add(s.id);
    }

    for (const chain of this.linkChains.values()) {
      chain.sort((a, b) => (a.linkOrder ?? 0) - (b.linkOrder ?? 0));
    }

    // Open the starting bars. Nothing is in the tray yet, so no drain can fire.
    for (let i = 0; i < def.activeBars && i < def.barQueue.length; i++) {
      this.bars.push({ queueIdx: i, color: def.barQueue[i]!, slots: [] });
    }
    this.nextQueueIdx = this.bars.length;

    // A board authored with zero screws is already clear.
    if (def.screws.length === 0) this.status = 'won';
  }

  // -------------------------------------------------------------------------
  // Queries
  // -------------------------------------------------------------------------

  getStatus(): BoardStatus {
    return this.status;
  }

  getBars(): readonly BarState[] {
    return this.bars;
  }

  getTray(): readonly number[] {
    return this.tray;
  }

  getTraySize(): number {
    return this.def.traySize + this.tempHoles;
  }

  /** GDD §2: at 4/5 the rim glows amber, the music thins, haptics add a warning pulse. */
  isTrayWarning(): boolean {
    return this.tray.length >= this.getTraySize() - 1 && this.tray.length > 0;
  }

  getScrewState(id: number): ScrewState | undefined {
    return this.screwState.get(id);
  }

  getPlateState(id: number): PlateState | undefined {
    return this.plateState.get(id);
  }

  /** Screws still on the board — the HUD's remaining counter and the §2 badge. */
  screwsRemaining(): number {
    let n = 0;
    for (const s of this.screwState.values()) if (!s.freed) n++;
    return n;
  }

  platesRemaining(): number {
    let n = 0;
    for (const p of this.plateState.values()) if (!p.fallen) n++;
    return n;
  }

  goldenBoltsEarned(): number {
    return this.goldenBolts;
  }

  tapCount(): number {
    return this.taps;
  }

  /** GDD §2 "Clean Clear": stamped when the tray never passed 2/5. */
  isCleanClear(): boolean {
    return this.status === 'won' && this.maxTrayFill <= 2;
  }

  peakTrayFill(): number {
    return this.maxTrayFill;
  }

  /** The colours queued but not yet on screen — the preview taught on board 3 (§14). */
  upcomingBars(): readonly ScrewColor[] {
    return this.def.barQueue.slice(this.nextQueueIdx);
  }

  /**
   * The topmost surviving plate covering `cell`, or undefined.
   * `aboveLayer` restricts the search to plates strictly above a layer.
   */
  private topPlateAt(cell: Cell, aboveLayer = -1): PlateDef | undefined {
    const list = this.cellPlates.get(cellKey(cell));
    if (!list) return undefined;
    for (const p of list) {
      if (p.layer <= aboveLayer) break; // sorted descending — nothing else qualifies
      if (!this.plateState.get(p.id)!.fallen) return p;
    }
    return undefined;
  }

  /** Rule 1. Returns the blocking plate, or undefined when the screw is reachable. */
  blockingPlate(screwId: number): PlateDef | undefined {
    const s = this.screwById.get(screwId);
    if (!s) return undefined;
    const plate = this.plateById.get(s.plateId)!;
    return this.topPlateAt(s.cell, plate.layer);
  }

  isBlocked(screwId: number): boolean {
    return this.blockingPlate(screwId) !== undefined;
  }

  /** Rule for `linked` screws: only the lowest unfreed order in the chain is legal. */
  private linkBlocker(s: ScrewDef): ScrewDef | undefined {
    if (s.type !== 'linked' || s.linkGroup === undefined) return undefined;
    const chain = this.linkChains.get(s.linkGroup);
    if (!chain) return undefined;
    for (const other of chain) {
      if (other.id === s.id) continue;
      if ((other.linkOrder ?? 0) < (s.linkOrder ?? 0) && !this.screwState.get(other.id)!.freed) {
        return other;
      }
    }
    return undefined;
  }

  /** The screw that must come out before `screwId` in its chain, if any. */
  linkPredecessor(screwId: number): number | undefined {
    const s = this.screwById.get(screwId);
    return s ? this.linkBlocker(s)?.id : undefined;
  }

  isLegal(screwId: number): boolean {
    if (this.status !== 'playing') return false;
    const s = this.screwById.get(screwId);
    if (!s) return false;
    if (this.screwState.get(s.id)!.freed) return false;
    if (this.isBlocked(s.id)) return false;
    if (this.linkBlocker(s)) return false;
    return true;
  }

  /** Every screw the player could legally tap right now — powers save-me's 15s guidance. */
  legalMoves(): number[] {
    const out: number[] = [];
    for (const s of this.def.screws) if (this.isLegal(s.id)) out.push(s.id);
    return out;
  }

  /**
   * Where a screw would land if freed now. `null` means it would overflow the
   * tray — the check behind §8's anti-dark-pattern rule that save-me is only
   * offered when the rescue genuinely makes the board winnable.
   */
  routePreview(screwId: number): { to: 'bar'; queueIdx: number } | { to: 'tray' } | null {
    const s = this.screwById.get(screwId);
    if (!s) return null;
    const bar = this.bars.find((b) => b.color === s.color && b.slots.length < BAR_SLOTS);
    if (bar) return { to: 'bar', queueIdx: bar.queueIdx };
    if (this.tray.length < this.getTraySize()) return { to: 'tray' };
    return null;
  }

  // -------------------------------------------------------------------------
  // Mutations
  // -------------------------------------------------------------------------

  /**
   * The one player verb. Returns `ok: false` with a reason for illegal taps —
   * §12 asks for a head wiggle and a blocking-plate outline flash, never a red X.
   */
  tap(screwId: number): TapResult {
    const events: SimEvent[] = [];

    if (this.status !== 'playing') {
      return this.illegal(screwId, 'not_playing');
    }
    const s = this.screwById.get(screwId);
    if (!s) return this.illegal(screwId, 'no_such_screw');

    const st = this.screwState.get(s.id)!;
    if (st.freed) return this.illegal(screwId, 'already_freed');

    const blocker = this.blockingPlate(s.id);
    if (blocker) {
      return {
        ok: false,
        events: [{ kind: 'illegal', screwId, reason: 'blocked', blockingPlateId: blocker.id }],
      };
    }
    const linkBlocker = this.linkBlocker(s);
    if (linkBlocker) {
      return { ok: false, events: [{ kind: 'illegal', screwId, reason: 'link_order' }] };
    }

    this.taps++;

    // Rusted screws take two taps, or one Oil Can (see `applyOilCan`).
    if (s.type === 'rusted' && st.loosened < 1) {
      st.loosened = 1;
      events.push({ kind: 'screw_loosened', screwId });
      return { ok: true, events };
    }

    this.freeScrew(s, events);
    return { ok: true, events };
  }

  /** Oil Can booster (§5): instantly loosens one rusted screw without freeing it. */
  applyOilCan(screwId: number): boolean {
    const s = this.screwById.get(screwId);
    if (!s || s.type !== 'rusted') return false;
    const st = this.screwState.get(s.id)!;
    if (st.freed || st.loosened >= 1) return false;
    st.loosened = 1;
    return true;
  }

  /** Spare Rack booster (§5): +1 tray hole for this board, bought before it starts. */
  applySpareRack(): void {
    this.tempHoles += 1;
  }

  /**
   * Undo Wrench booster (§5): returns the last screw from the tray to the board.
   * It goes back onto its plate, so the plate is standing again if it had fallen.
   */
  applyUndoWrench(): number | null {
    const id = this.tray.pop();
    if (id === undefined) return null;
    const s = this.screwById.get(id)!;
    const st = this.screwState.get(id)!;
    st.freed = false;
    st.revealed = s.type !== 'mystery';
    st.loosened = s.type === 'rusted' ? 1 : 0;
    this.plateScrews.get(s.plateId)!.add(id);
    const ps = this.plateState.get(s.plateId)!;
    if (ps.fallen) ps.fallen = false;
    return id;
  }

  /**
   * Magnet booster (§5): pulls every reachable screw of one colour into its
   * bar/tray. Stops early if the board jams, so the magnet can't hide a loss.
   */
  applyMagnet(color: ScrewColor): SimEvent[] {
    const events: SimEvent[] = [];
    let progress = true;
    while (progress && this.status === 'playing') {
      progress = false;
      for (const s of this.def.screws) {
        if (s.color !== color || !this.isLegal(s.id)) continue;
        const st = this.screwState.get(s.id)!;
        if (s.type === 'rusted' && st.loosened < 1) st.loosened = 1;
        this.freeScrew(s, events);
        progress = true;
        break; // the board changed underneath us; rescan
      }
    }
    return events;
  }

  /**
   * Save-me (§2, §8): one rewarded video or 60 brass buys a temporary sixth
   * tray hole. Offered once per board, and only when the tray actually jammed.
   */
  acceptSaveMe(): SimEvent[] {
    if (this.status !== 'overflow_pending') return [];
    const events: SimEvent[] = [];
    this.tempHoles += 1;
    this.status = 'playing';
    const pending = this.pendingOverflow;
    this.pendingOverflow = null;
    if (pending !== null) {
      const s = this.screwById.get(pending)!;
      this.route(s, events);
    }
    this.checkWin(events);
    return events;
  }

  declineSaveMe(): SimEvent[] {
    if (this.status !== 'overflow_pending') return [];
    this.status = 'lost';
    this.pendingOverflow = null;
    return [{ kind: 'lost' }];
  }

  /** Player quit or the board deadlocked. */
  forfeit(): void {
    if (this.status === 'playing' || this.status === 'overflow_pending') this.status = 'lost';
  }

  // -------------------------------------------------------------------------
  // Internals
  // -------------------------------------------------------------------------

  private illegal(screwId: number, reason: IllegalReason): TapResult {
    return { ok: false, events: [{ kind: 'illegal', screwId, reason }] };
  }

  private freeScrew(s: ScrewDef, events: SimEvent[]): void {
    const st = this.screwState.get(s.id)!;
    st.freed = true;
    st.revealed = true; // mystery screws show their true colour the moment they pop
    this.plateScrews.get(s.plateId)!.delete(s.id);

    if (s.type === 'golden') {
      this.goldenBolts++;
      events.push({ kind: 'golden_bolt', screwId: s.id });
    }

    this.route(s, events);
    if (this.status !== 'playing') return;

    // Rule 2 — the plate lets go the instant its last screw is out.
    if (this.plateScrews.get(s.plateId)!.size === 0) {
      this.dropPlate(s.plateId, events);
    }
    if (this.status !== 'playing') return;

    this.checkWin(events);
  }

  /** Rule 3 — seat in a matching open bar, else the tray, else jam. */
  private route(s: ScrewDef, events: SimEvent[]): void {
    const bar = this.bars.find((b) => b.color === s.color && b.slots.length < BAR_SLOTS);
    if (bar) {
      bar.slots.push(s.id);
      events.push({ kind: 'screw_freed', screwId: s.id, color: s.color, to: 'bar', barQueueIdx: bar.queueIdx });
      if (bar.slots.length === BAR_SLOTS) this.packBar(bar, events);
      return;
    }

    if (this.tray.length >= this.getTraySize()) {
      this.status = 'overflow_pending';
      this.pendingOverflow = s.id;
      events.push({ kind: 'overflow', screwId: s.id });
      return;
    }

    this.tray.push(s.id);
    this.maxTrayFill = Math.max(this.maxTrayFill, this.tray.length);
    events.push({ kind: 'screw_freed', screwId: s.id, color: s.color, to: 'tray' });
    if (this.isTrayWarning()) {
      events.push({ kind: 'tray_warning', filled: this.tray.length, size: this.getTraySize() });
    }
  }

  private packBar(bar: BarState, events: SimEvent[]): void {
    const idx = this.bars.indexOf(bar);
    if (idx >= 0) this.bars.splice(idx, 1);
    events.push({ kind: 'bar_packed', queueIdx: bar.queueIdx, color: bar.color });
    this.openNextBar(idx < 0 ? this.bars.length : idx, events);
  }

  /**
   * Slides the next queued colour into the freed slot and immediately swallows
   * any matching screws waiting in the tray — GDD §2 Endowed Progress: "new
   * collector bars slide in pre-seeded with screws the player already freed".
   * A pre-seed can fill the bar outright, which packs it and pulls in the next.
   */
  private openNextBar(at: number, events: SimEvent[]): void {
    if (this.nextQueueIdx >= this.def.barQueue.length) return;

    const queueIdx = this.nextQueueIdx++;
    const color = this.def.barQueue[queueIdx]!;
    const bar: BarState = { queueIdx, color, slots: [] };
    this.bars.splice(Math.min(at, this.bars.length), 0, bar);
    events.push({ kind: 'bar_opened', queueIdx, color });

    const drained: number[] = [];
    for (let i = 0; i < this.tray.length && bar.slots.length < BAR_SLOTS; ) {
      const id = this.tray[i]!;
      if (this.screwById.get(id)!.color === color) {
        this.tray.splice(i, 1);
        bar.slots.push(id);
        drained.push(id);
      } else {
        i++;
      }
    }
    if (drained.length > 0) {
      events.push({ kind: 'tray_drained', screwIds: drained, barQueueIdx: queueIdx });
    }
    if (bar.slots.length === BAR_SLOTS) this.packBar(bar, events);
  }

  /**
   * Rule 2 + Rule 4. The plate is removed from the sim; the presentation layer
   * spawns the rigidbody afterwards. On the way down it cracks any glass it
   * lands on.
   */
  private dropPlate(plateId: number, events: SimEvent[]): void {
    const ps = this.plateState.get(plateId)!;
    if (ps.fallen) return;
    ps.fallen = true;
    events.push({ kind: 'plate_fell', plateId });

    const plate = this.plateById.get(plateId)!;
    // Everything directly beneath the footprint takes the impact; only the
    // topmost survivor per cell is actually hit.
    const hit = new Set<number>();
    for (const c of plate.cells) {
      const below = this.topPlateAt(c, -1);
      if (below && below.id !== plateId && below.layer < plate.layer) hit.add(below.id);
    }
    for (const id of hit) {
      const target = this.plateById.get(id)!;
      if (target.material !== 'glass') continue;
      this.crackGlass(id, events);
      if (this.status !== 'playing') return;
    }
  }

  private crackGlass(plateId: number, events: SimEvent[]): void {
    const ps = this.plateState.get(plateId)!;
    if (ps.fallen) return;
    ps.integrity -= 1;
    if (ps.integrity > 0) {
      events.push({ kind: 'plate_cracked', plateId, integrityLeft: ps.integrity });
      return;
    }
    const spilled = [...(this.plateScrews.get(plateId) ?? [])];
    ps.fallen = true;
    events.push({ kind: 'plate_shattered', plateId, spilledScrewIds: spilled });
    // §6: glass is the order-consequence mechanic. Shattering ends the board —
    // the single crack at integrity 1 is the warning the player is given first.
    this.status = 'lost';
    events.push({ kind: 'lost' });
  }

  private checkWin(events: SimEvent[]): void {
    if (this.status !== 'playing') return;
    if (this.screwsRemaining() > 0) return;
    this.status = 'won';
    events.push({ kind: 'won' });
  }

  // -------------------------------------------------------------------------
  // Persistence & search support
  // -------------------------------------------------------------------------

  snapshot(): BoardSnapshot {
    return {
      boardId: this.def.id,
      screws: [...this.screwState.values()].map((s) => ({
        id: s.id,
        loosened: s.loosened,
        freed: s.freed,
        revealed: s.revealed,
      })),
      plates: [...this.plateState.values()].map((p) => ({
        id: p.id,
        integrity: p.integrity === Infinity ? -1 : p.integrity,
        fallen: p.fallen,
      })),
      bars: this.bars.map((b) => ({ queueIdx: b.queueIdx, color: b.color, slots: [...b.slots] })),
      nextQueueIdx: this.nextQueueIdx,
      tray: [...this.tray],
      tempHoles: this.tempHoles,
      status: this.status,
      pendingOverflow: this.pendingOverflow,
      taps: this.taps,
      maxTrayFill: this.maxTrayFill,
      goldenBolts: this.goldenBolts,
    };
  }

  restore(snap: BoardSnapshot): void {
    if (snap.boardId !== this.def.id) {
      throw new Error(`snapshot is for board ${snap.boardId}, not ${this.def.id}`);
    }
    for (const s of snap.screws) {
      const st = this.screwState.get(s.id);
      if (!st) continue;
      st.loosened = s.loosened;
      st.freed = s.freed;
      st.revealed = s.revealed;
    }
    for (const p of snap.plates) {
      const ps = this.plateState.get(p.id);
      if (!ps) continue;
      ps.integrity = p.integrity === -1 ? Infinity : p.integrity;
      ps.fallen = p.fallen;
    }
    // Single pass, not plate×screw — `fork()` runs this on every solver node.
    for (const set of this.plateScrews.values()) set.clear();
    for (const s of this.def.screws) {
      if (!this.screwState.get(s.id)!.freed) this.plateScrews.get(s.plateId)!.add(s.id);
    }
    this.bars = snap.bars.map((b) => ({ queueIdx: b.queueIdx, color: b.color, slots: [...b.slots] }));
    this.nextQueueIdx = snap.nextQueueIdx;
    this.tray = [...snap.tray];
    this.tempHoles = snap.tempHoles;
    this.status = snap.status;
    this.pendingOverflow = snap.pendingOverflow;
    this.taps = snap.taps;
    this.maxTrayFill = snap.maxTrayFill;
    this.goldenBolts = snap.goldenBolts;
  }

  /** Cheap deep clone for search — avoids re-deriving the static indexes. */
  fork(): BoardSim {
    const clone = new BoardSim(this.def);
    clone.restore(this.snapshot());
    return clone;
  }

  /**
   * Canonical key for the solver's visited set. Two states with the same key
   * are interchangeable: same screws out, same bars open with the same fill,
   * same tray contents (order-insensitive — the tray is a set of holes).
   */
  stateKey(): string {
    const freed: number[] = [];
    const half: number[] = [];
    for (const s of this.screwState.values()) {
      if (s.freed) freed.push(s.id);
      else if (s.loosened > 0) half.push(s.id);
    }
    freed.sort((a, b) => a - b);
    half.sort((a, b) => a - b);
    const bars = this.bars
      .map((b) => `${b.queueIdx}:${b.slots.length}`)
      .sort()
      .join(',');
    const tray = [...this.tray].sort((a, b) => a - b).join(',');
    return `${freed.join(',')}|${half.join(',')}|${bars}|${this.nextQueueIdx}|${tray}|${this.tempHoles}`;
  }
}
