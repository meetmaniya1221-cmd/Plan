/**
 * GDD §13 mix policy: "haptics mirror key SFX 1:1".
 *
 * The unscrew verb is rotation + resistance + release, and on a phone the
 * resistance is haptic. Five ticks per spin, a low pulse when the tray turns
 * amber, a heavier thump on a bar packing away.
 *
 * §14 accessibility: three intensity levels plus off, honoured by scaling
 * duration rather than by dropping patterns, so the *rhythm* of the feedback
 * stays identical at every setting.
 */

export type HapticLevel = 0 | 1 | 2 | 3;

const SCALE: Record<HapticLevel, number> = { 0: 0, 1: 0.5, 2: 1, 3: 1.6 };

class Haptics {
  private level: HapticLevel = 2;

  setLevel(level: HapticLevel): void {
    this.level = level;
  }

  private fire(pattern: number[]): void {
    if (this.level === 0) return;
    if (typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') return;
    const k = SCALE[this.level];
    try {
      navigator.vibrate(pattern.map((v, i) => (i % 2 === 0 ? Math.max(1, Math.round(v * k)) : v)));
    } catch {
      /* Vibration is a best-effort channel; never let it break a tap. */
    }
  }

  /** One ratchet click. Fired per tick of the spin, not once per screw. */
  tick(): void {
    this.fire([8]);
  }

  /** §12: the unscrew starts with a 1/8 counter-turn "bite" before it gives. */
  bite(): void {
    this.fire([14]);
  }

  /** Rusted screw, first tap: it resists. */
  grind(): void {
    this.fire([22, 20, 22]);
  }

  /** Seating in a bar slot — the lightest confirmation in the game. */
  snick(): void {
    this.fire([6]);
  }

  /** The tray is duller than the bar, in haptics as in audio. */
  trayThud(): void {
    this.fire([16]);
  }

  barPack(): void {
    this.fire([26, 40, 14]);
  }

  /** §2: at 4/5 haptics add a low warning pulse. */
  trayWarning(): void {
    this.fire([40, 90, 40]);
  }

  plateFall(): void {
    this.fire([18, 30, 12, 40, 8]);
  }

  goldenBolt(): void {
    this.fire([30, 60, 30, 60, 44]);
  }

  boardClear(): void {
    this.fire([50, 60, 30, 40, 70]);
  }

  fail(): void {
    this.fire([70]);
  }

  illegal(): void {
    this.fire([10, 40, 10]);
  }
}

export const haptics = new Haptics();
