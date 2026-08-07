/**
 * The app shell: board lifecycle, HUD, cards, and the wiring between the
 * simulation and everything that makes it feel like something.
 *
 * Ordering matters here and follows GDD §12's feedback hierarchy — every tap
 * answers inside 100 ms. The sim resolves synchronously on tap, the HUD
 * re-renders immediately, and only the *presentation* of the consequences is
 * staggered on a timeline so a cascade reads as a cascade instead of a flash.
 */

import { BoardSim } from '../sim/boardSim.js';
import { solveFrom } from '../sim/solver.js';
import { Rng } from '../sim/rng.js';
import { BAR_SLOTS, HEAD_SHAPE, type ScrewColor, type SimEvent } from '../sim/types.js';
import { getBoard } from '../content/levelBank.js';
import { planForLevel } from '../content/levelBank.js';
import { FTUE_HINTS } from '../content/ftueBoards.js';
import { SCREW_HEX } from '../content/palette.js';
import { currentMachineForLevel, MACHINE_BY_ID } from '../content/machines.js';
import {
  BOOSTERS,
  DAILY,
  quoteBooster,
  SAVE_ME_BRASS,
  WIN_GEARS,
  type BoosterId,
} from '../game/economy.js';
import {
  canOfferRv,
  onBoardStart,
  onNewDay,
  recordInterstitial,
  recordRv,
  shouldShowInterstitial,
  type RvPlacement,
} from '../game/adOrchestrator.js';
import { albumProgress, CRATE_EVERY_N_WINS, openCrate, publishedOdds, shouldBoardBeGilded } from '../game/crates.js';
import { isUnlocked, unlocksAt } from '../game/progression.js';
import { analytics } from '../game/analytics.js';
import { loadSave, localDay, persist, tickStreak, type PlayerSave } from '../game/save.js';
import { Renderer, UNSCREW_LEAVES_BOARD_MS, UNSCREW_TOTAL_MS } from './renderer.js';
import { audio } from './audio.js';
import { haptics } from './haptics.js';
import { esc, type Actions, type ScreenId } from './appTypes.js';
import { renderWorkshop } from './screens/workshop.js';
import { inNightShiftTail, renderEvents } from './screens/events.js';
import { renderShop } from './screens/shop.js';
import { renderProfile } from './screens/profile.js';

// ---------------------------------------------------------------------------
// DOM
// ---------------------------------------------------------------------------

const $ = <T extends HTMLElement>(sel: string): T => document.querySelector<T>(sel)!;

const canvas = $<HTMLCanvasElement>('#board');
const barsEl = $('#bars');
const trayEl = $('#tray');
const queueEl = $('#queue');
const hintEl = $('#hint-label');
const boosterRail = $('#booster-rail');
const cardLayer = $('#card-layer');
const railEl = $('#rail');

// ---------------------------------------------------------------------------
// State
// ---------------------------------------------------------------------------

let save: PlayerSave = loadSave();
let sim: BoardSim;
let renderer: Renderer;
let boardStartedAt = 0;
let attemptN = 1;
let screen: ScreenId = 'bench';
let hintTimer: number | null = null;
let guidanceUntil = 0;
let armedBooster: BoosterId | null = null;
let boardBoostersUsed: string[] = [];
let savesUsedThisBoard = 0;
let inputLocked = false;

/**
 * Every deferred audio-visual beat is owned by the board that scheduled it.
 * Without this, a cascade started on board 12 keeps firing after the player
 * has already advanced — playing a clatter for a plate that no longer exists,
 * or worse, re-rendering the HUD of a dead board over the live one. Starting a
 * board bumps the epoch and every stale callback silently drops.
 */
let boardEpoch = 0;
const pendingTimers = new Set<number>();

function schedule(fn: () => void, ms: number): void {
  const epoch = boardEpoch;
  const id = window.setTimeout(() => {
    pendingTimers.delete(id);
    if (epoch !== boardEpoch) return;
    fn();
  }, ms);
  pendingTimers.add(id);
}

function cancelScheduled(): void {
  for (const id of pendingTimers) clearTimeout(id);
  pendingTimers.clear();
  boardEpoch++;
}

const rng = new Rng(`${save.playerId}:${save.installedAt}`);

/** id → screw / plate for the current board. Rebuilt in startBoard. */
let screwById = new Map<number, (typeof sim)['def']['screws'][number]>();
let plateById = new Map<number, (typeof sim)['def']['plates'][number]>();

// ---------------------------------------------------------------------------
// Save helpers
// ---------------------------------------------------------------------------

function persistNow(): void {
  persist(save);
}

/** Daily rollover: reset the capped bonuses so unlimited play can't inflate them (§5). */
function rolloverIfNewDay(): void {
  const today = localDay();
  if (save.stats.lastPlayDay === today) return;
  save.stats.lastPlayDay = today;
  save.stats.winsToday = 0;
  save.stats.keysEarnedToday = 0;
  save.stats.stampsFromWinsToday = 0;
  onNewDay(save.ads);
}

function applySettings(): void {
  document.documentElement.style.setProperty('--font-scale', String(save.settings.fontScale / 100));
  railEl.classList.toggle('is-flipped', save.settings.leftHanded);
  haptics.setLevel(save.settings.haptics);
  audio.setMusicEnabled(save.settings.music);
  audio.setSfxEnabled(save.settings.sfx);
  renderer?.setAccessibility({
    reducedMotion: save.settings.reducedMotion,
    patternBoost: save.settings.patternBoost,
  });
}

// ---------------------------------------------------------------------------
// HUD
// ---------------------------------------------------------------------------

function screwDot(color: ScrewColor, size = 14): string {
  const shape = HEAD_SHAPE[color];
  return `<span class="dot" style="display:block;width:${size}px;height:${size}px;border-radius:50%;
    background:${SCREW_HEX[color]};box-shadow:inset 0 -2px 3px rgba(0,0,0,.35)"
    title="${color} · ${shape}"></span>`;
}

function renderHud(): void {
  $('#level-num').textContent = String(save.levelIdx);
  $('#screws-left').textContent = String(sim.screwsRemaining());
  $('#w-gears').textContent = String(save.wallet.gears);
  $('#w-brass').textContent = String(save.wallet.brass);
  $('#w-bolts').textContent = String(save.wallet.bolts);
  $('#screws-plate').classList.toggle('is-low', sim.screwsRemaining() <= 3);

  renderBars();
  renderTray();
  renderQueue();
  renderBoosterRail();
}

