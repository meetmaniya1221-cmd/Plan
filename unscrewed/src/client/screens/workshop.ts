/**
 * The Workshop (GDD §10 "Meta Game").
 *
 * "Levels evaporate; a restored gramophone that actually plays stays forever."
 * The screen has three jobs: show the current album's open loop, show the
 * finished machines humming in the diorama, and make the golden-bolt pity
 * counter visible so rarity never feels rigged (§19).
 *
 * §10 also insists the meta is strictly optional: parts auto-bank, crates can
 * be opened later, and nothing here gates a board. A player who only ever taps
 * "Next board" arrives to a workshop that assembled itself.
 */

import { albumProgress, BOLT_PITY } from '../../game/crates.js';
import { MACHINES, SECOND_MACHINE_CHOICE_LEVEL } from '../../content/machines.js';
import { isUnlocked } from '../../game/progression.js';
import { esc, type Actions } from '../appTypes.js';

export function renderWorkshop(root: HTMLElement, actions: Actions): void {
  const save = actions.save();

  if (!isUnlocked('workshop', save.levelIdx)) {
    root.innerHTML = `
      <div class="sign">
        <h2>The workshop is locked</h2>
        <p>Someone left a whole workshop under a dust sheet. It opens at board 9 —
           you're on board ${save.levelIdx}.</p>
        <p class="muted">Parts you find before then are still banked for you.</p>
      </div>`;
    return;
  }

  const parts: string[] = [];

  // Golden bolt pity, rendered as the wrench meter §2 asks for.
  const sinceBolt = save.stats.boardsSinceBolt;
  parts.push(`
    <div class="sign">
      <h2>Golden bolts</h2>
      <div class="row"><span class="k">In the tin</span><span class="v">${save.wallet.bolts}</span></div>
      <h3>Next guaranteed find</h3>
      <div class="meter"><i style="width:${Math.min(100, (sinceBolt / BOLT_PITY) * 100)}%"></i></div>
      <p class="muted">${sinceBolt} of ${BOLT_PITY} boards. Gilded plates turn up on their own about
        one board in ten; at ${BOLT_PITY} the workshop guarantees one.</p>
    </div>`);

  const openMachines = MACHINES.filter((m) => m.levelFrom <= save.levelIdx + 1);
  const canChoose = save.levelIdx >= SECOND_MACHINE_CHOICE_LEVEL;

  for (const m of MACHINES) {
    const album = save.albums[m.id];
    const owned = new Set(album?.parts ?? []);
    const prog = albumProgress(m, owned, album?.keystones ?? 0);
    const started = openMachines.includes(m);

    if (!started) {
      // §2 Curiosity Gap: the next machine is a tarp-covered silhouette.
      parts.push(`
        <div class="sign" style="opacity:.72">
          <h2>Under the tarp</h2>
          <p>Something shaped like a ${esc(m.sets.join(', ').toLowerCase())}. It waits until board ${m.levelFrom}.</p>
        </div>`);
      break;
    }

    const complete = prog.complete;
    const favoured = save.favouredMachineId === m.id;

    parts.push(`
      <div class="sign">
        <h2>${esc(m.name)}${complete ? ' — restored' : ''}</h2>
        <p class="muted">${
          complete
            ? esc(m.restoredCaption) + ' It adds ' + esc(m.ambientVoice) + ' to the bench.'
            : `Boards ${m.levelFrom}–${m.levelTo} · target about ${m.modalCompletionDays} days`
        }</p>
        <div class="meter"><i style="width:${(prog.pct * 100).toFixed(1)}%"></i></div>
        <div class="row">
          <span class="k">Parts</span><span class="v">${prog.parts} / ${prog.partsTotal}</span>
        </div>
        <div class="row">
          <span class="k">Keystone bolts</span><span class="v">${prog.bolts} / ${prog.boltsTotal}</span>
        </div>
        ${
          !complete && save.wallet.bolts > 0 && prog.bolts < prog.boltsTotal && prog.parts >= prog.partsTotal
            ? `<div style="margin-top:10px"><button class="btn primary" data-mount="${m.id}">Fit a golden bolt</button></div>`
            : ''
        }
        ${
          canChoose && !complete && openMachines.length > 1
            ? `<div style="margin-top:10px"><button class="btn ${favoured ? '' : 'primary'}" data-favour="${m.id}" ${favoured ? 'disabled' : ''}>
                 ${favoured ? 'Crates favour this machine' : 'Favour this machine'}
               </button></div>`
            : ''
        }
        <div class="album-grid">
          ${m.parts
            .map((p) => {
              const has = owned.has(p.id);
              return `<div class="part ${has ? 'owned ' + p.rarity : ''}" title="${esc(p.set)} · ${p.rarity}">${
                has ? esc(p.name) : '?'
              }</div>`;
            })
            .join('')}
          ${Array.from({ length: m.goldenBolts }, (_, i) => {
            const filled = i < prog.bolts;
            return `<div class="part keystone ${filled ? 'owned epic' : ''}" title="Keystone slot">${filled ? '🔩' : '·'}</div>`;
          }).join('')}
        </div>
      </div>`);

    if (!complete) break; // Only the current album is expanded; the rest stay closed.
  }

  // §8 Free Toolbox: the daily gift ritual, from the workshop shelf.
  parts.push(`
    <div class="sign">
      <h2>Toolbox shelf</h2>
      <p class="muted">One free tool a day, on the house.</p>
      <div style="margin-top:8px"><button class="btn rv" data-rv="free_toolbox">Open the toolbox</button></div>
    </div>`);

  root.innerHTML = parts.join('');

  root.querySelectorAll<HTMLButtonElement>('[data-favour]').forEach((b) =>
    b.addEventListener('click', () => actions.chooseMachine(b.dataset.favour!)),
  );
  root.querySelectorAll<HTMLButtonElement>('[data-mount]').forEach((b) =>
    b.addEventListener('click', () => actions.mountBolts(b.dataset.mount!)),
  );
  root.querySelector<HTMLButtonElement>('[data-rv="free_toolbox"]')?.addEventListener('click', () => {
    void actions.watchRv('free_toolbox', 'Free Toolbox');
  });
}
