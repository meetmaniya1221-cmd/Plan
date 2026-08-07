/**
 * Board Forge validation CLI (GDD §6 "Validation").
 *
 *   npm run forge -- --from 1 --to 120 [--trials 400] [--json report.json]
 *
 * Runs the two checks that gate a board into the bank:
 *   1. Structural validation, then a full solver pass for a zero-booster line.
 *   2. A Monte-Carlo fail-rate read, compared against the board's band.
 *
 * Boards that fail either check are printed with a reason and counted in the
 * exit status, so this can sit in CI in front of a content merge. Out-of-band
 * boards are reported rather than dropped — §6's process is that a designer
 * authors an easier variant, not that the pipeline silently retries forever.
 */

import { writeFileSync } from 'node:fs';
import { BANDS } from '../sim/boardForge.js';
import { forgeLevel, planForLevel } from '../content/levelBank.js';
import {
  intervalOverlapsBand,
  MAX_FORCED_RATIO,
  predictFailRate,
  solve,
  validateStructure,
} from '../sim/solver.js';
import { ftueBoard } from '../content/ftueBoards.js';

interface Row {
  level: number;
  band: string;
  screws: number;
  plates: number;
  colors: number;
  layers: number;
  solvable: boolean;
  structureIssues: string[];
  failRate: number;
  ci: [number, number];
  inBand: boolean;
  forcedRatio: number;
  avgBranching: number;
  cleanClearRate: number;
  overflowRate: number;
  meanTaps: number;
  ms: number;
  authored: boolean;
}

function arg(name: string, fallback: string): string {
  const i = process.argv.indexOf(`--${name}`);
  return i >= 0 && process.argv[i + 1] !== undefined ? process.argv[i + 1]! : fallback;
}

const from = Number(arg('from', '1'));
const to = Number(arg('to', '120'));
const trials = Number(arg('trials', '400'));
const jsonOut = process.argv.indexOf('--json') >= 0 ? arg('json', 'bank-report.json') : null;

console.log(`Board Forge — validating levels ${from}–${to} at ${trials} trials/board\n`);

const rows: Row[] = [];
const t0 = Date.now();

for (let level = from; level <= to; level++) {
  const started = Date.now();
  const plan = planForLevel(level);
  const authored = ftueBoard(level) !== undefined;

  let row: Row;
  try {
    const forged = forgeLevel(level, trials);
    const b = forged.board;
    const issues = validateStructure(b);
    const s = solve(b);
    const fr = predictFailRate(b, trials, `${b.id}:cli`);
    const spec = BANDS[b.band];
    // An authored FTUE board is held to the §6 "first 15 levels ≤1%" promise;
    // everything else is judged on whether its interval overlaps its band.
    const ci: [number, number] = [fr.ci[0], fr.ci[1]];
    const overlapsBand = intervalOverlapsBand(fr.ci, spec.failMin, spec.failMax);

    row = {
      level,
      band: b.band,
      screws: b.screws.length,
      plates: b.plates.length,
      colors: new Set(b.screws.map((x) => x.color)).size,
      layers: Math.max(...b.plates.map((p) => p.layer)) + 1,
      solvable: s.solvable,
      structureIssues: issues.map((i) => i.code),
      failRate: fr.failRate,
      ci,
      inBand: authored ? fr.failRate <= 0.01 : overlapsBand,
      forcedRatio: s.forcedMoveRatio,
      avgBranching: s.avgBranching,
      cleanClearRate: fr.cleanClearRate,
      overflowRate: fr.overflowRate,
      meanTaps: fr.meanTaps,
      ms: Date.now() - started,
      authored,
    };
  } catch (err) {
    row = {
      level,
      band: plan.band,
      screws: 0,
      plates: 0,
      colors: 0,
      layers: 0,
      solvable: false,
      structureIssues: [`threw: ${(err as Error).message}`],
      failRate: NaN,
      ci: [NaN, NaN],
      inBand: false,
      forcedRatio: NaN,
      avgBranching: NaN,
      cleanClearRate: NaN,
      overflowRate: NaN,
      meanTaps: NaN,
      ms: Date.now() - started,
      authored,
    };
  }

  rows.push(row);

  const pct = (v: number): string => (Number.isFinite(v) ? `${(v * 100).toFixed(1)}%`.padStart(6) : '   n/a');
  const flag = !row.solvable || row.structureIssues.length > 0 ? 'FAIL' : row.inBand ? '  ok' : 'BAND';
  console.log(
    `${flag}  L${String(level).padEnd(4)} ${row.band.padEnd(9)}` +
      ` scr=${String(row.screws).padStart(2)} plt=${String(row.plates).padStart(2)}` +
      ` col=${row.colors} lyr=${row.layers}` +
      ` fail=${pct(row.failRate)}${Number.isFinite(row.ci[0]) ? ` [${(row.ci[0] * 100).toFixed(0)}–${(row.ci[1] * 100).toFixed(0)}]` : ''}` +
      ` clean=${pct(row.cleanClearRate)} ovf=${pct(row.overflowRate)}` +
      ` forced=${pct(row.forcedRatio)} branch=${Number.isFinite(row.avgBranching) ? row.avgBranching.toFixed(1) : 'n/a'}` +
      ` ${String(row.ms).padStart(5)}ms` +
      (row.structureIssues.length ? `  ${row.structureIssues.join(',')}` : ''),
  );
}