/**
 * The bars and the tray are *diffed*, never rebuilt.
 *
 * Rewriting innerHTML replaces the elements, and replacing an element cancels
 * whatever CSS animation was running on it. Since the HUD re-renders on every
 * sim event, a full rebuild meant the bar pack-away, the bar slide-in and the
 * slot landing delay were all destroyed a frame or two after they started —
 * none of them had ever actually played on screen.
 */
function renderBars(): void {
  const bars = sim.getBars();
  const live = new Map<number, HTMLElement>();
  for (const el of Array.from(barsEl.children) as HTMLElement[]) {
    if (el.dataset.leaving === '1') continue;
    live.set(Number(el.dataset.bar), el);
  }

  // A packed bar slides off under its own inertia. It is lifted out of flow
  // first so the bars behind it snap into place immediately — §12 asks for
  // exactly that pairing: "bar slides off with inertia, next bar snaps in".
  for (const [idx, el] of live) {
    if (bars.some((b) => b.queueIdx === idx)) continue;
    const r = el.getBoundingClientRect();
    const parent = barsEl.getBoundingClientRect();
    el.dataset.leaving = '1';
    el.style.position = 'absolute';
    el.style.left = `${r.left - parent.left}px`;
    el.style.top = `${r.top - parent.top}px`;
    el.style.width = `${r.width}px`;
    el.classList.add('is-packing');
    schedule(() => el.remove(), 260);
    live.delete(idx);
  }

  for (const b of bars) {
    let el = live.get(b.queueIdx);
    if (!el) {
      el = document.createElement('div');
      el.className = 'bar is-opening';
      el.dataset.bar = String(b.queueIdx);
      for (let i = 0; i < BAR_SLOTS; i++) {
        const slot = document.createElement('span');
        slot.className = 'slot';
        slot.dataset.slot = `${b.queueIdx}:${i}`;
        el.appendChild(slot);
      }
    }
    // appendChild on an element already present moves it, which is how the
    // DOM order is kept in step with the sim's bar order.
    barsEl.appendChild(el);

    for (let i = 0; i < BAR_SLOTS; i++) {
      const slot = el.children[i] as HTMLElement;
      const filled = b.slots[i] !== undefined;
      if (filled === slot.classList.contains('is-filled')) continue;
      slot.classList.toggle('is-filled', filled);
      slot.innerHTML = filled ? screwDot(b.color) : '';
    }
  }
}

function renderTray(): void {
  const size = sim.getTraySize();
  const base = sim.def.traySize;
  trayEl.classList.toggle('is-warning', sim.isTrayWarning());

  while (trayEl.children.length > size) trayEl.lastElementChild!.remove();
  while (trayEl.children.length < size) {
    const slot = document.createElement('span');
    slot.className = 'slot';
    trayEl.appendChild(slot);
  }

  for (let i = 0; i < size; i++) {
    const slot = trayEl.children[i] as HTMLElement;
    slot.dataset.tray = String(i);
    slot.classList.toggle('is-temp', i >= base);
    const id = sim.getTray()[i];
    const screw = id !== undefined ? screwById.get(id) : undefined;
    const want = screw ? screw.color : '';
    if (slot.dataset.color === want) continue;
    slot.dataset.color = want;
    slot.classList.toggle('is-filled', screw !== undefined);
    slot.innerHTML = screw ? screwDot(screw.color, 12) : '';
  }
}

function renderQueue(): void {
  const upcoming = sim.upcomingBars().slice(0, 6);
  const key = upcoming.join(',');
  if (queueEl.dataset.key === key) return;
  queueEl.dataset.key = key;
  queueEl.innerHTML = upcoming
    .map((c) => `<span class="queue-chip" style="background:${SCREW_HEX[c]}"></span>`)
    .join('');
}

let boosterRailKey = '';

function renderBoosterRail(): void {
  const inPlay = sim.getStatus() === 'playing';
  const key = `${inPlay}|${armedBooster}|${save.levelIdx}|${Object.values(save.boosters).join(',')}`;
  if (boosterRailKey === key) return;
  boosterRailKey = key;
  const ids: BoosterId[] = ['oilCan', 'undoWrench', 'magnet'];
  boosterRail.innerHTML = ids
    .filter((id) => isUnlocked(id === 'oilCan' ? 'oilCan' : id === 'undoWrench' ? 'undoWrench' : 'magnet', save.levelIdx))
    .map((id) => {
      const b = BOOSTERS[id];
      const n = save.boosters[id];
      const armed = armedBooster === id;
      return `<button class="booster-btn" data-booster="${id}" ${!inPlay || n <= 0 ? 'disabled' : ''}
        style="${armed ? 'outline:2px solid var(--brass)' : ''}">
        ${esc(b.name)} <span class="count">${n}</span>
      </button>`;
    })
    .join('');

  boosterRail.querySelectorAll<HTMLButtonElement>('[data-booster]').forEach((btn) =>
    btn.addEventListener('click', () => useBooster(btn.dataset.booster as BoosterId)),
  );
}

/** Canvas-space landing point for a freed screw. */
function slotPoint(sel: string): { x: number; y: number } {
  const el = document.querySelector(sel);
  if (!el) {
    const r = canvas.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top };
  }
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
}

// ---------------------------------------------------------------------------
// Board lifecycle
// ---------------------------------------------------------------------------

function startBoard(levelIdx: number, resumeFrom?: PlayerSave['boardState']): void {
  rolloverIfNewDay();

  const gilded = isUnlocked('goldenBolts', levelIdx) && shouldBoardBeGilded(save.stats.boardsSinceBolt, rng);
  // Anything the previous board still had in flight belongs to the previous
  // board. Drop it before the new one exists.
  cancelScheduled();

  const def = getBoard({ levelIdx, gilded });
  sim = new BoardSim(def);
  if (resumeFrom && resumeFrom.boardId === def.id) sim.restore(resumeFrom);
  screwById = new Map(def.screws.map((s2) => [s2.id, s2]));
  plateById = new Map(def.plates.map((p) => [p.id, p]));

  boardStartedAt = performance.now();
  boardBoostersUsed = [];
  savesUsedThisBoard = 0;
  armedBooster = null;
  peakPending = false;
  boosterRailKey = '';
  guidanceUntil = 0;
  inputLocked = false;
  barsEl.replaceChildren();
  renderer?.setGuidance([]);

  // Spare Rack is bought before the board, so it applies at construction time.
  if (save.boosters.spareRack > 0 && planForLevel(levelIdx).band === 'hard' && isUnlocked('spareRack', levelIdx)) {
    // Offered rather than auto-consumed — §2 autonomy: boosters are always optional.
  }

  if (!renderer) renderer = new Renderer(canvas, sim);
  else renderer.setSim(sim);
  applySettings();

  onBoardStart(save.ads);
  analytics.track({
    name: 'board_start',
    board_id: def.id,
    level_idx: levelIdx,
    attempt_n: attemptN,
    boosters_preloaded: [],
  });

  audio.setIntensity('calm');
  audio.startMusic();
  renderHud();
  scheduleHint();
}

