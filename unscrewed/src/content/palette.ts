/**
 * GDD §12 "Colour Palette" — the exact hex values from the art bible.
 * Screw colours are Deutan/Protan/Tritan-checked and every one of them carries
 * an engraved head shape (see HEAD_SHAPE in sim/types) so colour is never the
 * only channel.
 */

import type { ScrewColor } from '../sim/types.js';

export const PALETTE = {
  woodLight: '#C98A3B',
  woodDark: '#5C3A21',
  steelLight: '#B9C0C8',
  steelDark: '#7E868D',
  paper: '#F2E8D5',
  teal: '#2E8C8C',
  brass: '#D9A441',
  rust: '#A65A2E',
  warnAmber: '#E8A13C',
  ink: '#2B2B2B',
} as const;

export const SCREW_HEX: Record<ScrewColor, string> = {
  red: '#D95440',
  blue: '#4A7FD9',
  green: '#6BAF5B',
  yellow: '#E8C547',
  purple: '#9A6BD9',
  orange: '#E8873C',
  pink: '#D976A8',
  steel: '#EFEFEF',
};

/** Slightly darkened rim for the specular edge that makes screws read as metal. */
export function shade(hex: string, amount: number): string {
  const n = parseInt(hex.slice(1), 16);
  const clamp = (v: number): number => Math.max(0, Math.min(255, Math.round(v)));
  const r = clamp(((n >> 16) & 255) * (1 + amount));
  const g = clamp(((n >> 8) & 255) * (1 + amount));
  const b = clamp((n & 255) * (1 + amount));
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
}

/** Plate fills, per material. Glass is drawn translucent so the layer below glints through. */
export const MATERIAL_FILL = {
  wood: { top: '#C98A3B', side: '#8A5A28', edge: '#5C3A21' },
  steel: { top: '#B9C0C8', side: '#8E959C', edge: '#6C737A' },
  glass: { top: 'rgba(190, 225, 230, 0.42)', side: 'rgba(140, 180, 190, 0.55)', edge: '#8FB6BE' },
  gilded: { top: '#D9A441', side: '#A87A25', edge: '#7A5716' },
} as const;
