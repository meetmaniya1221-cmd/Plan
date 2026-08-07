/**
 * End-to-end smoke test: boots the built game in a real browser, plays boards
 * by tapping the canvas, and asserts the loop actually closes.
 *
 *   npm run build && npm run preview &
 *   npm run smoke
 *
 * It taps blind on a grid and lets the renderer's hit test find the screws,
 * which is deliberately dumb — it exercises the same path a thumb does, and it
 * catches the class of bug unit tests cannot see (an invisible overlay eating
 * pointer events, a canvas that never sizes, a card that never closes).
 *
 * Set PLAYWRIGHT_CHROMIUM_PATH if Chromium lives somewhere non-standard.
 */

import { chromium } from 'playwright';

const URL = process.env.SMOKE_URL ?? 'http://localhost:4173/';
const launch = process.env.PLAYWRIGHT_CHROMIUM_PATH
  ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH }
  : {};

const browser = await chromium.launch(launch);
const page = await browser.newPage({ viewport: { width: 400, height: 860 } });

const errors = [];
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
page.on('pageerror', (e) => errors.push(`PAGEERROR: ${e.message}`));

const state = () =>
  page.evaluate(() => ({
    level: Number(document.querySelector('#level-num')?.textContent),
    screws: Number(document.querySelector('#screws-left')?.textContent),
    gears: Number(document.querySelector('#w-gears')?.textContent),
    cardOpen: document.querySelector('#card-layer')?.hidden === false,
    cardTitle: document.querySelector('#card-layer h1')?.textContent ?? null,
  }));

await page.goto(URL, { waitUntil: 'networkidle' });
await page.waitForTimeout(800);

const boot = await state();
assert(boot.level === 1, `expected to boot on board 1, got ${boot.level}`);
assert(boot.screws > 0, 'board 1 has no screws');

const box = await page.locator('#board').boundingBox();

/** Sweep the board until a tap actually frees a screw. */
async function tapAScrew() {
  const before = (await state()).screws;
  for (let gy = 0; gy < 12; gy++) {
    for (let gx = 0; gx < 8; gx++) {
      await page.mouse.click(box.x + (box.width * (gx + 0.5)) / 8, box.y + (box.height * (gy + 0.5)) / 12);
      await page.waitForTimeout(60);
      if ((await state()).screws < before) return true;
    }
  }
  return false;
}

async function clearCards() {
  for (let i = 0; i < 8; i++) {
    if (!(await state()).cardOpen) return;
    const btn = page.locator('#card-layer #ad-close:not([disabled]), #card-layer [data-act]').first();
    if (await btn.count()) await btn.click({ force: true }).catch(() => {});
    await page.waitForTimeout(800);
  }
}

// Play three boards through to the win card.
for (let board = 0; board < 3; board++) {
  await clearCards();
  for (let i = 0; i < 40; i++) {
    if ((await state()).screws === 0 || (await state()).cardOpen) break;
    if (!(await tapAScrew())) break;
    await page.waitForTimeout(180);
  }
  await page.waitForTimeout(2500);
  const s = await state();
  console.log(`board ${board + 1}: level=${s.level} gears=${s.gears} card=${s.cardTitle}`);
  assert(s.cardTitle === 'Bench cleared' || s.level > board + 1, `board ${board + 1} never resolved`);
}

const end = await state();
assert(end.level > 1, 'never advanced past board 1');
assert(end.gears > 0, 'won boards but earned no gears');

// Every meta screen must render something.
for (const tab of ['workshop', 'events', 'shop', 'profile']) {
  await clearCards();
  await page.click(`[data-goto="${tab}"]`);
  await page.waitForTimeout(400);
  const text = await page.locator(`[data-screen="${tab}"]`).innerText();
  assert(text.length > 50, `${tab} rendered ${text.length} chars`);
  console.log(`${tab.padEnd(9)} ok (${text.length} chars)`);
}

assert(errors.length === 0, `console errors: ${errors.join(' | ')}`);
console.log('\nsmoke: ok');
await browser.close();

function assert(cond, message) {
  if (cond) return;
  console.error(`\nSMOKE FAILED: ${message}`);
  process.exitCode = 1;
  throw new Error(message);
}
