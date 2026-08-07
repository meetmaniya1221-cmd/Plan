/**
 * QA harness — the hostile pass.
 *
 *   npm run build && npm run preview &
 *   npm run qa
 *
 * Unit tests prove the simulation is right. They cannot see the class of bug
 * that only exists once the sim is wired to a screen: an animation cancelled
 * by a re-render, a timer from a dead board firing into a live one, a second
 * finger firing a second unscrew, a frame budget blown by a per-frame scan.
 *
 * So this drives the real build in a real browser and tries to break it:
 * plays boards by tapping exact screw coordinates from the debug bridge,
 * hammers input, interrupts animations mid-flight, abandons boards, and
 * samples the render loop's own frame timings the whole way through.
 *
 * Set PLAYWRIGHT_CHROMIUM_PATH if Chromium lives somewhere non-standard.
 */

import { chromium } from 'playwright';

const URL = process.env.QA_URL ?? 'http://localhost:4173/';
const launch = process.env.PLAYWRIGHT_CHROMIUM_PATH
  ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH }
  : {};

/** §15 performance targets: 60 fps on 2019+ devices, 30 fps floor on min spec. */
const FRAME_BUDGET_P95_MS = 8;
const FRAME_BUDGET_MAX_MS = 24;

const failures = [];
const notes = [];
function check(name, cond, detail = '') {
  if (cond) notes.push(`  ok   ${name}`);
  else failures.push(`  FAIL ${name}${detail ? ` — ${detail}` : ''}`);
}

const browser = await chromium.launch(launch);
let page = await browser.newPage({ viewport: { width: 400, height: 860 }, deviceScaleFactor: 2 });

const consoleErrors = [];
page.on('console', (m) => m.type() === 'error' && consoleErrors.push(m.text()));
page.on('pageerror', (e) => consoleErrors.push(`PAGEERROR: ${e.message}`));

const dbg = (expr) => page.evaluate(expr);
const state = () =>
  page.evaluate(() => {
    const u = window.__unscrewed;
    return {
      level: u.level,
      status: u.status,
      screws: u.screwsRemaining,
      legal: u.legalMoves,
      tray: u.tray,
      traySize: u.traySize,
      bars: u.bars,
      timers: u.pendingTimers,
      epoch: u.boardEpoch,
      particles: u.particles,
      animating: u.animating,
      cardOpen: document.querySelector('#card-layer')?.hidden === false,
      cardTitle: document.querySelector('#card-layer h1')?.textContent ?? null,
    };
  });

await page.goto(URL, { waitUntil: 'networkidle' });
await page.waitForTimeout(900);

// ---------------------------------------------------------------------------
// 1. Boot
// ---------------------------------------------------------------------------

const boot = await state();
check('boots onto board 1', boot.level === 1, `level=${boot.level}`);
check('board 1 has screws', boot.screws > 0);
check('board 1 has legal moves', boot.legal.length > 0);
check('no timers pending at rest', boot.timers === 0, `timers=${boot.timers}`);

/** Tap the exact centre of a screw, via the debug bridge. */
async function tapScrew(id) {
  const p = await page.evaluate((sid) => window.__unscrewed.screwPoint(sid), id);
  const box = await page.locator('#board').boundingBox();
  await page.mouse.click(box.x + p.x, box.y + p.y);
}

async function clearCards(max = 8) {
  for (let i = 0; i < max; i++) {
    if (!(await state()).cardOpen) return;
    const btn = page.locator('#card-layer #ad-close:not([disabled]), #card-layer [data-act]').first();
    if (await btn.count()) await btn.click({ force: true }).catch(() => {});
    await page.waitForTimeout(700);
  }
}

/** Play a board out by always taking the first legal move. */
async function playBoard(maxTaps = 60) {
  for (let i = 0; i < maxTaps; i++) {
    const s = await state();
    if (s.cardOpen || s.status !== 'playing' || s.legal.length === 0) return s;
    await tapScrew(s.legal[0]);
    await page.waitForTimeout(150);
  }
  return state();
}

// ---------------------------------------------------------------------------
// 2. The FTUE hint actually appears
// ---------------------------------------------------------------------------