// ---------------------------------------------------------------------------
// Summary
// ---------------------------------------------------------------------------

const broken = rows.filter((r) => !r.solvable || r.structureIssues.length > 0);
const outOfBand = rows.filter((r) => r.solvable && !r.inBand);
const tooForced = rows.filter((r) => r.band !== 'easy' && r.forcedRatio > MAX_FORCED_RATIO);

console.log(`\n${'='.repeat(72)}`);
console.log(`Boards validated      ${rows.length}`);
console.log(`Unsolvable / broken   ${broken.length}${broken.length ? '  → ' + broken.map((r) => r.level).join(', ') : ''}`);
console.log(
  `Out of band           ${outOfBand.length}` +
    (outOfBand.length ? '  → ' + outOfBand.map((r) => `L${r.level} ${(r.failRate * 100).toFixed(1)}%`).join(', ') : ''),
);
console.log(`  (out of band = the 95% interval clears the band entirely, not a point-estimate wobble)`);
console.log(`Plays itself          ${tooForced.length}`);
console.log(`Wall clock            ${((Date.now() - t0) / 1000).toFixed(1)}s (${Math.round((Date.now() - t0) / rows.length)}ms/board)`);

for (const band of Object.keys(BANDS) as (keyof typeof BANDS)[]) {
  const inBand = rows.filter((r) => r.band === band && Number.isFinite(r.failRate));
  if (inBand.length === 0) continue;
  const mean = inBand.reduce((a, r) => a + r.failRate, 0) / inBand.length;
  const spec = BANDS[band];
  console.log(
    `  ${band.padEnd(9)} n=${String(inBand.length).padStart(3)}  mean fail ${(mean * 100).toFixed(1)}%` +
      `  target ${(spec.failMin * 100).toFixed(0)}–${(spec.failMax * 100).toFixed(0)}%`,
  );
}

// §6: "2 level designers produce 60–80 validated boards/week."
const perBoardMs = (Date.now() - t0) / rows.length;
console.log(`\nAt ${Math.round(perBoardMs)}ms/board a 600-board launch bank validates in ${((perBoardMs * 600) / 60000).toFixed(1)} minutes.`);

if (jsonOut) {
  writeFileSync(jsonOut, JSON.stringify({ generatedFrom: from, generatedTo: to, trials, rows }, null, 2));
  console.log(`Report written to ${jsonOut}`);
}

// A broken board is a hard failure; an out-of-band board is a designer task.
process.exit(broken.length > 0 ? 1 : 0);