function scheduleHint(): void {
  if (hintTimer !== null) clearTimeout(hintTimer);
  hintEl.hidden = true;
  renderer.setPulse(null);

  const hint = FTUE_HINTS.find((h) => h.levelIdx === save.levelIdx && !save.ftueFlags.includes(`${h.levelIdx}:${h.target}`));
  if (!hint) return;

  hintTimer = window.setTimeout(() => {
    if (sim.getStatus() !== 'playing') return;
    // §14 skip logic: any correct action before the hint fires cancels it forever.
    const legal = sim.legalMoves();
    if (legal.length > 0) renderer.setPulse(legal[0]!);
    if (hint.label) {
      hintEl.textContent = hint.label;
      hintEl.hidden = false;
    }
  }, hint.delayMs);
}

function clearHint(target?: string): void {
  if (hintTimer !== null) clearTimeout(hintTimer);
  hintTimer = null;
  hintEl.hidden = true;
  renderer.setPulse(null);
  if (target) {
    const flag = `${save.levelIdx}:${target}`;
    if (!save.ftueFlags.includes(flag)) save.ftueFlags.push(flag);
  }
}

// ---------------------------------------------------------------------------
// Input
// ---------------------------------------------------------------------------

canvas.addEventListener('pointerdown', (ev) => {
  // A second finger landing mid-tap would otherwise fire a second, unrelated
  // unscrew. The board is a one-thumb game; it takes one pointer at a time.
  if (!ev.isPrimary) return;
  audio.unlock();
  if (inputLocked || sim.getStatus() !== 'playing') return;

  const id = renderer.pick(ev.clientX, ev.clientY);
  if (id === null) return;

  if (armedBooster === 'oilCan') {
    if (sim.applyOilCan(id)) {
      consumeBooster('oilCan');
      audio.rustGrind();
      haptics.grind();
      renderHud();
    }
    armedBooster = null;
    renderBoosterRail();
    return;
  }

  clearHint('screw');
  const screw = screwById.get(id)!;
  const plate = plateById.get(screw.plateId)!;
  const before = sim.getScrewState(id)!.loosened;

  const res = sim.tap(id);

  if (!res.ok) {
    const ev0 = res.events[0];
    const blocking = ev0 && ev0.kind === 'illegal' ? ev0.blockingPlateId : undefined;
    renderer.playIllegal(id, blocking);
    audio.illegalThunk();
    haptics.illegal();
    return;
  }

  // §12 anticipation: the 1/8 counter-turn "bite" lands before anything else.
  haptics.bite();
  if (screw.type === 'rusted' && before === 0 && !sim.getScrewState(id)!.freed) {
    audio.rustGrind();
  } else {
    // Five ratchet ticks across the spin, per §12.
    for (let i = 0; i < 5; i++) {
      schedule(() => {
        audio.ratchetTick(screw.type === 'golden' ? 'gilded' : plate.material, i, 5);
        haptics.tick();
      }, i * 70);
    }
  }

  playEvents(res.events);
  if (guidanceUntil > performance.now()) renderer.setGuidance(sim.legalMoves());
});

// Coalesce the burst of resize events a mobile browser fires while its chrome
// animates: one relayout on the next frame, not thirty during the slide.
let resizePending = false;
function onViewportChange(): void {
  if (resizePending) return;
  resizePending = true;
  requestAnimationFrame(() => {
    resizePending = false;
    renderer?.resize();
  });
}
window.addEventListener('resize', onViewportChange);
window.addEventListener('orientationchange', onViewportChange);
window.visualViewport?.addEventListener('resize', onViewportChange);

// Audio can only start inside a user gesture. Tapping a card button rather
// than the board is a perfectly ordinary first interaction, so the unlock
// cannot live only on the canvas.
window.addEventListener('pointerdown', () => audio.unlock(), { once: true, capture: true });

// ---------------------------------------------------------------------------
// Event playback
// ---------------------------------------------------------------------------

/**
 * Walks the sim's event list and stages the audio-visual response. State is
 * already committed; this only decides *when* the player hears and sees each
 * consequence, so a chain collapse reads as a chain rather than a single frame.
 */
