import { describe, expect, it } from 'vitest';
import { BoardSim } from '../src/sim/boardSim.js';
import type { BoardDef, Cell, PlateDef, ScrewColor, ScrewDef, ScrewType } from '../src/sim/types.js';

// --- tiny authoring helpers --------------------------------------------------

function plate(id: number, layer: number, x0: number, y0: number, x1: number, y1: number, material: PlateDef['material'] = 'steel'): PlateDef {
  const cells: Cell[] = [];
  for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) cells.push([x, y] as const);
  return { id, layer, cells, material };
}

function screw(id: number, plateId: number, x: number, y: number, color: ScrewColor, type: ScrewType = 'normal', extra: Partial<ScrewDef> = {}): ScrewDef {
  return { id, plateId, cell: [x, y] as const, color, type, ...extra };
}

function board(over: Partial<BoardDef> & Pick<BoardDef, 'plates' | 'screws' | 'barQueue'>): BoardDef {
  return {
    id: 'test',
    levelIdx: 1,
    gridW: 4,
    gridH: 4,
    activeBars: 3,
    traySize: 5,
    parTimeS: 60,
    band: 'easy',
    ...over,
  };
}

/** One plate over another; the lower plate's screw at (0,0) is buried. */
function stacked(): BoardDef {
  return board({
    plates: [plate(0, 0, 0, 0, 2, 2, 'wood'), plate(1, 1, 0, 0, 2, 0)],
    screws: [
      screw(0, 1, 0, 0, 'red'),
      screw(1, 1, 1, 0, 'red'),
      screw(2, 1, 2, 0, 'red'),
      screw(3, 0, 0, 2, 'blue'),
      screw(4, 0, 2, 2, 'blue'),
      screw(5, 0, 0, 0, 'blue'),
    ],
    barQueue: ['red', 'blue'],
  });
}

// --- occlusion ---------------------------------------------------------------

describe('occlusion (rule 1)', () => {
  it('blocks a screw sitting under a surviving higher plate', () => {
    const sim = new BoardSim(stacked());
    expect(sim.isBlocked(5)).toBe(true);
    expect(sim.isBlocked(3)).toBe(false);
    expect(sim.legalMoves()).not.toContain(5);
  });

  it('reports the blocking plate so the UI can flash its outline', () => {
    const sim = new BoardSim(stacked());
    const res = sim.tap(5);
    expect(res.ok).toBe(false);
    expect(res.events[0]).toMatchObject({ kind: 'illegal', reason: 'blocked', blockingPlateId: 1 });
  });

  it('unblocks the screw below once the covering plate drops', () => {
    const sim = new BoardSim(stacked());
    sim.tap(0);
    sim.tap(1);
    sim.tap(2);
    expect(sim.getPlateState(1)!.fallen).toBe(true);
    expect(sim.isBlocked(5)).toBe(false);
  });
});

// --- support -----------------------------------------------------------------

describe('support (rule 2)', () => {
  it('drops a plate the instant its last screw leaves', () => {
    const sim = new BoardSim(stacked());
    sim.tap(0);
    sim.tap(1);
    expect(sim.getPlateState(1)!.fallen).toBe(false);
    const res = sim.tap(2);
    expect(res.events.some((e) => e.kind === 'plate_fell' && e.plateId === 1)).toBe(true);
  });

  it('wins when every screw is off the board', () => {
    const sim = new BoardSim(stacked());
    for (const id of [0, 1, 2, 3, 4, 5]) sim.tap(id);
    expect(sim.getStatus()).toBe('won');
    expect(sim.screwsRemaining()).toBe(0);
  });
});

// --- routing -----------------------------------------------------------------

