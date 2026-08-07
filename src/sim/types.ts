/**
 * Unscrewed! — core simulation types.
 *
 * GDD §15 "Client Architecture": the board is a deterministic grip-graph
 * simulation (screws, plates, supports). Nothing in this directory may import
 * DOM, audio, or rendering code — the solver bot runs the exact same sim
 * headless, and that guarantee is what makes solvability validation meaningful.
 */

/** GDD §12 "Color Palette" — the eight screw colors, shape-coded for colorblind play. */
export const SCREW_COLORS = [
  'red',
  'blue',
  'green',
  'yellow',
  'purple',
  'orange',
  'pink',
  'steel',
] as const;
export type ScrewColor = (typeof SCREW_COLORS)[number];

/**
 * GDD §12 accessibility: "every screw color has a unique engraved head shape
 * (slot, cross, hex, square, torx, tri, ring, dot) mirrored on bar slots".
 * The mapping is fixed and shared by board, bars and tray so the shape is a
 * genuine second channel, not decoration.
 */
export const HEAD_SHAPE: Record<ScrewColor, HeadShape> = {
  red: 'slot',
  blue: 'cross',
  green: 'hex',
  yellow: 'square',
  purple: 'torx',
  orange: 'tri',
  pink: 'ring',
  steel: 'dot',
};
export type HeadShape = 'slot' | 'cross' | 'hex' | 'square' | 'torx' | 'tri' | 'ring' | 'dot';

/** Screw variants, gated in by the GDD §4 unlock schedule. */
export type ScrewType =
  | 'normal'
  /** §6: two taps, or one Oil Can. Introduced level 18. */
  | 'rusted'
  /** §6: sequence chains — lowest unfreed order in the group is the only legal one. Level 30. */
  | 'linked'
  /** §6: colour hidden until it pops free — a gamble the player times. Level 60. */
  | 'mystery'
  /** §10: lives in a gilded plate, pays a golden bolt. Level 35. */
  | 'golden';

/** Plate materials. Drives audio (§13 per-material screw audio) and glass order-consequence. */
export type PlateMaterial = 'wood' | 'steel' | 'glass' | 'gilded';

export type Cell = readonly [x: number, y: number];

export interface PlateDef {
  readonly id: number;
  /** 0 = bottom of the stack. Higher layers occlude lower ones. */
  readonly layer: number;
  readonly cells: readonly Cell[];
  readonly material: PlateMaterial;
}

export interface ScrewDef {
  readonly id: number;
  /** The plate this screw pins down. */
  readonly plateId: number;
  /** Which grid cell the head sits in. Must be one of the plate's cells. */
  readonly cell: Cell;
  readonly color: ScrewColor;
  readonly type: ScrewType;
  /** `linked` screws only: shared chain id. */
  readonly linkGroup?: number;
  /** `linked` screws only: position in the chain, ascending. */
  readonly linkOrder?: number;
}

/** GDD §6 "Banding & Target Fail Rates". */
export type Band = 'easy' | 'medium' | 'hard' | 'showcase';

export interface BoardDef {
  readonly id: string;
  readonly levelIdx: number;
  readonly gridW: number;
  readonly gridH: number;
  readonly plates: readonly PlateDef[];
  readonly screws: readonly ScrewDef[];
  /**
   * The colours of every collector bar, in the order they slide in.
   * The first `activeBars` entries are on screen at board start; each pack-away
   * pulls the next one in. Visible to the player as the queued-bar preview
   * (§14 tutorial board 3) — the queue *is* the planning puzzle.
   */
  readonly barQueue: readonly ScrewColor[];
  /** 3 at launch; 4 from level 80 (§4 "4-bar wide boards"). */
  readonly activeBars: number;
  /** 5 holes (§1). A/B test T3 runs 6 for levels 1–30. */
  readonly traySize: number;
  readonly parTimeS: number;
  readonly band: Band;
}

export const BAR_SLOTS = 3;

// ---------------------------------------------------------------------------
// Live state
// ---------------------------------------------------------------------------

export interface BarState {
  /** Index into `BoardDef.barQueue`. */
  readonly queueIdx: number;
  readonly color: ScrewColor;
  /** Screw ids seated in this bar, at most BAR_SLOTS. */
  readonly slots: number[];
}

export type BoardStatus =
  | 'playing'
  /** Tray overflowed. Save-me is on offer; declining ends the board (§2 Loss Aversion). */
  | 'overflow_pending'
  | 'won'
  | 'lost';

export interface ScrewState {
  readonly id: number;
  /** Rusted screws need two taps; this counts the taps already landed. */
  loosened: number;
  freed: boolean;
  /** Mystery screws hide their colour from the presentation layer until freed. */
  revealed: boolean;
}

export interface PlateState {
  readonly id: number;
  /** Glass starts at 2 and cracks when plates land on it; 0 shatters. */
  integrity: number;
  fallen: boolean;
}

/** Why a tap was rejected — drives the §12 feedback hierarchy, which teaches rather than scolds. */
export type IllegalReason =
  | 'blocked'
  /** A `linked` screw tapped out of sequence. */
  | 'link_order'
  | 'already_freed'
  | 'not_playing'
  | 'no_such_screw';

export type SimEvent =
  | { kind: 'screw_loosened'; screwId: number }
  | { kind: 'screw_freed'; screwId: number; color: ScrewColor; to: 'bar'; barQueueIdx: number }
  | { kind: 'screw_freed'; screwId: number; color: ScrewColor; to: 'tray' }
  | { kind: 'bar_packed'; queueIdx: number; color: ScrewColor }
  | { kind: 'bar_opened'; queueIdx: number; color: ScrewColor }
  /** A newly-opened bar swallowed screws that were waiting in the tray (§2 Endowed Progress). */
  | { kind: 'tray_drained'; screwIds: number[]; barQueueIdx: number }
  | { kind: 'plate_fell'; plateId: number }
  | { kind: 'plate_cracked'; plateId: number; integrityLeft: number }
  | { kind: 'plate_shattered'; plateId: number; spilledScrewIds: number[] }
  | { kind: 'golden_bolt'; screwId: number }
  /** Tray hit its second-to-last hole — the §2 4/5 warning state. */
  | { kind: 'tray_warning'; filled: number; size: number }
  | { kind: 'overflow'; screwId: number }
  | { kind: 'illegal'; screwId: number; reason: IllegalReason; blockingPlateId?: number }
  | { kind: 'won' }
  | { kind: 'lost' };

export interface TapResult {
  readonly ok: boolean;
  readonly events: readonly SimEvent[];
}