function playEvents(events: readonly SimEvent[]): void {
  renderHud();

  let delay = 0;
  const at = (fn: () => void, ms: number): void => schedule(fn, ms);

  for (const e of events) {
    switch (e.kind) {
      case 'screw_freed': {
        const target =
          e.to === 'bar'
            ? slotPoint(`[data-slot="${e.barQueueIdx}:${slotIndexOf(e.barQueueIdx, e.screwId)}"]`)
            : slotPoint(`[data-tray="${sim.getTray().indexOf(e.screwId)}"]`);
        const golden = screwById.get(e.screwId)?.type === 'golden';
        renderer.playScrewExit(e.screwId, target, golden, () => {
          if (peakPending) firePeak();
        });
        markLanding(e);
        // The seat lands when the screw does, not on a hand-tuned constant.
        at(() => {
          if (e.to === 'bar') {
            audio.slotSnick();
            haptics.snick();
          } else {
            audio.trayThud(sim.getTray().length / sim.getTraySize());
            haptics.trayThud();
            trayEl.classList.remove('is-thud');
            void trayEl.offsetWidth;
            trayEl.classList.add('is-thud');
            clearHint('tray');
          }
        }, UNSCREW_TOTAL_MS);
        save.stats.lifetimeScrewsFreed++;
        analytics.track({
          name: 'screw_freed',
          screw_type: screwById.get(e.screwId)!.type,
          color: e.color,
          layer_idx: plateById.get(screwById.get(e.screwId)!.plateId)!.layer,
          tray_depth_after: sim.getTray().length,
          ms_since_board_start: Math.round(performance.now() - boardStartedAt),
        });
        break;
      }

      case 'screw_loosened':
        break;

      case 'bar_packed':
        delay += 120;
        at(() => {
          audio.barClank();
          haptics.barPack();
          renderer.punch(1.4);
          clearHint('bar');
        }, UNSCREW_TOTAL_MS + delay);
        analytics.track({ name: 'bar_packed', color: e.color, bars_packed_n: 1, tray_drained_n: 0 });
        break;

      case 'bar_opened':
        at(() => clearHint('queue'), 500 + delay);
        break;

      case 'tray_drained':
        at(() => audio.trayDrain(e.screwIds.length), UNSCREW_TOTAL_MS + 120 + delay);
        break;

      case 'plate_fell': {
        const plate = plateById.get(e.plateId)!;
        // Hold it on screen *now*; it may not vanish just because the sim says
        // its last screw is gone. The screw is still visibly coming out.
        renderer.holdPlate(e.plateId);
        at(() => {
          renderer.playPlateFall(e.plateId);
          audio.plateClatter(plate.material);
          haptics.plateFall();
        }, UNSCREW_LEAVES_BOARD_MS + delay);
        // Stagger applies to the *next* plate in a cascade, not to this one.
        delay += 90;
        break;
      }

      case 'plate_cracked':
        at(() => audio.glassCrack(), UNSCREW_LEAVES_BOARD_MS + 120 + delay);
        break;

      case 'plate_shattered':
        at(() => audio.glassShatter(), UNSCREW_LEAVES_BOARD_MS + 120 + delay);
        break;

      case 'golden_bolt':
        at(() => {
          audio.goldenBolt();
          haptics.goldenBolt();
          renderer.playBurst(renderer.screwPoint(e.screwId));
        }, UNSCREW_LEAVES_BOARD_MS * 0.6);
        save.wallet.bolts += 1;
        save.stats.boardsSinceBolt = 0;
        analytics.track({ name: 'golden_bolt_earned', source: 'plate', pity_counter: 0 });
        break;

      case 'tray_warning':
        at(() => {
          audio.trayWarning();
          haptics.trayWarning();
        }, UNSCREW_TOTAL_MS);
        analytics.track({
          name: 'tray_warning',
          board_id: sim.def.id,
          screws_remaining: sim.screwsRemaining(),
          ms_in_board: Math.round(performance.now() - boardStartedAt),
        });
        break;

      case 'overflow':
        inputLocked = true;
        at(() => offerSaveMe(), UNSCREW_TOTAL_MS + 150);
        break;

      case 'won':
        inputLocked = true;
        // §12: the final screw gets a 0.9s slow-motion quarter-turn. The
        // celebration is triggered by the screw landing (see `peakOnLand`),
        // not by a timer — under slow-mo the two are ~325ms apart, and this is
        // the one moment in the game where that is unmissable.
        renderer.playSlowMo();
        peakPending = true;
        // Backstop: if the landing callback somehow never arrives, the board
        // must still resolve. firePeak() is idempotent and schedules the card.
        at(() => firePeak(), UNSCREW_TOTAL_MS + 1600);
        break;

      case 'lost':
        inputLocked = true;
        at(() => onLose('fail'), UNSCREW_LEAVES_BOARD_MS + 500);
        break;

      case 'illegal':
        break;
    }
  }

  // The music thins under tray pressure and relaxes when the danger passes.
  if (sim.getStatus() === 'playing') {
    audio.setIntensity(sim.isTrayWarning() ? 'pressure' : sim.getTray().length > 1 ? 'working' : 'calm');
  }
  schedule(renderHud, UNSCREW_TOTAL_MS + 40 + delay);
}

/**
 * The final-screw celebration. Guarded so it runs exactly once per board
 * whichever path gets there first — the screw landing, or the backstop timer.
 */
let peakPending = false;

function firePeak(): void {
  if (!peakPending) return;
  peakPending = false;
  audio.boardClear();
  haptics.boardClear();
  renderer.punch(2);
  const r = canvas.getBoundingClientRect();
  renderer.playBurst({ x: r.width / 2, y: r.height / 2 }, '#D9A441', 26);
  // The result card follows the celebration, not the clock. Hanging it off a
  // fixed offset from the tap would make the win screen arrive late in slow-mo
  // and early without it — and §14 wants one tap from win to next board, so
  // the gap between peak and card stays short either way.
  schedule(onWin, 780);
}

function slotIndexOf(queueIdx: number, screwId: number): number {
  const bar = sim.getBars().find((b) => b.queueIdx === queueIdx);
  return bar ? bar.slots.indexOf(screwId) : 0;
}

/**
 * Hold the seat visually empty until the screw lands in it, then punch.
 * Re-added rather than left in place: the class has to restart the animation
 * for a slot that is filled twice in one board.
 */
function markLanding(e: Extract<SimEvent, { kind: 'screw_freed' }>): void {
  const sel =
    e.to === 'bar'
      ? `[data-slot="${e.barQueueIdx}:${slotIndexOf(e.barQueueIdx, e.screwId)}"]`
      : `[data-tray="${sim.getTray().indexOf(e.screwId)}"]`;
  const el = document.querySelector(sel);
  if (!el) return;
  el.classList.remove('is-landing');
  void (el as HTMLElement).offsetWidth; // force reflow so the animation restarts
  el.classList.add('is-landing');
  schedule(() => el.classList.remove('is-landing'), UNSCREW_TOTAL_MS + 120);
}

// ---------------------------------------------------------------------------
// Save-me (§2 Loss Aversion, §8 anti-dark-pattern #5)
// ---------------------------------------------------------------------------

