/**
 * Profile (GDD §14 "Accessibility" + §2 "Competence, Autonomy & Mastery").
 *
 * Two things live here. The accessibility controls, all of which are real:
 * haptic levels, reduced motion, pattern boost on top of the engraved head
 * shapes, font scaling, and a left/right rail flip. And the mastery surface —
 * lifetime screws freed, clean clears, fastest board — because §2 asks for
 * mastery to be made visible "not through bigger numbers on the same buttons".
 *
 * The analytics tail at the bottom is a development affordance: it renders the
 * §16 taxonomy as it is actually emitted, which is the cheapest way to keep the
 * event contract honest.
 */

import { analytics, KPI_TARGETS } from '../../game/analytics.js';
import { PHASES, phaseForLevel, UNLOCKS } from '../../game/progression.js';
import { esc, type Actions } from '../appTypes.js';

export function renderProfile(root: HTMLElement, actions: Actions): void {
  const save = actions.save();
  const s = save.stats;
  const phase = phaseForLevel(save.levelIdx);
  const next = UNLOCKS.find((u) => u.level > save.levelIdx);

  root.innerHTML = `
    <div class="sign">
      <h2>Certified Tinkerer</h2>
      <div class="row"><span class="k">Board</span><span class="v">${save.levelIdx}</span></div>
      <div class="row"><span class="k">Phase</span><span class="v">${esc(phase.phase)}</span></div>
      <div class="row"><span class="k">Screws freed</span><span class="v">${s.lifetimeScrewsFreed}</span></div>
      <div class="row"><span class="k">Boards cleared</span><span class="v">${s.lifetimeBoardsWon}</span></div>
      <div class="row"><span class="k">Clean Clears</span><span class="v">${s.cleanClears}</span></div>
      <div class="row"><span class="k">Fastest board</span><span class="v">${
        s.fastestBoardS === null ? '—' : `${s.fastestBoardS.toFixed(1)}s`
      }</span></div>
      <div class="row"><span class="k">Workbench Streak</span><span class="v">${save.streak.count} (best ${save.streak.best})</span></div>
      ${next ? `<p class="muted" style="margin-top:8px">Next unlock: ${esc(next.name)} at board ${next.level} — ${esc(next.why)}</p>` : ''}
    </div>

    <div class="sign">
      <h2>Settings</h2>
      <label class="toggle"><span>Music</span><input type="checkbox" data-set="music" ${save.settings.music ? 'checked' : ''} /></label>
      <label class="toggle"><span>Sound effects</span><input type="checkbox" data-set="sfx" ${save.settings.sfx ? 'checked' : ''} /></label>
      <div class="row">
        <span class="k">Haptics</span>
        <span class="v">
          <select data-set="haptics">
            ${[0, 1, 2, 3].map((v) => `<option value="${v}" ${save.settings.haptics === v ? 'selected' : ''}>${['Off', 'Light', 'Normal', 'Strong'][v]}</option>`).join('')}
          </select>
        </span>
      </div>
      <label class="toggle"><span>Reduced motion</span><input type="checkbox" data-set="reducedMotion" ${save.settings.reducedMotion ? 'checked' : ''} /></label>
      <label class="toggle"><span>Pattern boost (colourblind)</span><input type="checkbox" data-set="patternBoost" ${save.settings.patternBoost ? 'checked' : ''} /></label>
      <label class="toggle"><span>Left-handed rail</span><input type="checkbox" data-set="leftHanded" ${save.settings.leftHanded ? 'checked' : ''} /></label>
      <div class="row">
        <span class="k">Text size</span>
        <span class="v"><input type="range" min="100" max="200" step="10" value="${save.settings.fontScale}" data-set="fontScale" /> ${save.settings.fontScale}%</span>
      </div>
      <p class="muted">Every screw colour also carries its own engraved head shape — slot, cross,
        hex, square, torx, tri, ring, dot — and the same shape appears on its bar slot.
        Colour is never the only channel.</p>
    </div>

    <div class="sign">
      <h2>Notifications</h2>
      <label class="toggle"><span>Push notifications</span><input type="checkbox" data-set="pushOptIn" ${save.settings.pushOptIn ? 'checked' : ''} /></label>
      <label class="toggle"><span>Quiet hours (22:00–09:00)</span><input type="checkbox" data-set="quietHours" ${save.settings.quietHours ? 'checked' : ''} /></label>
      <p class="muted">Two a day, maximum. Any category you ignore five times in a row
        mutes itself.</p>
    </div>

    <div class="sign">
      <h2>Phases</h2>
      ${PHASES.map(
        (p) =>
          `<div class="row"><span class="k">${esc(p.phase)} · boards ${p.from}–${p.to === Infinity ? '∞' : p.to}</span>
           <span class="v">${Math.round(p.targetWinRate[0] * 100)}–${Math.round(p.targetWinRate[1] * 100)}% wins</span></div>`,
      ).join('')}
    </div>

    <div class="sign">
      <h2>KPI targets</h2>
      ${KPI_TARGETS.map(
        (k) =>
          `<div class="row"><span class="k">${esc(k.kpi)}</span><span class="v">${k.min}–${k.max}${k.unit === '%' ? '%' : ''}</span></div>`,
      ).join('')}
    </div>

    <div class="sign">
      <h2>Analytics tail</h2>
      <p class="muted">The §16 taxonomy, as emitted this session.</p>
      ${[...analytics.recent(14)]
        .reverse()
        .map((e) => `<div class="row"><span class="k">${esc(e.event.name)}</span><span class="v muted">${esc(JSON.stringify(e.event).slice(0, 60))}</span></div>`)
        .join('') || '<p class="muted">Nothing yet.</p>'}
    </div>`;

  root.querySelectorAll<HTMLInputElement | HTMLSelectElement>('[data-set]').forEach((el) => {
    el.addEventListener('change', () => {
      const key = el.dataset.set as keyof typeof save.settings;
      const settings = save.settings as unknown as Record<string, unknown>;
      if (el instanceof HTMLInputElement && el.type === 'checkbox') settings[key] = el.checked;
      else if (el instanceof HTMLInputElement && el.type === 'range') settings[key] = Number(el.value);
      else settings[key] = Number((el as HTMLSelectElement).value);
      actions.persistNow();
      actions.refresh();
    });
  });
}
