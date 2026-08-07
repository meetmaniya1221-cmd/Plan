/**
 * The §6 difficulty curve is "waves, not a ramp". These tests assert the shape
 * of the wave rather than any individual board.
 */

import { describe, expect, it } from 'vitest';
import { CHAPTER_SIZE, planForLevel } from '../src/content/levelBank.js';
import { FTUE_BOARDS } from '../src/content/ftueBoards.js';
import { solve, predictFailRate, validateStructure } from '../src/sim/solver.js';
import { BoardSim } from '../src/sim/boardSim.js';

describe('level sequencer', () => {
  it('keeps the first 15 boards easy', () => {
    for (let l = 1; l <= 15; l++) expect(planForLevel(l).band).toBe('easy');
  });

  it('introduces hard boards no earlier than level 40', () => {
    for (let l = 1; l < 40; l++) expect(planForLevel(l).band).not.toBe('hard');
    const hardBelow200 = Array.from({ length: 160 }, (_, i) => planForLevel(i + 40)).filter((p) => p.band === 'hard');
    expect(hardBelow200.length).toBeGreaterThan(0);
  });

  it('never places two hard boards back to back below level 200', () => {
    for (let l = 1; l < 200; l++) {
      if (planForLevel(l).band === 'hard') expect(planForLevel(l + 1).band).not.toBe('hard');
    }
  });

  it('ends every chapter on a showcase board', () => {
    for (const l of [40, 80, 120, 200, 400]) {
      expect(planForLevel(l).band).toBe('showcase');
      expect(planForLevel(l).chapterEnd).toBe(true);
    }
  });

  it('drops a breather roughly every ten boards', () => {
    const breathers = Array.from({ length: 100 }, (_, i) => planForLevel(i + 101)).filter((p) => p.breather);
    // Ten blocks across levels 101–200, less the three whose position 9 is a
    // chapter end (120, 160, 200) and gets the showcase treatment instead.
    expect(breathers.length).toBe(7);
  });

  it('holds the §6 band mix across a long stretch', () => {
    const plans = Array.from({ length: 360 }, (_, i) => planForLevel(i + 41));
    const share = (b: string): number => plans.filter((p) => p.band === b).length / plans.length;

    // §6 targets: ~55% easy, ~30% medium, ~12% hard, ~3% showcase.
    expect(share('easy')).toBeGreaterThan(0.45);
    expect(share('easy')).toBeLessThan(0.6);
    expect(share('medium')).toBeGreaterThan(0.24);
    expect(share('medium')).toBeLessThan(0.36);
    expect(share('hard')).toBeGreaterThan(0.08);
    expect(share('hard')).toBeLessThan(0.16);
    expect(share('showcase')).toBeGreaterThan(0.01);
    expect(share('showcase')).toBeLessThan(0.05);
  });

  it('numbers chapters from 1 in blocks of CHAPTER_SIZE', () => {
    expect(planForLevel(1).chapter).toBe(1);
    expect(planForLevel(CHAPTER_SIZE).chapter).toBe(1);
    expect(planForLevel(CHAPTER_SIZE + 1).chapter).toBe(2);
  });
});

describe('the authored FTUE (§14)', () => {
  it('has five boards', () => {
    expect(FTUE_BOARDS.map((b) => b.levelIdx)).toEqual([1, 2, 3, 4, 5]);
  });

  for (const b of FTUE_BOARDS) {
    describe(`board ${b.levelIdx}`, () => {
      it('is structurally valid and solvable', () => {
        expect(validateStructure(b)).toEqual([]);
        expect(solve(b).solvable).toBe(true);
      });

      it('holds the ≤1% fail rate the first 15 levels promise', () => {
        expect(predictFailRate(b, 400).failRate).toBeLessThanOrEqual(0.01);
      });

      it('opens with at least one legal tap', () => {
        expect(new BoardSim(b).legalMoves().length).toBeGreaterThan(0);
      });
    });
  }

  it('board 1 is six screws over two plates, and buries one of them', () => {
    const b = FTUE_BOARDS[0]!;
    expect(b.screws).toHaveLength(6);
    expect(b.plates).toHaveLength(2);
    expect(new Set(b.screws.map((s) => s.color)).size).toBe(2);
    // The last blue screw hides under the steel plate, so the board plays in
    // two beats rather than one flat sweep.
    const sim = new BoardSim(b);
    expect(sim.legalMoves()).toHaveLength(5);
  });

  it('board 2 forces exactly one screw into the tray', () => {
    const b = FTUE_BOARDS[1]!;
    const sim = new BoardSim(b);
    // Yellow is fourth in a three-bar queue, so it has no home on turn one.
    const openColors = new Set(sim.getBars().map((x) => x.color));
    expect(openColors.has('yellow')).toBe(false);
    const yellow = b.screws.find((s) => s.color === 'yellow' && sim.isLegal(s.id))!;
    expect(yellow).toBeDefined();
    expect(sim.routePreview(yellow.id)).toEqual({ to: 'tray' });
  });

  it('board 3 can pack a bar in three taps', () => {
    const b = FTUE_BOARDS[2]!;
    const sim = new BoardSim(b);
    const yellows = b.screws.filter((s) => s.color === 'yellow');
    expect(yellows.every((s) => sim.isLegal(s.id))).toBe(true);
    for (const s of yellows) sim.tap(s.id);
    expect(sim.getBars().some((x) => x.queueIdx === 0)).toBe(false);
  });

  it('board 4 is a four-deep reveal chain', () => {
    const b = FTUE_BOARDS[3]!;
    const sim = new BoardSim(b);
    expect(Math.max(...b.plates.map((p) => p.layer))).toBe(3);
    // Three screws start buried, one per layer below the top.
    expect(b.screws.filter((s) => sim.isBlocked(s.id))).toHaveLength(3);
  });

  it('board 5 introduces real tray pressure', () => {
    const b = FTUE_BOARDS[4]!;
    const sim = new BoardSim(b);
    expect(new Set(b.screws.map((s) => s.color)).size).toBe(5);
    const homeless = b.screws.filter((s) => sim.isLegal(s.id) && sim.routePreview(s.id)?.to === 'tray');
    expect(homeless.length).toBeGreaterThan(0);
  });
});