function offerSaveMe(): void {
  analytics.track({ name: 'save_me_offered', board_id: sim.def.id, attempt_n: attemptN });

  // The rescue must actually rescue. Fork the sim, grant the hole, and ask the
  // solver whether a win still exists before the ad is allowed to appear.
  const probe = sim.fork();
  probe.acceptSaveMe();
  const rescueIsReal = solveFrom(probe, 40_000).solvable;

  const rv = canOfferRv(save.ads, 'save_me', { now: Date.now(), rescueIsReal, online: navigator.onLine });
  const canBrass = save.wallet.brass >= SAVE_ME_BRASS;

  if (!rv.show && !canBrass) {
    onLose('fail');
    return;
  }

  showCard(`
    <h1>Tray jammed</h1>
    <p class="sub">${sim.screwsRemaining()} screws still on the bench. One more hole and a hand with what's legal.</p>
    <div class="actions">
      ${rv.show ? '<button class="btn primary rv" data-act="rv">Watch an ad — one more hole</button>' : ''}
      ${canBrass ? `<button class="btn" data-act="brass">${SAVE_ME_BRASS} brass</button>` : ''}
      <button class="btn ghost" data-act="decline">Let it go</button>
    </div>
    ${rv.show || canBrass ? '' : '<p class="odds">No rescue would save this one, so we’re not going to sell you one.</p>'}
  `, {
    rv: async () => {
      const ok = await watchRv('save_me', 'Save-me');
      if (!ok) return;
      takeSaveMe('rv');
    },
    brass: () => {
      save.wallet.brass -= SAVE_ME_BRASS;
      takeSaveMe('brass');
    },
    decline: () => {
      sim.declineSaveMe();
      hideCard();
      onLose('fail');
    },
  });
}

function takeSaveMe(method: 'rv' | 'brass'): void {
  savesUsedThisBoard++;
  analytics.track({ name: 'save_me_taken', method, board_id: sim.def.id, attempt_n: attemptN });
  const events = sim.acceptSaveMe();
  hideCard();
  inputLocked = false;
  // §8: the rescue includes 15 seconds of highlighted legal moves.
  guidanceUntil = performance.now() + 15_000;
  renderer.setGuidance(sim.legalMoves());
  playEvents(events);
}

// ---------------------------------------------------------------------------
// Results
// ---------------------------------------------------------------------------

function onWin(): void {
  const durationS = (performance.now() - boardStartedAt) / 1000;
  const plan = planForLevel(save.levelIdx);
  const band = sim.def.band;
  const clean = sim.isCleanClear();

  analytics.track({
    name: 'board_result',
    result: 'win',
    duration_s: Math.round(durationS),
    clean_clear: clean,
    saves_used: savesUsedThisBoard,
    boosters_used: boardBoostersUsed,
    level_idx: save.levelIdx,
    board_id: sim.def.id,
  });

  // Flat gear reward per band — §5: never "paid more to suffer more".
  let gears = WIN_GEARS[band];
  save.stats.lifetimeBoardsWon++;
  save.stats.winsToday++;
  save.stats.winStreakForKeys++;
  save.stats.boardsSinceBolt++;
  save.stats.winsSinceCrate++;
  if (clean) save.stats.cleanClears++;
  if (save.stats.fastestBoardS === null || durationS < save.stats.fastestBoardS) {
    save.stats.fastestBoardS = durationS;
  }

  // The habit anchor is the first *win*, not the app open (§2 Habit Formation).
  const today = localDay();
  const isFirstWinToday = save.stats.firstWinClaimedDay !== today;
  if (isFirstWinToday) {
    save.stats.firstWinClaimedDay = today;
    gears += DAILY.firstWinBonusGears;
    if (isUnlocked('streak', save.levelIdx)) tickStreak(save.streak, today);
  }

  if (save.stats.stampsFromWinsToday < DAILY.stampsPerWinCap) {
    save.wallet.stamps += DAILY.stampsPerWin;
    save.stats.stampsFromWinsToday += DAILY.stampsPerWin;
  }
  if (save.stats.winStreakForKeys >= 3 && save.stats.keysEarnedToday < DAILY.keyDailyCap) {
    save.wallet.keys += DAILY.keysPerStreakOfThree;
    save.stats.keysEarnedToday++;
    save.stats.winStreakForKeys = 0;
  }

  save.wallet.gears += gears;
  save.levelIdx += 1;
  save.boardState = null;
  save.boardStateLevelIdx = null;
  attemptN = 1;
  persistNow();

  const crateDue = save.stats.winsSinceCrate >= CRATE_EVERY_N_WINS && isUnlocked('partCrates', save.levelIdx);
  const unlocked = unlocksAt(save.levelIdx);
  const machine = currentMachineForLevel(save.levelIdx);
  const album = save.albums[machine.id];
  const prog = albumProgress(machine, new Set(album?.parts ?? []), album?.keystones ?? 0);

  showCard(`
    <h1>Bench cleared</h1>
    <p class="sub">Board ${save.levelIdx - 1} · ${durationS.toFixed(1)}s${
      durationS <= sim.def.parTimeS ? ' · under par' : ''
    }</p>
    ${clean ? '<div class="stamp">Clean Clear</div>' : ''}
    <div class="chips">
      <span class="chip">+${gears} gears</span>
      ${isFirstWinToday ? '<span class="chip gold">First win of the day</span>' : ''}
      ${sim.goldenBoltsEarned() > 0 ? `<span class="chip gold">+${sim.goldenBoltsEarned()} golden bolt</span>` : ''}
      ${plan.chapterEnd ? '<span class="chip gold">Chapter badge</span>' : ''}
    </div>
    ${
      isUnlocked('workshop', save.levelIdx)
        ? `<h3 style="margin-top:12px;font-size:.78em;letter-spacing:1px;text-transform:uppercase;opacity:.6">${esc(machine.name)}</h3>
           <div class="meter"><i style="width:${(prog.pct * 100).toFixed(1)}%"></i></div>
           <p class="sub" style="margin:2px 0 0">${prog.parts}/${prog.partsTotal} parts · ${prog.bolts}/${prog.boltsTotal} bolts</p>`
        : ''
    }
    ${
      unlocked.length
        ? `<div class="chips">${unlocked.map((u) => `<span class="chip gold">Unlocked: ${esc(u.name)}</span>`).join('')}</div>`
        : ''
    }
    <div class="actions">
      <button class="btn calm" data-act="next">Next board</button>
      ${isUnlocked('workshop', save.levelIdx) ? '<button class="btn glow" data-act="workshop">Back to the workshop</button>' : ''}
    </div>
  `, {
    next: () => {
      hideCard();
      if (crateDue) openCrateFlow(() => afterWinAds());
      else afterWinAds();
    },
    workshop: () => {
      hideCard();
      if (crateDue) openCrateFlow(() => goto('workshop'));
      else goto('workshop');
    },
  });

  for (const u of unlocked) {
    analytics.track({ name: 'level_unlocked', feature_id: u.id, level_idx: save.levelIdx });
  }
}