// Board 1 pulses one screw with no text after 2.5s of inaction. This was
// silently dead for the whole first build: the render loop reset the pulse to
// null on every frame.
await page.waitForTimeout(3200);
const pulsing = await dbg(() => {
  // The pulse is drawn to canvas, so sample the ring around the hinted screw
  // and check something is being drawn that was not there before.
  const u = window.__unscrewed;
  const id = u.legalMoves[0];
  const p = u.screwPoint(id);
  const c = document.querySelector('#board');
  const ctx = c.getContext('2d');
  const dpr = c.width / c.getBoundingClientRect().width;
  const r = 40 * dpr;
  const a = ctx.getImageData((p.x * dpr) | 0, ((p.y * dpr) - r) | 0, 1, 1).data;
  const b = ctx.getImageData((p.x * dpr) | 0, ((p.y * dpr) - r * 0.6) | 0, 1, 1).data;
  return { above: [...a], ring: [...b] };
});
check(
  'FTUE hint pulse renders on board 1',
  pulsing.ring.some((v, i) => v !== pulsing.above[i]),
  `sampled identical pixels ${JSON.stringify(pulsing)}`,
);

// ---------------------------------------------------------------------------
// 3. Animations survive the HUD re-render
// ---------------------------------------------------------------------------

// Watch a bar pack away. If the HUD rebuilds innerHTML the element is replaced
// and the CSS animation is destroyed, so `.is-packing` never appears at all.
await page.evaluate(() => {
  window.__qaSeen = { packing: 0, opening: 0, landing: 0 };
  const bars = document.querySelector('#bars');
  new MutationObserver(() => {
    if (bars.querySelector('.bar.is-packing')) window.__qaSeen.packing++;
    if (bars.querySelector('.bar.is-opening')) window.__qaSeen.opening++;
    if (document.querySelector('.slot.is-filled')) window.__qaSeen.landing++;
  }).observe(bars, { subtree: true, attributes: true, childList: true });
});

const afterBoard1 = await playBoard();
check('board 1 resolves', afterBoard1.cardOpen || afterBoard1.status !== 'playing', `status=${afterBoard1.status}`);
await page.waitForTimeout(2600);

const seen = await dbg(() => window.__qaSeen);
check('bar pack-away animation plays', seen.packing > 0, `.is-packing never observed`);
check('bar slide-in animation plays', seen.opening > 0, `.is-opening never observed`);

// ---------------------------------------------------------------------------
// 4. Rapid input and interrupted animation
// ---------------------------------------------------------------------------

await clearCards();
await page.waitForTimeout(500);

// Hammer the same screw. The sim must free it exactly once and never wedge.
{
  const s = await state();
  if (s.legal.length > 0) {
    const before = s.screws;
    const id = s.legal[0];
    const p = await page.evaluate((sid) => window.__unscrewed.screwPoint(sid), id);
    const box = await page.locator('#board').boundingBox();
    for (let i = 0; i < 12; i++) await page.mouse.click(box.x + p.x, box.y + p.y, { delay: 5 });
    await page.waitForTimeout(600);
    const after = await state();
    check(
      'spamming one screw frees at most that screw',
      before - after.screws <= 1 || after.cardOpen,
      `${before} → ${after.screws}`,
    );
    check('board still playable after spam', after.status === 'playing' || after.cardOpen, `status=${after.status}`);
  }
}

// Tap as fast as the loop allows, mid-animation, across the whole board.
{
  const s = await state();
  const box = await page.locator('#board').boundingBox();
  for (const id of s.legal.slice(0, 8)) {
    const p = await page.evaluate((sid) => window.__unscrewed.screwPoint(sid), id);
    await page.mouse.click(box.x + p.x, box.y + p.y, { delay: 1 });
  }
  await page.waitForTimeout(900);
  const after = await state();
  check('rapid multi-screw tapping leaves a consistent board', after.status !== undefined && after.tray.length <= after.traySize, `tray ${after.tray.length}/${after.traySize}`);
}

// ---------------------------------------------------------------------------
// 5. Board abandonment mid-cascade — stale timers must not leak across boards
// ---------------------------------------------------------------------------

await clearCards();
const epochBefore = (await state()).epoch;
await page.evaluate(() => localStorage.setItem('unscrewed.qa', '1'));

// Kick a cascade, then immediately navigate away and back.
{
  const s = await state();
  if (s.legal.length) await tapScrew(s.legal[0]);
  await page.waitForTimeout(80); // mid-flight
  await page.click('[data-goto="workshop"]');
  await page.waitForTimeout(400);
  await page.click('[data-goto="bench"]');
  await page.waitForTimeout(1200);
  const after = await state();
  check('screen switch mid-animation leaves the board consistent', after.status === 'playing' || after.cardOpen, `status=${after.status}`);
  check('tray never exceeds its size', after.tray.length <= after.traySize, `${after.tray.length}/${after.traySize}`);
}

// Finish a board, advance, and confirm no timers survive the transition.
await playBoard();
await page.waitForTimeout(2600);
await clearCards();
await page.waitForTimeout(1500);
{
  const after = await state();
  check('board advanced', after.epoch > epochBefore, `epoch ${epochBefore} → ${after.epoch}`);
  check('no timers leak across a board change', after.timers < 10, `timers=${after.timers}`);
}

