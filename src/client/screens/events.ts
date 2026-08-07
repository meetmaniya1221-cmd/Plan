/**
 * Events (GDD §9 "LiveOps Roadmap").
 *
 * The weekly rhythm is the product: Rust Rush every Friday, the Bolt Hunt on
 * alternating midweeks, Night Shift daily. §2's FOMO stance is honest FOMO —
 * every event is pre-announced and every one of them returns on a stated
 * cadence, so the screen always says when it comes back, never just when it
 * ends.
 *
 * All five event frameworks are data-driven (§9 "Future Expansion Hooks"), so
 * a new mutator ships as config, not as a client release.
 */

import { esc, type Actions } from '../appTypes.js';

export interface EventDef {
  readonly id: string;
  readonly name: string;
  readonly slot: string;
  readonly cadence: string;
  readonly blurb: string;
  readonly returns: string;
  readonly framework: 'ladder' | 'meter' | 'community' | 'window' | 'mutator';
  readonly days: readonly number[];
  readonly hours?: readonly [number, number];
}

/** §9 "Weekly Cadence" and the event slot table from §7. */
export const EVENTS: readonly EventDef[] = [
  {
    id: 'rust_rush',
    name: 'Rust Rush',
    slot: 'Fri–Sun',
    cadence: 'Weekly',
    blurb: 'Speed-unscrew ladder. 30 rungs of par-time boards; the Oil Tin trophy sits at rung 20.',
    returns: 'Rust Rush returns every Friday.',
    framework: 'ladder',
    days: [5, 6, 0],
  },
  {
    id: 'bolt_hunt',
    name: 'Golden Bolt Hunt',
    slot: 'Tue–Wed, alternating weeks',
    cadence: 'Biweekly',
    blurb: 'Bolts hidden in standard boards. Fill the 20-bolt meter for a keystone cache.',
    returns: 'Back in two weeks, double-meter edition.',
    framework: 'meter',
    days: [2, 3],
  },
  {
    id: 'marathon',
    name: 'Machine Marathon',
    slot: 'Last weekend of the month',
    cadence: 'Monthly',
    blurb: 'Community restoration of Steam Locomotive No. 9. Donate 40 parts for the contributor plaque and 60 brass.',
    returns: 'The locomotive waits until next month.',
    framework: 'community',
    days: [6, 0],
  },
  {
    id: 'night_shift',
    name: 'Night Shift',
    slot: '19:00–22:00 local, daily',
    cadence: 'Daily',
    blurb: 'Every board pays double machine parts.',
    returns: 'Every evening, all year.',
    framework: 'window',
    days: [0, 1, 2, 3, 4, 5, 6],
    hours: [19, 22],
  },
  {
    id: 'blueprint_bounty',
    name: 'Blueprint Bounty',
    slot: 'Rotating 24h, twice a week',
    cadence: '2×/week',
    blurb: 'Three mutator boards: all-mystery, rust-storm, glass-floor.',
    returns: 'Next rotation in a couple of days.',
    framework: 'mutator',
    days: [1, 4],
  },
];

export function isEventLive(e: EventDef, now = new Date()): boolean {
  if (!e.days.includes(now.getDay())) return false;
  if (e.hours) {
    const h = now.getHours();
    return h >= e.hours[0] && h < e.hours[1];
  }
  return true;
}

/** §8 never-zone: no interstitial in the last 10 minutes of Night Shift. */
export function inNightShiftTail(now = new Date()): boolean {
  const ns = EVENTS.find((e) => e.id === 'night_shift')!;
  if (!isEventLive(ns, now)) return false;
  return now.getHours() === ns.hours![1] - 1 && now.getMinutes() >= 50;
}

export function renderEvents(root: HTMLElement, actions: Actions): void {
  const save = actions.save();
  const now = new Date();
  const live = EVENTS.filter((e) => isEventLive(e, now));
  const soon = EVENTS.filter((e) => !isEventLive(e, now));

  const card = (e: EventDef, isLive: boolean): string => `
    <div class="sign">
      <h2>${esc(e.name)}${isLive ? ' — on now' : ''}</h2>
      <p class="muted">${esc(e.slot)} · ${esc(e.cadence)}</p>
      <p>${esc(e.blurb)}</p>
      <p class="muted">${esc(e.returns)}</p>
    </div>`;

  root.innerHTML = `
    <div class="sign">
      <h2>The week on the bench</h2>
      <p class="muted">Everything here is free to enter, and everything here comes back.
        Miss one, catch the next.</p>
      <div class="chips">
        ${EVENTS.map((e) => `<span class="chip ${isEventLive(e, now) ? 'gold' : ''}">${esc(e.name)}</span>`).join('')}
      </div>
    </div>
    ${live.map((e) => card(e, true)).join('')}
    ${soon.map((e) => card(e, false)).join('')}
    <div class="sign">
      <h2>Restoration Pass — Age of Brass</h2>
      <p class="muted">28-day season · 30 tiers · 45 stamps a tier</p>
      <div class="meter"><i style="width:${Math.min(100, (save.wallet.stamps / (30 * 45)) * 100).toFixed(1)}%"></i></div>
      <div class="row"><span class="k">Blueprint stamps</span><span class="v">${save.wallet.stamps}</span></div>
      <p class="muted">Tier 1 is already yours. The free track finishes around day 26 of normal play —
        it's a lean-in, not a wall.</p>
      <div style="margin-top:8px"><button class="btn rv" data-rv="pass_stamps">+5 stamps</button></div>
    </div>`;

  root.querySelector<HTMLButtonElement>('[data-rv="pass_stamps"]')?.addEventListener('click', () => {
    void actions.watchRv('pass_stamps', '+5 Blueprint Stamps');
  });
}