/** Interstitials run only here — after a win, never after a fail (§8). */
function afterWinAds(): void {
  const machine = currentMachineForLevel(save.levelIdx);
  const album = save.albums[machine.id];
  const justCompleted = album?.completedAt !== undefined && Date.now() - album.completedAt < 5000;

  const decision = shouldShowInterstitial(save.ads, {
    levelIdx: save.levelIdx,
    result: 'win',
    justCompletedMachine: justCompleted,
    isFinalBoardOfEvent: false,
    inNightShiftLastTenMinutes: inNightShiftTail(),
    now: Date.now(),
  });

  if (!decision.show) {
    startBoard(save.levelIdx);
    return;
  }

  recordInterstitial(save.ads, Date.now());
  analytics.track({ name: 'inter_shown', s_since_last_ad: 0, daily_count: save.ads.interstitialsToday });
  showAdCard('Interstitial (demo)', 5, () => {
    hideCard();
    startBoard(save.levelIdx);
  });
}

function onLose(reason: 'fail' | 'quit'): void {
  const durationS = (performance.now() - boardStartedAt) / 1000;
  audio.boardFail();
  haptics.fail();

  analytics.track({
    name: 'board_result',
    result: reason,
    duration_s: Math.round(durationS),
    clean_clear: false,
    saves_used: savesUsedThisBoard,
    boosters_used: boardBoostersUsed,
    level_idx: save.levelIdx,
    board_id: sim.def.id,
  });

  save.stats.lifetimeBoardsFailed++;
  save.stats.winStreakForKeys = 0;
  save.boardState = null;
  save.boardStateLevelIdx = null;
  attemptN++;
  persistNow();

  showCard(`
    <h1>Jammed</h1>
    <p class="sub">That one got away. It cost you ${durationS < 90 ? Math.round(durationS) + ' seconds' : 'a minute or two'} —
      no lives, no streak damage, nothing else.</p>
    <div class="actions">
      <button class="btn primary" data-act="retry">Try it again</button>
      <button class="btn ghost" data-act="workshop">Back to the workshop</button>
    </div>
  `, {
    retry: () => {
      hideCard();
      startBoard(save.levelIdx);
    },
    workshop: () => {
      hideCard();
      startBoard(save.levelIdx);
      goto('workshop');
    },
  });
}

// ---------------------------------------------------------------------------
// Crates (§10)
// ---------------------------------------------------------------------------

function openCrateFlow(done: () => void): void {
  save.stats.winsSinceCrate = 0;
  const machine = currentMachineForLevel(save.levelIdx);
  const owned = new Map<string, Set<string>>();
  for (const [id, a] of Object.entries(save.albums)) owned.set(id, new Set(a.parts));

  const band = sim.def.band;
  const ctx = {
    levelIdx: save.levelIdx,
    owned,
    favouredMachineId: save.favouredMachineId ?? undefined,
    allowEpic: band === 'hard' || band === 'showcase',
  };

  const grant = (doubled: boolean): void => {
    const results = openCrate(ctx, rng, doubled);
    for (const r of results) {
      if (r.type === 'golden_bolt') {
        save.wallet.bolts += r.bolts;
        analytics.track({ name: 'golden_bolt_earned', source: 'crate', pity_counter: save.stats.boardsSinceBolt });
        continue;
      }
      if (!r.part || !r.machineId) continue;
      if (r.duplicate) {
        save.wallet.gears += r.dupeGears;
        continue;
      }
      const album = (save.albums[r.machineId] ??= { parts: [], keystones: 0, startedAt: Date.now(), purchasedBolts: 0 });
      if (!album.parts.includes(r.part.id)) album.parts.push(r.part.id);
      analytics.track({ name: 'part_mounted', machine_id: r.machineId, parts_total: album.parts.length });
    }
    audio.crateFanfare(results.some((r) => r.part?.rarity === 'epic') ? 'epic' : results.some((r) => r.part?.rarity === 'fine') ? 'fine' : 'common');
    persistNow();

    const lines = results
      .map((r) =>
        r.type === 'golden_bolt'
          ? '<span class="chip gold">Golden bolt</span>'
          : r.duplicate
            ? `<span class="chip">${esc(r.part!.name)} (spare · +${r.dupeGears} gears)</span>`
            : `<span class="chip ${r.part!.rarity === 'epic' ? 'gold' : ''}">${esc(r.part!.name)}</span>`,
      )
      .join('');

    const dupe = results.find((r) => r.duplicate);
    const rvReroll = dupe ? canOfferRv(save.ads, 'bolt_reroll', { now: Date.now(), online: navigator.onLine }) : null;

    showCard(`
      <div class="crate">📦</div>
      <h1>Parts crate</h1>
      <p class="sub">${esc(machine.name)} · ${results.length} item${results.length > 1 ? 's' : ''}</p>
      <div class="chips">${lines}</div>
      <div class="actions">
        ${rvReroll?.show ? '<button class="btn rv" data-act="reroll">Re-roll the spare</button>' : ''}
        <button class="btn primary" data-act="close">Into the workshop</button>
      </div>
      <div class="odds">${publishedOdds().map((o) => `${esc(o.label)}: ${esc(o.pct)}`).join(' · ')}</div>
    `, {
      reroll: async () => {
        const ok = await watchRv('bolt_reroll', 'Re-roll');
        if (!ok) return;
        grant(false);
      },
      close: () => {
        hideCard();
        checkMachineCompletion(done);
      },
    });
  };

  const rv = canOfferRv(save.ads, 'double_crate', { now: Date.now(), online: navigator.onLine });
  showCard(`
    <div class="crate">📦</div>
    <h1>A crate</h1>
    <p class="sub">Third win. Something for the bench.</p>
    <div class="actions">
      ${rv.show ? '<button class="btn primary rv" data-act="double">Watch an ad — double it</button>' : ''}
      <button class="btn ${rv.show ? '' : 'primary'}" data-act="open">Open it</button>
    </div>
    <div class="odds">${publishedOdds().map((o) => `${esc(o.label)}: ${esc(o.pct)}`).join(' · ')}</div>
  `, {
    double: async () => {
      const ok = await watchRv('double_crate', '2× Parts Crate');
      grant(ok);
    },
    open: () => grant(false),
  });
}