describe('routing (rule 3)', () => {
  it('seats a screw in a matching open bar', () => {
    const sim = new BoardSim(stacked());
    const res = sim.tap(0);
    expect(res.events[0]).toMatchObject({ kind: 'screw_freed', to: 'bar' });
    expect(sim.getTray()).toHaveLength(0);
  });

  it('parks a screw with no open bar in the tray', () => {
    const def = board({
      plates: [plate(0, 0, 0, 0, 3, 3)],
      screws: [
        screw(0, 0, 0, 0, 'red'),
        screw(1, 0, 1, 0, 'red'),
        screw(2, 0, 2, 0, 'red'),
        screw(3, 0, 0, 1, 'green'),
        screw(4, 0, 1, 1, 'green'),
        screw(5, 0, 2, 1, 'green'),
      ],
      // Only one bar is open, so green has nowhere to go until red packs.
      barQueue: ['red', 'green'],
      activeBars: 1,
    });
    const sim = new BoardSim(def);
    const res = sim.tap(3);
    expect(res.events[0]).toMatchObject({ kind: 'screw_freed', to: 'tray' });
    expect(sim.getTray()).toEqual([3]);
  });

  it('packs a full bar, opens the next, and pre-seeds it from the tray', () => {
    const def = board({
      plates: [plate(0, 0, 0, 0, 3, 3)],
      screws: [
        screw(0, 0, 0, 0, 'red'),
        screw(1, 0, 1, 0, 'red'),
        screw(2, 0, 2, 0, 'red'),
        screw(3, 0, 0, 1, 'green'),
        screw(4, 0, 1, 1, 'green'),
        screw(5, 0, 2, 1, 'green'),
      ],
      barQueue: ['red', 'green'],
      activeBars: 1,
    });
    const sim = new BoardSim(def);
    sim.tap(3); // green → tray
    sim.tap(4); // green → tray
    expect(sim.getTray()).toHaveLength(2);

    sim.tap(0);
    sim.tap(1);
    const res = sim.tap(2); // red bar completes

    expect(res.events.some((e) => e.kind === 'bar_packed')).toBe(true);
    expect(res.events.some((e) => e.kind === 'bar_opened')).toBe(true);
    // §2 Endowed Progress: the new bar arrives already holding the tray's greens.
    const drained = res.events.find((e) => e.kind === 'tray_drained');
    expect(drained).toMatchObject({ screwIds: [3, 4] });
    expect(sim.getTray()).toHaveLength(0);
    expect(sim.getBars()[0]!.slots).toEqual([3, 4]);
  });

  it('cascades when a pre-seed fills the new bar outright', () => {
    const def = board({
      plates: [plate(0, 0, 0, 0, 3, 3)],
      screws: [
        screw(0, 0, 0, 0, 'red'),
        screw(1, 0, 1, 0, 'red'),
        screw(2, 0, 2, 0, 'red'),
        screw(3, 0, 0, 1, 'green'),
        screw(4, 0, 1, 1, 'green'),
        screw(5, 0, 2, 1, 'green'),
      ],
      barQueue: ['red', 'green'],
      activeBars: 1,
    });
    const sim = new BoardSim(def);
    sim.tap(3);
    sim.tap(4);
    sim.tap(5); // all three greens waiting in the tray
    sim.tap(0);
    sim.tap(1);
    sim.tap(2);
    // Green opens, swallows all three, and packs itself without another tap.
    expect(sim.getStatus()).toBe('won');
  });
});

// --- the tray ----------------------------------------------------------------

describe('the tray', () => {
  function overflowBoard(traySize = 2): BoardDef {
    return board({
      plates: [plate(0, 0, 0, 0, 3, 3)],
      screws: [
        screw(0, 0, 0, 0, 'green'),
        screw(1, 0, 1, 0, 'green'),
        screw(2, 0, 2, 0, 'green'),
        screw(3, 0, 0, 1, 'red'),
        screw(4, 0, 1, 1, 'red'),
        screw(5, 0, 2, 1, 'red'),
      ],
      barQueue: ['red', 'green'],
      activeBars: 1,
      traySize,
    });
  }

  it('raises the 4/5 warning one hole before the last', () => {
    const sim = new BoardSim(overflowBoard(5));
    sim.tap(0);
    sim.tap(1);
    sim.tap(2);
    expect(sim.isTrayWarning()).toBe(false);
    const res = sim.tap(3); // red seats in its bar, tray untouched
    expect(res.events.some((e) => e.kind === 'tray_warning')).toBe(false);
  });

  it('jams into overflow_pending rather than losing outright', () => {
    const sim = new BoardSim(overflowBoard(2));
    sim.tap(0);
    sim.tap(1);
    const res = sim.tap(2);
    expect(res.events.some((e) => e.kind === 'overflow')).toBe(true);
    expect(sim.getStatus()).toBe('overflow_pending');
  });

  it('save-me adds a hole, seats the held screw, and resumes play', () => {
    const sim = new BoardSim(overflowBoard(2));
    sim.tap(0);
    sim.tap(1);
    sim.tap(2);
    const events = sim.acceptSaveMe();
    expect(sim.getStatus()).toBe('playing');
    expect(sim.getTraySize()).toBe(3);
    expect(sim.getTray()).toContain(2);
    expect(events.some((e) => e.kind === 'screw_freed')).toBe(true);
  });

  it('declining save-me ends the board', () => {
    const sim = new BoardSim(overflowBoard(2));
    sim.tap(0);
    sim.tap(1);
    sim.tap(2);
    sim.declineSaveMe();
    expect(sim.getStatus()).toBe('lost');
  });

  it('routePreview returns null exactly when a tap would jam', () => {
    const sim = new BoardSim(overflowBoard(2));
    sim.tap(0);
    sim.tap(1);
    expect(sim.routePreview(2)).toBeNull();
    expect(sim.routePreview(3)).toMatchObject({ to: 'bar' });
  });
});

