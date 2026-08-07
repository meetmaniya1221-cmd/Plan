/**
 * GDD §10 "Meta Game" — Workshop Restoration.
 *
 * Each machine is a chapter album organised into named sets. Parts mount into
 * album slots; the last few slots are keystones that only golden bolts fill.
 * Completing an album restores the machine, and it then lives permanently in
 * the workshop diorama emitting ambient life — §2's argument that "levels
 * evaporate; a restored gramophone that actually plays stays forever".
 */

export type Rarity = 'common' | 'fine' | 'epic';

export interface PartDef {
  readonly id: string;
  readonly name: string;
  readonly set: string;
  readonly rarity: Rarity;
}

export interface MachineDef {
  readonly id: string;
  readonly name: string;
  /** Level range this machine is the "current" album for. */
  readonly levelFrom: number;
  readonly levelTo: number;
  readonly sets: readonly string[];
  readonly parts: readonly PartDef[];
  readonly goldenBolts: number;
  /** §4 "Reward Pacing Rules" — the stated-in-album target, so anticipation is legible. */
  readonly modalCompletionDays: number;
  /** The ambient voice this machine adds to the workshop once restored (§13). */
  readonly ambientVoice: string;
  readonly restoredCaption: string;
}

/**
 * Part names are generated from the set list so the album reads like a real
 * parts diagram. The first part of every machine is pre-mounted — §2 Endowed
 * Progress: "Frame: found in the attic — 1/12 parts", never 0%.
 */
function buildParts(machineId: string, sets: readonly string[], names: readonly string[]): PartDef[] {
  return names.map((name, i) => {
    // Epics cluster at the end of the album — the late chase (§10).
    const t = i / Math.max(1, names.length - 1);
    const rarity: Rarity = t > 0.82 ? 'epic' : t > 0.5 ? 'fine' : 'common';
    return {
      id: `${machineId}.${i}`,
      name,
      set: sets[Math.floor((i / names.length) * sets.length)] ?? sets[0]!,
      rarity,
    };
  });
}

export const MACHINES: readonly MachineDef[] = [
  {
    id: 'gramophone',
    name: 'Gramophone',
    levelFrom: 9,
    levelTo: 40,
    sets: ['Horn', 'Motor', 'Cabinet'],
    goldenBolts: 6,
    modalCompletionDays: 2,
    ambientVoice: 'a period tune, played soft',
    restoredCaption: 'It still knows the song.',
    parts: buildParts('gramophone', ['Horn', 'Motor', 'Cabinet'], [
      'Crank', 'Horn Bell', 'Horn Elbow', 'Sound Box',
      'Governor', 'Mainspring', 'Turntable', 'Speed Dial',
      'Cabinet Door', 'Brass Hinge', 'Needle Tin', 'Maker’s Plate',
    ]),
  },
  {
    id: 'sewing',
    name: 'Sewing Machine',
    levelFrom: 41,
    levelTo: 90,
    sets: ['Head', 'Treadle', 'Case'],
    goldenBolts: 10,
    modalCompletionDays: 5,
    ambientVoice: 'a needle keeping time',
    restoredCaption: 'Threaded, oiled, and impatient.',
    parts: buildParts('sewing', ['Head', 'Treadle', 'Case'], [
      'Balance Wheel', 'Needle Bar', 'Presser Foot', 'Tension Disc', 'Bobbin Winder',
      'Face Plate', 'Treadle Pedal', 'Pitman Rod', 'Drive Belt', 'Iron Stand',
      'Wood Case', 'Brass Latch', 'Decal Set', 'Spool Pin', 'Slide Plate', 'Gold Filigree',
    ]),
  },
  {
    id: 'motorbike',
    name: 'Motorbike',
    levelFrom: 91,
    levelTo: 160,
    sets: ['Engine', 'Frame', 'Chrome'],
    goldenBolts: 14,
    modalCompletionDays: 9,
    ambientVoice: 'a low idle under the tarp',
    restoredCaption: 'It coughs once, then purrs.',
    parts: buildParts('motorbike', ['Engine', 'Frame', 'Chrome'], [
      'Piston', 'Cylinder Head', 'Carburettor', 'Magneto', 'Clutch Basket', 'Gearbox',
      'Frame Loop', 'Swing Arm', 'Front Fork', 'Rear Shock', 'Fuel Tank', 'Saddle',
      'Handlebar', 'Headlamp', 'Exhaust', 'Spoked Wheel', 'Mirror Pair', 'Kick Start',
      'Chrome Fender', 'Tank Badge',
    ]),
  },
  {
    id: 'clocktower',
    name: 'Clock Tower',
    levelFrom: 161,
    levelTo: 250,
    sets: ['Movement', 'Face', 'Bells'],
    goldenBolts: 18,
    modalCompletionDays: 16,
    ambientVoice: 'the hour, chimed',
    restoredCaption: 'The town has its time back.',
    parts: buildParts('clocktower', ['Movement', 'Face', 'Bells'], [
      'Escapement', 'Pendulum', 'Going Train', 'Striking Train', 'Fusee', 'Click Spring',
      'Winding Barrel', 'Maintaining Power', 'Dial Plate', 'Hour Hand', 'Minute Hand',
      'Numeral Ring', 'Glazing Bar', 'Weather Vane', 'Louvre Panel', 'Bell Frame',
      'Great Bell', 'Quarter Bell', 'Hammer', 'Chime Rod', 'Counterweight', 'Rope Drum',
      'Lantern Pinion', 'Gilt Finial',
    ]),
  },
  {
    id: 'biplane',
    name: 'Biplane',
    levelFrom: 251,
    levelTo: 360,
    sets: ['Engine', 'Wings', 'Cockpit', 'Livery'],
    goldenBolts: 24,
    modalCompletionDays: 24,
    ambientVoice: 'propwash and a distant engine',
    restoredCaption: 'She wants the sky back.',
    parts: buildParts('biplane', ['Engine', 'Wings', 'Cockpit', 'Livery'], [
      'Rotary Engine', 'Propeller', 'Spinner', 'Cowling', 'Magneto Ring', 'Oil Pump',
      'Upper Wing', 'Lower Wing', 'Interplane Strut', 'Flying Wire', 'Aileron', 'Wing Rib',
      'Rudder', 'Elevator', 'Tail Skid', 'Fuselage Frame', 'Instrument Panel', 'Compass',
      'Altimeter', 'Control Stick', 'Leather Seat', 'Windscreen', 'Roundel Decal',
      'Nose Art', 'Fabric Doping', 'Rigging Turnbuckle', 'Fuel Gauge', 'Brass Plaque',
    ]),
  },
];

export const MACHINE_BY_ID = new Map(MACHINES.map((m) => [m.id, m]));

/** Which album a level's part crates are weighted toward (§10: 70% current machine). */
export function currentMachineForLevel(levelIdx: number): MachineDef {
  for (const m of MACHINES) {
    if (levelIdx >= m.levelFrom && levelIdx <= m.levelTo) return m;
  }
  return levelIdx < MACHINES[0]!.levelFrom ? MACHINES[0]! : MACHINES[MACHINES.length - 1]!;
}

/** §10: "From level 60 two machines can be open at once and the player chooses." */
export const SECOND_MACHINE_CHOICE_LEVEL = 60;

/** Duplicate conversion, declining (§5 Anti-Inflation): 1st dupe 40 gears, 4th+ 15. */
export const DUPE_GEAR_VALUE = [40, 30, 22, 15] as const;

export function dupeValue(dupeIndex: number): number {
  return DUPE_GEAR_VALUE[Math.min(dupeIndex, DUPE_GEAR_VALUE.length - 1)]!;
}