/** §12: lights flicker on section by section, then the machine's first animation. */
function checkMachineCompletion(done: () => void): void {
  const machine = currentMachineForLevel(save.levelIdx);
  const album = save.albums[machine.id];
  if (!album || album.completedAt) {
    done();
    return;
  }
  const prog = albumProgress(machine, new Set(album.parts), album.keystones);
  if (!prog.complete) {
    done();
    return;
  }

  album.completedAt = Date.now();
  persistNow();
  audio.machineComplete(machine.id);
  analytics.track({
    name: 'machine_completed',
    machine_id: machine.id,
    parts_total: machine.parts.length,
    days_since_album_start: Math.round((Date.now() - album.startedAt) / 86_400_000),
  });

  showCard(`
    <h1>${esc(machine.name)}</h1>
    <p class="sub">Restored.</p>
    <p>${esc(machine.restoredCaption)}</p>
    <p class="sub">It stays on the bench now, ${esc(machine.ambientVoice)}.</p>
    <div class="actions"><button class="btn glow" data-act="close">See it</button></div>
  `, {
    close: () => {
      hideCard();
      goto('workshop');
      done();
    },
  });
}

// ---------------------------------------------------------------------------
// Boosters
// ---------------------------------------------------------------------------

function consumeBooster(id: BoosterId): void {
  save.boosters[id] = Math.max(0, save.boosters[id] - 1);
  boardBoostersUsed.push(id);
  analytics.track({ name: 'booster_used', booster_id: id, board_band: sim.def.band, outcome: 'pending' });
  persistNow();
}

function useBooster(id: BoosterId): void {
  if (save.boosters[id] <= 0 || sim.getStatus() !== 'playing') return;

  if (id === 'oilCan') {
    armedBooster = armedBooster === 'oilCan' ? null : 'oilCan';
    renderBoosterRail();
    toast(armedBooster ? 'Tap a rusted screw' : 'Oil can put away');
    return;
  }

  if (id === 'undoWrench') {
    const returned = sim.applyUndoWrench();
    if (returned === null) {
      toast('Nothing in the tray to undo');
      return;
    }
    consumeBooster(id);
    audio.slotSnick();
    renderer.setSim(sim);
    renderHud();
    return;
  }

  if (id === 'magnet') {
    const colors = [...new Set(sim.def.screws.filter((s) => !sim.getScrewState(s.id)!.freed).map((s) => s.color))];
    showCard(`
      <h1>Magnet</h1>
      <p class="sub">Pick a colour. Everything reachable in it comes out.</p>
      <div class="chips">
        ${colors.map((c) => `<button class="btn" data-act="c:${c}" style="background:${SCREW_HEX[c]}">${esc(c)}</button>`).join('')}
      </div>
      <div class="actions"><button class="btn ghost" data-act="cancel">Never mind</button></div>
    `, Object.fromEntries([
      ...colors.map((c) => [`c:${c}`, (): void => {
        consumeBooster('magnet');
        hideCard();
        const events = sim.applyMagnet(c);
        playEvents(events);
      }]),
      ['cancel', (): void => hideCard()],
    ]));
  }
}

function buyBooster(id: BoosterId): void {
  const b = BOOSTERS[id];
  const quote = quoteBooster(b, save.wallet);
  if (!quote) {
    toast('Not enough for that yet');
    return;
  }
  save.wallet.gears -= quote.gears;
  save.wallet.brass -= quote.brass;
  save.boosters[id] = Math.min(9, save.boosters[id] + 1);
  persistNow();
  toast(`${b.name} — ${quote.line}`);
  refresh();
}

// ---------------------------------------------------------------------------
// Cards, toasts, rewarded-video mock
// ---------------------------------------------------------------------------

type CardHandlers = Record<string, (() => void) | (() => Promise<void>)>;

function showCard(html: string, handlers: CardHandlers): void {
  cardLayer.hidden = false;
  cardLayer.innerHTML = `<div class="card">${html}</div>`;
  cardLayer.querySelectorAll<HTMLElement>('[data-act]').forEach((el) => {
    el.addEventListener('click', () => {
      const fn = handlers[el.dataset.act!];
      if (fn) void fn();
    });
  });
}

function hideCard(): void {
  cardLayer.hidden = true;
  cardLayer.innerHTML = '';
}

function showAdCard(title: string, seconds: number, done: () => void): void {
  cardLayer.hidden = false;
  cardLayer.innerHTML = `
    <div class="card">
      <h1>${esc(title)}</h1>
      <p class="sub">No real ad network is wired in this build.</p>
      <div class="meter"><i id="ad-meter" style="width:0%"></i></div>
      <div class="actions"><button class="btn" id="ad-close" disabled>Skip</button></div>
    </div>`;
  const meter = cardLayer.querySelector<HTMLElement>('#ad-meter')!;
  const close = cardLayer.querySelector<HTMLButtonElement>('#ad-close')!;
  const t0 = performance.now();
  const dur = seconds * 200; // demo build runs the clock fast
  const step = (): void => {
    const k = Math.min(1, (performance.now() - t0) / dur);
    meter.style.width = `${k * 100}%`;
    if (k < 1) requestAnimationFrame(step);
    else {
      close.disabled = false;
      close.textContent = 'Continue';
    }
  };
  step();
  close.addEventListener('click', done);
}

function watchRv(placement: RvPlacement, label: string): Promise<boolean> {
  analytics.track({ name: 'rv_offered', placement });
  return new Promise((resolve) => {
    showAdCard(`${label} — rewarded video`, 5, () => {
      recordRv(save.ads, placement, Date.now());
      analytics.track({ name: 'rv_completed', placement });
      grantRvReward(placement);
      hideCard();
      resolve(true);
    });
  });
}

/** Placement rewards that the shell owns; save-me and crates handle their own. */
function grantRvReward(placement: RvPlacement): void {
  switch (placement) {
    case 'free_toolbox': {
      const ids: BoosterId[] = ['oilCan', 'undoWrench', 'magnet', 'spareRack'];
      const pick = ids[Math.floor(Math.random() * ids.length)]!;
      save.boosters[pick] = Math.min(9, save.boosters[pick] + 1);
      toast(`Toolbox: ${BOOSTERS[pick].name}`);
      break;
    }
    case 'pass_stamps':
      save.wallet.stamps += 5;
      toast('+5 Blueprint Stamps');
      break;
    case 'double_first_win':
      save.wallet.gears += DAILY.firstWinRvBonusGears - DAILY.firstWinBonusGears;
      break;
    default:
      break;
  }
  persistNow();
  refresh();
}

