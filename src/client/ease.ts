/**
 * Easing curves, named for what they do to a viewer rather than for their maths.
 *
 * GDD §12 "Animation Principles" asks for anticipation, ease-out spins,
 * overshoot, weight and follow-through. Those are curve choices, so they live
 * in one place — scattering `1 - Math.pow(1 - t, 2.2)` through a renderer is
 * how animation drifts out of tune with itself.
 */

export const clamp01 = (t: number): number => (t < 0 ? 0 : t > 1 ? 1 : t);

/**
 * Constant speed. Almost always the wrong answer; here for completeness — and
 * clamped like every other curve in this file, because a caller that hands one
 * of these a `t` past 1 (a dropped frame, a long GC pause) must get the same
 * behaviour whichever curve it happens to be using.
 */
export const linear = (t: number): number => clamp01(t);

/** Fast start, long settle. The workhorse for anything decelerating into place. */
export const outCubic = (t: number): number => 1 - Math.pow(1 - clamp01(t), 3);

/** Sharper than outCubic — for a spin that has real momentum to shed. */
export const outQuint = (t: number): number => 1 - Math.pow(1 - clamp01(t), 5);

/** Slow start. Use for something being pulled, not something being released. */
export const inCubic = (t: number): number => Math.pow(clamp01(t), 3);

/** Symmetric. Good for camera moves and anything that starts and ends at rest. */
export const inOutCubic = (t: number): number => {
  const u = clamp01(t);
  return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
};

/**
 * Overshoots the target and settles back. The difference between an object
 * arriving and an object *landing*.
 */
export const outBack = (t: number, overshoot = 1.7): number => {
  const u = clamp01(t) - 1;
  const c = overshoot + 1;
  return 1 + c * u * u * u + overshoot * u * u;
};

/**
 * Pulls *away* from the target before moving toward it — the anticipation
 * every unscrew starts with (§12: "a 1/8 counter-turn bite").
 */
export const anticipate = (t: number, backAmount = 0.28): number => {
  const u = clamp01(t);
  return u * u * ((backAmount + 1) * u - backAmount);
};

/** A decaying oscillation, for impacts that ring rather than stop dead. */
export const springDecay = (t: number, frequency = 12, damping = 6): number =>
  Math.exp(-damping * clamp01(t)) * Math.cos(frequency * clamp01(t));

/** Rises to 1 and falls back to 0 — one-shot punches and flashes. */
export const pulse = (t: number): number => Math.sin(clamp01(t) * Math.PI);