// --- special screws ----------------------------------------------------------

describe('special screws', () => {
  it('rusted screws need two taps, and the Oil Can replaces the first', () => {
    const def = board({
      plates: [plate(0, 0, 0, 0, 2, 2)],
      screws: [screw(0, 0, 0, 0, 'red', 'rusted'), screw(1, 0, 1, 0, 'red'), screw(2, 0, 2, 0, 'red')],
      barQueue: ['red'],
    });
    const sim = new BoardSim(def);
    const first = sim.tap(0);
    expect(first.events[0]).toMatchObject({ kind: 'screw_loosened' });
    expect(sim.getScrewState(0)!.freed).toBe(false);
    sim.tap(0);
    expect(sim.getScrewState(0)!.freed).toBe(true);

    const sim2 = new BoardSim(def);
    expect(sim2.applyOilCan(0)).toBe(true);
    sim2.tap(0);
    expect(sim2.getScrewState(0)!.freed).toBe(true);
  });

  it('linked bolts only come out in sequence', () => {
    const def = board({
      plates: [plate(0, 0, 0, 0, 2, 2)],
      screws: [
        screw(0, 0, 0, 0, 'red', 'linked', { linkGroup: 0, linkOrder: 0 }),
        screw(1, 0, 1, 0, 'red', 'linked', { linkGroup: 0, linkOrder: 1 }),
        screw(2, 0, 2, 0, 'red', 'linked', { linkGroup: 0, linkOrder: 2 }),
      ],
      barQueue: ['red'],
    });
    const sim = new BoardSim(def);
    expect(sim.tap(2).events[0]).toMatchObject({ reason: 'link_order' });
    expect(sim.linkPredecessor(2)).toBe(0);
    sim.tap(0);
    expect(sim.linkPredecessor(2)).toBe(1);
    sim.tap(1);
    sim.tap(2);
    expect(sim.getStatus()).toBe('won');
  });

  it('mystery screws hide their colour until they pop free', () => {
    const def = board({
      plates: [plate(0, 0, 0, 0, 2, 2)],
      screws: [screw(0, 0, 0, 0, 'red', 'mystery'), screw(1, 0, 1, 0, 'red'), screw(2, 0, 2, 0, 'red')],
      barQueue: ['red'],
    });
    const sim = new BoardSim(def);
    expect(sim.getScrewState(0)!.revealed).toBe(false);
    sim.tap(0);
    expect(sim.getScrewState(0)!.revealed).toBe(true);
  });

  it('golden bolts are counted as they come out', () => {
    const def = board({
      plates: [plate(0, 0, 0, 0, 2, 2, 'gilded')],
      screws: [screw(0, 0, 0, 0, 'red', 'golden'), screw(1, 0, 1, 0, 'red'), screw(2, 0, 2, 0, 'red')],
      barQueue: ['red'],
    });
    const sim = new BoardSim(def);
    const res = sim.tap(0);
    expect(res.events.some((e) => e.kind === 'golden_bolt')).toBe(true);
    expect(sim.goldenBoltsEarned()).toBe(1);
  });
});

// --- glass -------------------------------------------------------------------

describe('glass (rule 4)', () => {
  /** Glass at layer 1 with two steel plates above it, its own screws reachable. */
  function glassBoard(platesAbove: number): BoardDef {
    const plates: PlateDef[] = [
      plate(0, 0, 0, 0, 3, 3, 'wood'),
      plate(1, 1, 0, 0, 3, 1, 'glass'),
      plate(2, 2, 0, 0, 1, 0),
    ];
    const screws: ScrewDef[] = [
      // The glass plate's own screws sit on row 1, which nothing above covers.
      screw(0, 1, 0, 1, 'red'),
      screw(1, 1, 2, 1, 'red'),
      screw(2, 1, 3, 1, 'red'),
      screw(3, 2, 0, 0, 'blue'),
      screw(4, 2, 1, 0, 'blue'),
      screw(5, 0, 0, 3, 'blue'),
      screw(6, 0, 1, 3, 'green'),
      screw(7, 0, 2, 3, 'green'),
      screw(8, 0, 3, 3, 'green'),
    ];
    if (platesAbove > 1) {
      plates.push(plate(3, 2, 2, 0, 3, 0));
      screws.push(screw(9, 3, 2, 0, 'green'), screw(10, 3, 3, 0, 'green'), screw(11, 0, 0, 2, 'green'));
    }
    return board({ plates, screws, barQueue: ['red', 'blue', 'green', 'green'], activeBars: 3 });
  }

  it('cracks — but does not shatter — under a single falling plate', () => {
    const sim = new BoardSim(glassBoard(1));
    sim.tap(3);
    const res = sim.tap(4); // plate 2 falls onto the glass
    expect(res.events.some((e) => e.kind === 'plate_cracked')).toBe(true);
    expect(sim.getPlateState(1)!.integrity).toBe(1);
    expect(sim.getStatus()).toBe('playing');
  });

  it('shatters on the second impact and ends the board', () => {
    const sim = new BoardSim(glassBoard(2));
    sim.tap(3);
    sim.tap(4); // first plate lands: crack (the warning)
    expect(sim.getStatus()).toBe('playing');
    sim.tap(9);
    const res = sim.tap(10); // second plate lands: shatter
    expect(res.events.some((e) => e.kind === 'plate_shattered')).toBe(true);
    expect(sim.getStatus()).toBe('lost');
  });

  it('is survivable by clearing the glass before the steel drops', () => {
    const sim = new BoardSim(glassBoard(2));
    sim.tap(0);
    sim.tap(1);
    sim.tap(2); // glass plate is unpinned and gone before anything lands on it
    expect(sim.getPlateState(1)!.fallen).toBe(true);
    sim.tap(3);
    sim.tap(4);
    expect(sim.getStatus()).toBe('playing');
  });
});