function toast(message: string): void {
  const el = document.createElement('div');
  el.className = 'hint-label';
  el.textContent = message;
  el.style.bottom = '22%';
  el.style.zIndex = '50';
  el.style.position = 'fixed';
  document.body.appendChild(el);
  window.setTimeout(() => el.remove(), 1800);
}

// ---------------------------------------------------------------------------
// Screens
// ---------------------------------------------------------------------------

function goto(next: ScreenId): void {
  screen = next;
  document.querySelectorAll<HTMLElement>('.screen').forEach((el) => {
    el.classList.toggle('is-active', el.dataset.screen === next);
  });
  railEl.querySelectorAll<HTMLButtonElement>('button').forEach((b) => {
    b.classList.toggle('is-active', b.dataset.goto === next);
  });
  refresh();
  if (next === 'bench') requestAnimationFrame(() => renderer?.resize());
}

const actions: Actions = {
  save: () => save,
  persistNow,
  goto,
  refresh: () => refresh(),
  buyBooster,
  watchRv,
  chooseMachine: (id) => {
    save.favouredMachineId = id;
    persistNow();
    toast(`Crates now favour the ${MACHINE_BY_ID.get(id)?.name ?? 'machine'}`);
    refresh();
  },
  mountBolts: (id) => {
    const machine = MACHINE_BY_ID.get(id);
    const album = save.albums[id];
    if (!machine || !album || save.wallet.bolts <= 0) return;
    if (album.keystones >= machine.goldenBolts) return;
    save.wallet.bolts--;
    album.keystones++;
    persistNow();
    refresh();
    checkMachineCompletion(() => undefined);
  },
  toast,
};

function refresh(): void {
  applySettings();
  switch (screen) {
    case 'workshop':
      renderWorkshop($('#workshop-body'), actions);
      break;
    case 'events':
      renderEvents($('#events-body'), actions);
      break;
    case 'shop':
      renderShop($('#shop-body'), actions);
      break;
    case 'profile':
      renderProfile($('#profile-body'), actions);
      break;
    case 'bench':
      if (sim) renderHud();
      break;
  }
}

railEl.querySelectorAll<HTMLButtonElement>('button').forEach((b) =>
  b.addEventListener('click', () => {
    audio.unlock();
    goto(b.dataset.goto as ScreenId);
  }),
);

// ---------------------------------------------------------------------------
// Persistence of the interrupted board (§2 Zeigarnik)
// ---------------------------------------------------------------------------

function snapshotBoard(): void {
  if (!sim || sim.getStatus() !== 'playing') return;
  if (sim.screwsRemaining() === sim.def.screws.length) return; // nothing started yet
  save.boardState = sim.snapshot();
  save.boardStateLevelIdx = save.levelIdx;
  persistNow();
}

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') {
    snapshotBoard();
    analytics.endSession();
    audio.stopMusic();
  } else {
    analytics.track({ name: 'session_start', source: 'organic' });
    audio.startMusic();
  }
});
window.addEventListener('pagehide', snapshotBoard);
// §15: snapshot every 5 minutes of play as well as on background.
window.setInterval(snapshotBoard, 5 * 60_000);

// ---------------------------------------------------------------------------
// Boot
// ---------------------------------------------------------------------------

/**
 * A read-only bridge for the QA harness (src/tools/qa.mjs).
 *
 * The board lives in a canvas, so nothing about it is inspectable from the
 * DOM — without this, an automated pass can only check that pixels changed,
 * not that the right thing happened. Everything here is a getter over state
 * that already exists; nothing can be driven through it.
 */
declare global {
  interface Window {
    __unscrewed?: Record<string, unknown>;
  }
}

function installDebugBridge(): void {
  const frames: number[] = [];
  window.__unscrewed = {
    frames,
    get level() {
      return save.levelIdx;
    },
    get status() {
      return sim.getStatus();
    },
    get screwsRemaining() {
      return sim.screwsRemaining();
    },
    get legalMoves() {
      return sim.legalMoves();
    },
    get tray() {
      return [...sim.getTray()];
    },
    get traySize() {
      return sim.getTraySize();
    },
    get bars() {
      return sim.getBars().map((b) => ({ queueIdx: b.queueIdx, color: b.color, filled: b.slots.length }));
    },
    get pendingTimers() {
      return pendingTimers.size;
    },
    get boardEpoch() {
      return boardEpoch;
    },
    get particles() {
      return renderer?.particleCount() ?? 0;
    },
    get animating() {
      return renderer?.isAnimating() ?? false;
    },
    /** Screen-space centre of a screw head, so QA can tap a specific screw. */
    screwPoint: (id: number) => renderer.screwPoint(id),
    /** Where a screw would land — lets QA drive the board deliberately into a jam. */
    routePreview: (id: number) => sim.routePreview(id),
    frameStats() {
      const sorted = [...frames].sort((a, b) => a - b);
      const at = (q: number): number => sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * q))] ?? 0;
      return { n: sorted.length, p50: at(0.5), p95: at(0.95), max: sorted[sorted.length - 1] ?? 0 };
    },
    resetFrames: () => void (frames.length = 0),
  };
}

function boot(): void {
  analytics.track({ name: 'session_start', source: 'organic' });
  rolloverIfNewDay();
  applySettings();

  const resume = save.boardState && save.boardStateLevelIdx === save.levelIdx ? save.boardState : null;
  startBoard(save.levelIdx, resume ?? undefined);

  if (resume) {
    // §2: the resume screen names the board and the literal remaining count.
    showCard(`
      <h1>${sim.screwsRemaining()} screws left</h1>
      <p class="sub">Board ${save.levelIdx}. Exactly where you put it down.</p>
      <div class="actions"><button class="btn primary" data-act="go">Pick it back up</button></div>
    `, { go: () => hideCard() });
  }

  installDebugBridge();

  let last = performance.now();
  const loop = (now: number): void => {
    const dt = now - last;
    last = now;
    if (screen === 'bench' && renderer) {
      // The guidance window closes on a clock, not on a per-frame recompute:
      // legalMoves() walks every screw against every plate, and calling it at
      // 60 Hz to answer a question that only changes on a tap is pure waste.
      if (guidanceUntil > 0 && now >= guidanceUntil) {
        guidanceUntil = 0;
        renderer.setGuidance([]);
      }
      const t0 = performance.now();
      renderer.frame(dt);
      const frames = window.__unscrewed?.frames as number[] | undefined;
      if (frames && frames.length < 4000) frames.push(performance.now() - t0);
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);

  goto('bench');
}

boot();