// ---------------------------------------------------------------------------
// 6. Reload mid-board resumes exactly
// ---------------------------------------------------------------------------

await clearCards();
{
  const s = await state();
  if (s.legal.length) {
    await tapScrew(s.legal[0]);
    await page.waitForTimeout(900);
  }
  const before = await state();
  await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);
  const after = await state();
  check(
    'reload resumes the same board',
    after.level === before.level,
    `level ${before.level} → ${after.level}`,
  );
}

// ---------------------------------------------------------------------------
// 7. Frame budget under load
// ---------------------------------------------------------------------------

// A fresh page seeded *before* load. Injecting the save and reloading does
// not work: the game persists on pagehide (correctly), so its in-memory save
// overwrites whatever the harness just wrote on the way out.
await page.close();
page = await browser.newPage({ viewport: { width: 400, height: 860 }, deviceScaleFactor: 2 });
page.on('console', (m) => m.type() === 'error' && consoleErrors.push(m.text()));
page.on('pageerror', (e) => consoleErrors.push(`PAGEERROR: ${e.message}`));
await page.addInitScript(() => {
  localStorage.setItem(
    'unscrewed.save.v3',
    JSON.stringify({
      version: 3,
      playerId: 'qa',
      installedAt: 0,
      levelIdx: 320,
      boardState: null,
      boardStateLevelIdx: null,
      boosters: { oilCan: 2, undoWrench: 2, magnet: 1, spareRack: 1 },
    }),
  );
});
await page.goto(URL, { waitUntil: 'networkidle' });
await page.waitForTimeout(2500);
await clearCards();

const big = await state();
check('late board loads', big.screws > 20, `screws=${big.screws}`);

await page.evaluate(() => window.__unscrewed.resetFrames());
await playBoard(30);
await page.waitForTimeout(1500);

const perf = await dbg(() => window.__unscrewed.frameStats());
const peakParticles = await dbg(() => window.__unscrewed.particles);
notes.push(`  ..   frame ms  p50=${perf.p50.toFixed(2)}  p95=${perf.p95.toFixed(2)}  max=${perf.max.toFixed(2)}  (n=${perf.n})`);
check(`render p95 under ${FRAME_BUDGET_P95_MS}ms`, perf.p95 < FRAME_BUDGET_P95_MS, `p95=${perf.p95.toFixed(2)}ms`);
check(`no frame spike over ${FRAME_BUDGET_MAX_MS}ms`, perf.max < FRAME_BUDGET_MAX_MS, `max=${perf.max.toFixed(2)}ms`);
check('particle budget ≤120', peakParticles <= 120, `particles=${peakParticles}`);

// ---------------------------------------------------------------------------
// 8. The fail path — jam the tray on purpose
// ---------------------------------------------------------------------------

// Nothing above ever loses a board, so save-me, the solver's "is the rescue
// real" check, and the fail card are all untested by the happy path.
{
  await page.close();
  page = await browser.newPage({ viewport: { width: 400, height: 860 }, deviceScaleFactor: 2 });
  page.on('console', (m) => m.type() === 'error' && consoleErrors.push(m.text()));
  page.on('pageerror', (e) => consoleErrors.push(`PAGEERROR: ${e.message}`));
  await page.addInitScript(() => {
    localStorage.setItem(
      'unscrewed.save.v3',
      // A hard-band board. An easy or breather board is *designed* not to jam,
      // so pointing this at one tests nothing.
      JSON.stringify({ version: 3, playerId: 'qa-fail', installedAt: 0, levelIdx: 146, boardState: null, boardStateLevelIdx: null }),
    );
  });
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2500);
  await clearCards();

  // Always take a move that goes to the tray. This is the worst legal policy
  // there is, so it jams within a handful of taps.
  let jammed = false;
  for (let i = 0; i < 40 && !jammed; i++) {
    const worst = await page.evaluate(() => {
      const u = window.__unscrewed;
      for (const id of u.legalMoves) {
        const r = u.routePreview(id);
        if (r === null || r.to === 'tray') return id;
      }
      return u.legalMoves[0] ?? null;
    });
    // An overflow empties legalMoves (nothing is legal once the board is not
    // 'playing'), so the absence of a move is itself the jam signal — the card
    // only appears once the screw has finished leaving the board.
    if (worst === null || worst === undefined) break;
    await tapScrew(worst);
    await page.waitForTimeout(240);
    const s = await state();
    if (s.status === 'overflow_pending' || s.status === 'lost') jammed = true;
    if (s.cardOpen && /jam/i.test(s.cardTitle ?? '')) jammed = true;
  }

  // The save-me offer lands after the unscrew arc finishes; wait for it.
  for (let i = 0; i < 12 && !(await state()).cardOpen; i++) await page.waitForTimeout(200);

  check('a deliberately bad line jams the tray', jammed, 'never reached an overflow');
  if (jammed) {
    const title = (await state()).cardTitle;
    check('the jam offers a way out', /jam/i.test(title ?? ''), `card said "${title}"`);
    const decline = page.locator('#card-layer [data-act="decline"]');
    if (await decline.count()) {
      await decline.click({ force: true });
      await page.waitForTimeout(1600);
      const lost = await state();
      check('declining the rescue ends the board cleanly', /jammed/i.test(lost.cardTitle ?? ''), `card said "${lost.cardTitle}"`);
      const retry = page.locator('#card-layer [data-act="retry"]');
      check('a failed board offers a retry', (await retry.count()) > 0);
      if (await retry.count()) {
        await retry.click({ force: true });
        await page.waitForTimeout(1500);
        const again = await state();
        check('retry restarts the same board', again.status === 'playing' && again.level === 146, `level=${again.level} status=${again.status}`);
      }
    }
  }
}