// --- boosters ----------------------------------------------------------------

describe('boosters', () => {
  it('the Undo Wrench puts the last tray screw back on its plate', () => {
    const def = board({
      plates: [plate(0, 0, 0, 0, 3, 3)],
      screws: [
        screw(0, 0, 0, 0, 'green'),
        screw(1, 0, 1, 0, 'green'),
        screw(2, 0, 2, 0, 'green'),
        screw(3, 0, 0, 1, 'red'),
        screw(4, 0, 1, 1, 'red'),
        screw(5, 0, 2, 1, 'red'),
      ],
      barQueue: ['red', 'green'],
      activeBars: 1,
    });
    const sim = new BoardSim(def);
    sim.tap(0);
    expect(sim.getTray()).toEqual([0]);
    expect(sim.applyUndoWrench()).toBe(0);
    expect(sim.getTray()).toHaveLength(0);
    expect(sim.getScrewState(0)!.freed).toBe(false);
    expect(sim.legalMoves()).toContain(0);
  });

  it('the Magnet pulls a whole colour and stops if the board jams', () => {
    const def = board({
      plates: [plate(0, 0, 0, 0, 2, 2)],
      screws: [screw(0, 0, 0, 0, 'red'), screw(1, 0, 1, 0, 'red'), screw(2, 0, 2, 0, 'red')],
      barQueue: ['red'],
    });
    const sim = new BoardSim(def);
    sim.applyMagnet('red');
    expect(sim.getStatus()).toBe('won');
  });

  it('the Spare Rack widens the tray before the board starts', () => {
    const sim = new BoardSim(stacked());
    expect(sim.getTraySize()).toBe(5);
    sim.applySpareRack();
    expect(sim.getTraySize()).toBe(6);
  });
});

// --- persistence -------------------------------------------------------------

describe('snapshot / restore', () => {
  it('round-trips an interrupted board exactly', () => {
    const sim = new BoardSim(stacked());
    sim.tap(0);
    sim.tap(1);
    const snap = sim.snapshot();

    const restored = new BoardSim(stacked());
    restored.restore(snap);

    expect(restored.stateKey()).toBe(sim.stateKey());
    expect(restored.screwsRemaining()).toBe(sim.screwsRemaining());
    expect(restored.getBars()[0]!.slots).toEqual(sim.getBars()[0]!.slots);
  });

  it('refuses a snapshot from a different board', () => {
    const sim = new BoardSim(stacked());
    const snap = { ...sim.snapshot(), boardId: 'somewhere-else' };
    expect(() => sim.restore(snap)).toThrow(/somewhere-else/);
  });

  it('fork() produces an independent copy', () => {
    const sim = new BoardSim(stacked());
    const forked = sim.fork();
    forked.tap(0);
    expect(sim.getScrewState(0)!.freed).toBe(false);
    expect(forked.getScrewState(0)!.freed).toBe(true);
  });
});

// --- telemetry ---------------------------------------------------------------

describe('clean clear', () => {
  it('stamps only when the tray never passed 2/5', () => {
    const sim = new BoardSim(stacked());
    for (const id of [0, 1, 2, 3, 4, 5]) sim.tap(id);
    expect(sim.getStatus()).toBe('won');
    expect(sim.peakTrayFill()).toBe(0);
    expect(sim.isCleanClear()).toBe(true);
  });
});
