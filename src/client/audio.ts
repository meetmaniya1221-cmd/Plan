/**
 * GDD §13 "Audio Design", synthesised.
 *
 * Everything here is generated in WebAudio rather than sampled, which buys the
 * two properties §13 actually asks for: round-robin variation cheap enough to
 * run on every tap (8 variants × 6 velocity layers is just parameter jitter),
 * and per-material timbres that stay distinct at phone-speaker bandwidth.
 *
 * Structure follows the doc's reward tiering, quietest to loudest:
 *   slot snick (constant) → bar clank + chord tone (frequent) → crate fanfare
 *   (periodic) → golden bolt deep triple-tick + shimmer (rare) → machine
 *   completion, where the machine itself becomes the instrument.
 *
 * Mix rules implemented: reward sounds duck music by 6 dB for 0.8s; the tray
 * thud is deliberately drier and duller than any bar sound, so safety and
 * danger are coded acoustically; SFX stay fully expressive with music off.
 */

import type { PlateMaterial } from '../sim/types.js';

export type MusicIntensity = 'calm' | 'working' | 'pressure';

const MASTER_GAIN = 0.55;

export class AudioBus {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private convolver: ConvolverNode | null = null;
  private reverbSend: GainNode | null = null;

  private musicTimer: number | null = null;
  private musicStep = 0;
  private intensity: MusicIntensity = 'calm';

  private roundRobin = 0;

  musicEnabled = true;
  sfxEnabled = true;

  /** Must be called from a user gesture — browsers refuse audio otherwise. */
  unlock(): void {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') void this.ctx.resume();
      return;
    }
    type WindowWithWebkitAudio = Window & { webkitAudioContext?: typeof AudioContext };
    const Ctor = window.AudioContext ?? (window as WindowWithWebkitAudio).webkitAudioContext;
    if (!Ctor) return;

    this.ctx = new Ctor();
    this.master = this.ctx.createGain();
    this.master.gain.value = MASTER_GAIN;
    this.master.connect(this.ctx.destination);

    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.value = 0.3;
    this.musicGain.connect(this.master);

    this.sfxGain = this.ctx.createGain();
    this.sfxGain.gain.value = 1;
    this.sfxGain.connect(this.master);