// ---------------------------------------------------------------------------
// 9. Accessibility modes still finish a board
// ---------------------------------------------------------------------------

{
  await page.close();
  page = await browser.newPage({ viewport: { width: 400, height: 860 }, deviceScaleFactor: 2 });
  page.on('console', (m) => m.type() === 'error' && consoleErrors.push(m.text()));
  page.on('pageerror', (e) => consoleErrors.push(`PAGEERROR: ${e.message}`));
  await page.addInitScript(() => {
    localStorage.setItem(
      'unscrewed.save.v3',
      JSON.stringify({
        version: 3,
        playerId: 'qa-a11y',
        installedAt: 0,
        levelIdx: 1,
        boardState: null,
        boardStateLevelIdx: null,
        settings: {
          music: false,
          sfx: false,
          haptics: 0,
          reducedMotion: true,
          patternBoost: true,
          leftHanded: true,
          fontScale: 200,
          quietHours: true,
          pushOptIn: false,
        },
      }),
    );
  });
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);

  const a11y = await playBoard();
  await page.waitForTimeout(2500);
  const done = await state();
  check('reduced motion + pattern boost + 200% text still clears a board', done.cardOpen || done.level > 1, `status=${done.status}`);

  const flipped = await page.evaluate(() => document.querySelector('#rail').classList.contains('is-flipped'));
  check('left-handed rail flips', flipped);

  const noOverflow = await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1);
  check('200% text does not overflow the layout', noOverflow);
}

// ---------------------------------------------------------------------------
// 10. Layout across screen sizes
// ---------------------------------------------------------------------------

for (const [w, h, label] of [
  [320, 568, 'iPhone SE'],
  [390, 844, 'iPhone 14'],
  [412, 915, 'Pixel 7'],
  [768, 1024, 'iPad portrait'],
]) {
  await page.setViewportSize({ width: w, height: h });
  await page.waitForTimeout(500);
  const fits = await page.evaluate(() => {
    const doc = document.documentElement;
    const canvas = document.querySelector('#board').getBoundingClientRect();
    const rail = document.querySelector('#rail').getBoundingClientRect();
    return {
      hScroll: doc.scrollWidth > doc.clientWidth + 1,
      canvasVisible: canvas.width > 40 && canvas.height > 40,
      railOnScreen: rail.bottom <= window.innerHeight + 1 && rail.height > 30,
      boardShare: (canvas.height * canvas.width) / (window.innerWidth * window.innerHeight),
    };
  });
  check(`${label}: no horizontal scroll`, !fits.hScroll);
  check(`${label}: board visible`, fits.canvasVisible);
  check(`${label}: rail on screen`, fits.railOnScreen);

  const labelsVisible = await page.evaluate(() => {
    const btn = document.querySelector('#rail button span');
    if (!btn) return false;
    const r = btn.getBoundingClientRect();
    return r.height > 4 && r.bottom <= window.innerHeight + 1;
  });
  check(`${label}: rail labels not clipped`, labelsVisible);
}
await page.setViewportSize({ width: 390, height: 844 });

// ---------------------------------------------------------------------------
// 11. Console hygiene
// ---------------------------------------------------------------------------

check('no console errors', consoleErrors.length === 0, consoleErrors.slice(0, 3).join(' | '));

// ---------------------------------------------------------------------------

console.log(notes.join('\n'));
if (failures.length) {
  console.log('\n' + failures.join('\n'));
  console.log(`\nQA: ${failures.length} failure(s)`);
  process.exitCode = 1;
} else {
  console.log('\nQA: all checks passed');
}
await browser.close();
