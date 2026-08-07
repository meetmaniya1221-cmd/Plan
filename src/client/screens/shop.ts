/**
 * Shop (GDD §8 "Monetization Plan").
 *
 * The catalogue is display-only in this build — no purchase path is wired.
 * What *is* wired is the fairness surface, because §8's anti-dark-pattern
 * commitments are only real if the player can see them: every guardrail is
 * printed next to the item it constrains, the brass ladder shows its own
 * value-per-dollar so the rungs can't lie, and the crate odds are rendered from
 * the same table the crate rolls against.
 */

import { BOOSTERS, quoteBooster, type BoosterId } from '../../game/economy.js';
import { IAP_CATALOG, MIN_OFFER_WINDOW_HOURS } from '../../game/adOrchestrator.js';
import { publishedOdds } from '../../game/crates.js';
import { isUnlocked } from '../../game/progression.js';
import { esc, type Actions } from '../appTypes.js';

export function renderShop(root: HTMLElement, actions: Actions): void {
  const save = actions.save();

  const boosterRows = (Object.keys(BOOSTERS) as BoosterId[])
    .filter((id) => save.levelIdx >= BOOSTERS[id].unlockLevel)
    .map((id) => {
      const b = BOOSTERS[id];
      const quote = quoteBooster(b, save.wallet);
      const owned = save.boosters[id];
      return `
        <div class="row">
          <span class="k"><b>${esc(b.name)}</b> · ${esc(b.effect)}<br />
            <span class="muted">You have ${owned}</span></span>
          <button class="btn" data-buy="${id}" ${quote ? '' : 'disabled'}>
            ${quote ? esc(quote.line) : `${b.gearPrice} gears`}
          </button>
        </div>`;
    })
    .join('');

  const lockedBoosters = (Object.keys(BOOSTERS) as BoosterId[]).filter((id) => save.levelIdx < BOOSTERS[id].unlockLevel);

  root.innerHTML = `
    <div class="sign">
      <h2>Tool rack</h2>
      <p class="muted">Boosters are always optional. Every board in the game is winnable
        without one — the solver checks that before a board ships.</p>
      ${boosterRows || '<p class="muted">Nothing unlocked yet. Keep going.</p>'}
      ${
        lockedBoosters.length
          ? `<p class="muted" style="margin-top:8px">Still to come: ${lockedBoosters
              .map((id) => `${esc(BOOSTERS[id].name)} (board ${BOOSTERS[id].unlockLevel})`)
              .join(', ')}</p>`
          : ''
      }
    </div>

    <div class="sign">
      <h2>Crate odds</h2>
      ${publishedOdds()
        .map((o) => `<div class="row"><span class="k">${esc(o.label)}</span><span class="v">${esc(o.pct)}</span></div>`)
        .join('')}
      <p class="muted">Published, and the same numbers the crate actually rolls against.
        The pity counter is on the Workshop screen.</p>
    </div>

    <div class="sign">
      <h2>Store</h2>
      ${IAP_CATALOG.filter((i) => !i.sku.startsWith('brass_'))
        .filter((i) => i.sku !== 'starter_kit' || (save.levelIdx >= 12 && save.stats.lifetimeBoardsFailed > 0))
        .filter((i) => i.sku !== 'restoration_pass' || isUnlocked('restorationPass', save.levelIdx))
        .map(
          (i) => `
        <div class="row">
          <span class="k"><b>${esc(i.name)}</b> · $${i.usd.toFixed(2)}<br />
            <span class="muted">${esc(i.contents)}</span><br />
            <span class="muted">${esc(i.guardrail)}</span></span>
          <button class="btn" disabled>Demo</button>
        </div>`,
        )
        .join('')}
    </div>

    <div class="sign">
      <h2>Brass ladder</h2>
      ${IAP_CATALOG.filter((i) => i.sku.startsWith('brass_'))
        .map((i) => {
          const amount = Number(i.contents.replace(/[^\d]/g, ''));
          return `<div class="row">
            <span class="k">${esc(i.name)} · ${esc(i.contents)}</span>
            <span class="v">$${i.usd.toFixed(2)} <span class="muted">(${Math.round(amount / i.usd)}/$)</span></span>
          </div>`;
        })
        .join('')}
      <p class="muted">Value per dollar rises the whole way up, and it's printed here so you can check.</p>
    </div>

    <div class="sign">
      <h2>How we behave</h2>
      <p>· No fake discounts. Every "was" price was a real standing price for at least 14 days.</p>
      <p>· No countdown shorter than ${MIN_OFFER_WINDOW_HOURS} hours on anything costing real money.</p>
      <p>· No board is made unwinnable to sell you a way out. Solver-verified, every one.</p>
      <p>· Save-me is only offered when the rescue actually saves the board.</p>
      <p>· Spend-pacing notice at $19.99 a day, and purchase limits you set yourself in Profile.</p>
      <p>· No energy. No lives. Leaving mid-board costs you nothing.</p>
    </div>`;

  root.querySelectorAll<HTMLButtonElement>('[data-buy]').forEach((b) =>
    b.addEventListener('click', () => actions.buyBooster(b.dataset.buy as BoosterId)),
  );
}
