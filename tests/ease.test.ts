/**
 * The easing curves are load-bearing now — the unscrew arc, the plate blend and
 * every impact read off them — so they get the same treatment as the sim.
 */

import { describe, expect, it } from 'vitest';
import {
  anticipate,
  clamp01,
  inCubic,
  inOutCubic,
  linear,
  outBack,
  outCubic,
  outQuint,
  pulse,
  springDecay,
} from '../src/client/ease.js';

const CURVES = { linear, outCubic, outQuint, inCubic, inOutCubic } as const;

describe('easing', () => {
  it('clamps out-of-range input', () => {
    expect(clamp01(-3)).toBe(0);
    expect(clamp01(4)).toBe(1);
    expect(clamp01(0.4)).toBe(0.4);
  });

  for (const [name, fn] of Object.entries(CURVES)) {
    describe(name, () => {
      it('starts at 0 and ends at 1', () => {
        expect(fn(0)).toBeCloseTo(0, 6);
        expect(fn(1)).toBeCloseTo(1, 6);
      });

      it('is monotonic — an animation must never run backwards', () => {
        let prev = -Infinity;
        for (let t = 0; t <= 1.0001; t += 0.01) {
          const v = fn(t);
          expect(v).toBeGreaterThanOrEqual(prev - 1e-9);
          prev = v;
        }
      });

      it('is clamped outside [0,1], so a dropped frame cannot overshoot', () => {
        expect(fn(-1)).toBeCloseTo(0, 6);
        expect(fn(2)).toBeCloseTo(1, 6);
      });
    });
  }

  it('outCubic decelerates: most of the distance is covered early', () => {
    expect(outCubic(0.5)).toBeGreaterThan(0.8);
  });

  it('outQuint decelerates harder than outCubic', () => {
    expect(outQuint(0.5)).toBeGreaterThan(outCubic(0.5));
  });

  it('inCubic accelerates: most of the distance is covered late', () => {
    expect(inCubic(0.5)).toBeLessThan(0.2);
  });

  it('outBack overshoots past the target before settling', () => {
    const peak = Math.max(...Array.from({ length: 101 }, (_, i) => outBack(i / 100)));
    expect(peak).toBeGreaterThan(1);
    expect(outBack(1)).toBeCloseTo(1, 6);
    // An overshoot that never comes back is a bug, not a flourish.
    expect(outBack(0.999)).toBeGreaterThan(0.99);
  });

  it('anticipate pulls away from the target first', () => {
    // The whole point of the bite: it goes negative before it goes positive.
    expect(anticipate(0.15)).toBeLessThan(0);
    expect(anticipate(0)).toBeCloseTo(0, 6);
    expect(anticipate(1)).toBeCloseTo(1, 6);
  });

  it('springDecay rings and settles', () => {
    expect(springDecay(0)).toBeCloseTo(1, 6);
    expect(Math.abs(springDecay(1))).toBeLessThan(0.01);
    // It must actually cross zero, or it is not oscillating.
    const values = Array.from({ length: 50 }, (_, i) => springDecay(i / 50));
    expect(values.some((v) => v < 0)).toBe(true);
  });

  it('pulse rises to 1 at the midpoint and returns to 0', () => {
    expect(pulse(0)).toBeCloseTo(0, 6);
    expect(pulse(0.5)).toBeCloseTo(1, 6);
    expect(pulse(1)).toBeCloseTo(0, 6);
  });
});