    // A short synthetic room so plate clatters have somewhere to land.
    this.convolver = this.ctx.createConvolver();
    this.convolver.buffer = this.makeImpulse(1.1, 2.6);
    this.reverbSend = this.ctx.createGain();
    this.reverbSend.gain.value = 0.22;
    this.reverbSend.connect(this.convolver);
    this.convolver.connect(this.master);
  }

  private makeImpulse(seconds: number, decay: number): AudioBuffer {
    const ctx = this.ctx!;
    const n = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(2, n, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const data = buf.getChannelData(c);
      for (let i = 0; i < n; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, decay);
      }
    }
    return buf;
  }

  private noiseBuffer(seconds: number): AudioBuffer {
    const ctx = this.ctx!;
    const n = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(1, n, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < n; i++) data[i] = Math.random() * 2 - 1;
    return buf;
  }

  private get now(): number {
    return this.ctx?.currentTime ?? 0;
  }

  /** One filtered noise burst — the building block of every mechanical sound. */
  private burst(opts: {
    dur: number;
    freq: number;
    q?: number;
    gain?: number;
    type?: BiquadFilterType;
    reverb?: number;
    delay?: number;
  }): void {
    if (!this.ctx || !this.sfxEnabled) return;
    const t = this.now + (opts.delay ?? 0);
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer(Math.max(0.02, opts.dur));

    const filter = this.ctx.createBiquadFilter();
    filter.type = opts.type ?? 'bandpass';
    filter.frequency.value = opts.freq;
    filter.Q.value = opts.q ?? 6;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(opts.gain ?? 0.3, t + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + opts.dur);

    src.connect(filter).connect(gain).connect(this.sfxGain!);
    if (opts.reverb && this.reverbSend) {
      const send = this.ctx.createGain();
      send.gain.value = opts.reverb;
      gain.connect(send).connect(this.reverbSend);
    }
    src.start(t);
    src.stop(t + opts.dur + 0.02);
  }

  /** A pitched partial — used for chord tones, fanfares and machine voices. */
  private tone(opts: {
    freq: number;
    dur: number;
    gain?: number;
    type?: OscillatorType;
    delay?: number;
    reverb?: number;
    glide?: number;
  }): void {
    if (!this.ctx || !this.sfxEnabled) return;
    const t = this.now + (opts.delay ?? 0);
    const osc = this.ctx.createOscillator();
    osc.type = opts.type ?? 'triangle';
    osc.frequency.setValueAtTime(opts.freq, t);
    if (opts.glide) osc.frequency.exponentialRampToValueAtTime(opts.glide, t + opts.dur);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(opts.gain ?? 0.16, t + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + opts.dur);

    osc.connect(gain).connect(this.sfxGain!);
    if (opts.reverb && this.reverbSend) {
      const send = this.ctx.createGain();
      send.gain.value = opts.reverb;
      gain.connect(send).connect(this.reverbSend);
    }
    osc.start(t);
    osc.stop(t + opts.dur + 0.03);
  }

  /** §13 mix policy: reward sounds duck the music bed by 6 dB for 0.8s. */
  private duck(): void {
    if (!this.ctx || !this.musicGain) return;
    const t = this.now;
    const g = this.musicGain.gain;
    const base = this.musicEnabled ? 0.3 : 0;
    g.cancelScheduledValues(t);
    g.setValueAtTime(g.value, t);
    g.linearRampToValueAtTime(base * 0.5, t + 0.05);
    g.linearRampToValueAtTime(base, t + 0.85);
  }

  // ------------------------------------------------------------------ SFX --

  /**
   * One ratchet tick. Six velocity layers by `step`, eight round-robin
   * variants by a rotating detune — §13: "8 round-robin samples each to defeat
   * habituation".
   */
  ratchetTick(material: PlateMaterial, step: number, total: number): void {
    this.roundRobin = (this.roundRobin + 1) % 8;
    const rr = 1 + (this.roundRobin - 3.5) * 0.018;
    const velocity = 0.55 + (step / Math.max(1, total)) * 0.45;

    switch (material) {
      case 'wood':
        // Squeak-creak: a narrow resonant band that rises as the screw backs out.
        this.burst({ dur: 0.07, freq: 900 * rr + step * 60, q: 12, gain: 0.16 * velocity });
        this.tone({ freq: 320 * rr + step * 22, dur: 0.06, gain: 0.05 * velocity, type: 'sawtooth' });
        break;
      case 'steel':
        this.burst({ dur: 0.05, freq: 2400 * rr + step * 130, q: 9, gain: 0.2 * velocity });
        break;
      case 'glass':
        this.burst({ dur: 0.045, freq: 4200 * rr, q: 16, gain: 0.14 * velocity });
        this.tone({ freq: 2600 * rr, dur: 0.09, gain: 0.05 * velocity, type: 'sine' });
        break;
      case 'gilded':
        // Golden bolts turn with deeper, slower ticks (§12).
        this.burst({ dur: 0.09, freq: 1500 * rr, q: 7, gain: 0.22 * velocity });
        this.tone({ freq: 220 * rr, dur: 0.12, gain: 0.07 * velocity });
        break;
    }
  }

  /** Rusted screws grind rather than tick. */
  rustGrind(): void {
    this.burst({ dur: 0.26, freq: 700, q: 2.2, gain: 0.24 });
    this.burst({ dur: 0.2, freq: 1600, q: 3, gain: 0.12, delay: 0.03 });
  }

  /** The soft magnetic snick of a screw seating in a bar slot. */
  slotSnick(): void {
    this.burst({ dur: 0.04, freq: 3200, q: 14, gain: 0.16 });
    this.tone({ freq: 880, dur: 0.07, gain: 0.07, type: 'sine' });
  }

  /**
   * The tray thud: drier and duller than anything a bar makes, on purpose.
   * No reverb send, low-passed, no pitched partial.
   */
  trayThud(fillRatio: number): void {
    this.burst({ dur: 0.09, freq: 220 - fillRatio * 60, q: 1.6, gain: 0.22, type: 'lowpass' });
  }

  /** Bar packs away: metallic clank plus a chord tone (§13 reward tier 2). */
  barClank(): void {
    this.duck();
    this.burst({ dur: 0.18, freq: 1800, q: 4, gain: 0.3, reverb: 0.5 });
    this.burst({ dur: 0.3, freq: 420, q: 2, gain: 0.2, reverb: 0.4, delay: 0.02 });
    for (const [i, f] of [523.25, 659.25, 783.99].entries()) {
      this.tone({ freq: f, dur: 0.5, gain: 0.09, delay: 0.02 + i * 0.012, reverb: 0.35 });
    }
  }

  /** Tray drain: matching screws fly in as a whoosh chord (§12). */
  trayDrain(n: number): void {
    for (let i = 0; i < n; i++) {
      this.burst({ dur: 0.14, freq: 1200 + i * 400, q: 3, gain: 0.12, delay: i * 0.05 });
      this.tone({ freq: 440 * Math.pow(2, i / 12), dur: 0.24, gain: 0.07, delay: i * 0.05 });
    }
  }

  /** Material-true clatter with room reverb. */
  plateClatter(material: PlateMaterial): void {
    const spec: Record<PlateMaterial, { f: number; q: number; hits: number }> = {
      wood: { f: 340, q: 3, hits: 3 },
      steel: { f: 1100, q: 5, hits: 4 },
      glass: { f: 3400, q: 10, hits: 5 },
      gilded: { f: 780, q: 6, hits: 3 },
    };
    const s = spec[material];
    for (let i = 0; i < s.hits; i++) {
      this.burst({
        dur: 0.16 + Math.random() * 0.12,
        freq: s.f * (0.75 + Math.random() * 0.6),
        q: s.q,
        gain: 0.24 / (1 + i * 0.55),
        delay: i * (0.045 + Math.random() * 0.05),
        reverb: 0.55,
      });
    }
  }

  /** §2/§12 tray at 4/5: a low warning pulse; the music thins separately. */
  trayWarning(): void {
    this.tone({ freq: 110, dur: 0.4, gain: 0.14, type: 'sine' });
    this.setIntensity('pressure');
  }

  glassCrack(): void {
    this.burst({ dur: 0.12, freq: 5200, q: 14, gain: 0.28, reverb: 0.4 });
    this.burst({ dur: 0.3, freq: 2400, q: 6, gain: 0.16, delay: 0.04, reverb: 0.5 });
  }

  glassShatter(): void {
    for (let i = 0; i < 9; i++) {
      this.burst({
        dur: 0.2,
        freq: 2800 + Math.random() * 4200,
        q: 12,
        gain: 0.2,
        delay: Math.random() * 0.22,
        reverb: 0.6,
      });
    }
  }

  /** Reward tier 4: golden bolt — deep triple-tick plus shimmer. */
  goldenBolt(): void {
    this.duck();
    for (let i = 0; i < 3; i++) {
      this.burst({ dur: 0.1, freq: 900, q: 8, gain: 0.26, delay: i * 0.11, reverb: 0.4 });
      this.tone({ freq: 165, dur: 0.16, gain: 0.1, delay: i * 0.11 });
    }
    for (let i = 0; i < 5; i++) {
      this.tone({ freq: 1760 * Math.pow(2, i / 12), dur: 0.7, gain: 0.05, delay: 0.32 + i * 0.05, reverb: 0.5 });
    }
  }

  /** Reward tier 3: crate fanfare, three variants by rarity. */
  crateFanfare(rarity: 'common' | 'fine' | 'epic'): void {
    this.duck();
    const roots = { common: 392, fine: 440, epic: 523.25 } as const;
    const root = roots[rarity];
    const intervals = rarity === 'epic' ? [0, 4, 7, 12, 16] : rarity === 'fine' ? [0, 4, 7, 12] : [0, 5, 7];
    intervals.forEach((semi, i) => {
      this.tone({
        freq: root * Math.pow(2, semi / 12),
        dur: 0.7,
        gain: 0.11,
        delay: i * 0.075,
        reverb: 0.45,
      });
    });
  }

  /** Board cleared: a warmer tail on the last plate (§13 session arc). */
  boardClear(): void {
    this.duck();
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this.tone({ freq: f, dur: 1.1, gain: 0.1, delay: i * 0.06, reverb: 0.65 });
    });
  }

  /** §13: failure resolves downward — a muffled clunk and an exhale of steam. */
  boardFail(): void {
    this.burst({ dur: 0.22, freq: 180, q: 1.4, gain: 0.26, type: 'lowpass' });
    this.tone({ freq: 220, dur: 0.5, gain: 0.09, glide: 130 });
    this.burst({ dur: 0.9, freq: 3000, q: 0.7, gain: 0.07, delay: 0.12 });
  }

  /** Reward tier 5: the machine becomes the instrument. */
  machineComplete(machineId: string): void {
    this.duck();
    const motifs: Record<string, number[]> = {
      gramophone: [523.25, 587.33, 659.25, 783.99, 880, 783.99, 659.25],
      sewing: [440, 440, 523.25, 440, 587.33],
      motorbike: [110, 110, 146.83, 110, 164.81, 220],
      clocktower: [261.63, 392, 329.63, 196],
      biplane: [329.63, 415.3, 493.88, 659.25],
    };
    const motif = motifs[machineId] ?? motifs.gramophone!;
    motif.forEach((f, i) => {
      this.tone({
        freq: f,
        dur: 1.2,
        gain: 0.13,
        delay: i * 0.28,
        reverb: 0.7,
        type: machineId === 'motorbike' ? 'sawtooth' : 'triangle',
      });
    });
  }

  illegalThunk(): void {
    this.burst({ dur: 0.07, freq: 150, q: 1.2, gain: 0.16, type: 'lowpass' });
  }

  // ---------------------------------------------------------------- music --

  /**
   * Lo-fi workshop swing, three intensity layers cross-faded by board state.
   * Under tray pressure the percussion drops out and a single ticking motif
   * remains — the player hears the danger before they read it (§13).
   */
  setIntensity(next: MusicIntensity): void {
    this.intensity = next;
  }

  startMusic(): void {
    if (!this.ctx || this.musicTimer !== null) return;
    const stepMs = 260;
    this.musicTimer = window.setInterval(() => this.musicStepTick(), stepMs);
  }

  stopMusic(): void {
    if (this.musicTimer !== null) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  private musicStepTick(): void {
    if (!this.ctx || !this.musicEnabled || !this.musicGain) return;
    const step = this.musicStep++ % 16;
    const t = this.now;

    const voice = (freq: number, dur: number, gain: number, type: OscillatorType = 'sine'): void => {
      const osc = this.ctx!.createOscillator();
      osc.type = type;
      osc.frequency.value = freq;
      const g = this.ctx!.createGain();
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(gain, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(g).connect(this.musicGain!);
      osc.start(t);
      osc.stop(t + dur + 0.05);
    };

    // The clock tick is the spine — it survives into the pressure layer alone.
    if (step % 4 === 0) {
      this.burst({ dur: 0.03, freq: 2600, q: 18, gain: 0.05 });
    }

    if (this.intensity === 'pressure') return;

    // Upright bass, walking in Fmaj7.
    const bass = [87.31, 87.31, 116.54, 130.81, 87.31, 98, 116.54, 87.31];
    if (step % 2 === 0) voice(bass[(step / 2) % bass.length]!, 0.42, 0.12, 'triangle');

    if (this.intensity === 'calm') return;

    // Vibraphone comping on the off-beats, brushed hats between.
    const chord = [349.23, 440, 523.25, 659.25];
    if (step % 4 === 2) {
      const n = chord[(this.musicStep >> 2) % chord.length]!;
      voice(n, 0.9, 0.07, 'sine');
      voice(n * 2, 0.6, 0.03, 'sine');
    }
    if (step % 2 === 1) this.burst({ dur: 0.05, freq: 7000, q: 1.2, gain: 0.025 });
  }

  setMusicEnabled(on: boolean): void {
    this.musicEnabled = on;
    if (this.musicGain) this.musicGain.gain.value = on ? 0.3 : 0;
  }

  setSfxEnabled(on: boolean): void {
    this.sfxEnabled = on;
  }
}

export const audio = new AudioBus();
