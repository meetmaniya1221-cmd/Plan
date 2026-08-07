# Decisions

Where the design document was ambiguous, silent, or in tension with itself, and
what was decided instead. Each entry names the sections involved, the call, and
the reasoning — so a later change is an argument with a position rather than a
guess about what someone meant.

---

## 1. Medium boards start at level 21, not 16

**Tension.** §6 says medium boards are "~30% of boards from level 16" with a
target fail rate of 8–12%. §4's phase table says the beginner phase runs levels
1–20 at "~98% win rate" — a 2% fail rate.

**Call.** §4 wins. Medium starts at level 21.

**Why.** §4 makes the more specific claim, and the shape data agrees with it. A
level-16 board is 12–15 screws across 4 colours with a 5-hole tray. The
generator can reach 8–12% fail there only by scrambling the bar queue so hard
that the board stops being a planning puzzle and becomes a coin flip about which
colour opens next. That is a board that is *unfair*, not one that is
*interesting*, and §6's own banding table describes medium as "one real planning
decision" — which needs enough board to make a decision in.

Level 21 is also exactly where §4 says the intermediate phase begins ("planning
consciously"), so the two sections agree once §6's level number is read as
approximate rather than exact.

**Where.** `content/levelBank.ts`, `planForLevel`.

---

## 2. Level 80 is a showcase board *and* the 4-bar debut

**Tension.** §4 gates "4-bar wide boards" at level 80. §6 makes every chapter
finale a showcase board at 22–30% first-attempt fail, and level 80 is the
chapter-2 finale. §6 also requires a mechanic's first three boards to run at ≤5%
fail. All three cannot hold at once.

**Call.** Level 80 is a showcase with four bars. Boards 81–82 remain easy
teaching boards.

**Why.** The conflict is only apparent. A fourth collector bar is *headroom* —
one more colour has a home at any moment, so the tray fills more slowly. It is
the only "new mechanic" in the game that makes boards easier. Debuting it on the
chapter finale reads as a gift arriving exactly when the board gets bigger,
which is a better beat than introducing it on a quiet board and then immediately
running a showcase without it.

The teaching-window rule still applies to every mechanic that is a *threat*
(rust, links, glass, mystery); those never collide with a chapter end.

**Where.** `content/levelBank.ts`, `planForLevel`.

---

## 3. Glass shattering ends the board

**Silence.** §1 and §6 describe "glass plates that crack if the order is wrong"
and call it the "order-consequence mechanic". Neither says what happens when one
breaks.

**Call.** Glass has two points of integrity. A plate landing on it cracks it —
visible, audible, and survivable. A second impact shatters it and the board is
lost.

**Why.** The alternatives are worse. Spilling the shattered plate's screws into
the tray cascades into an overflow that save-me cannot fix (save-me grants one
hole; a shatter can spill four screws), which would put the game in a state
where §8's "only offer the rescue when it's real" check has to decline — a
mechanic whose failure mode is *being told there is no way out* is not a good
mechanic. Destroying the screws outright is a free pass with no consequence.

Losing the board is the honest reading of "order consequence", and the crack at
integrity 1 is the same warning the tray gives at 4/5 — see it coming, then
either plan around it or don't. It also keeps glass in the same emotional family
as everything else in the game: high stakes, low cruelty, costs you 1–3 minutes
and nothing more.

**Where.** `sim/boardSim.ts`, `crackGlass`. The generator only places glass on
plates whose own screws are all reachable at t=0, so "clear the glass first" is
always an instruction the player can actually follow.

---

## 4. Solvability is judged with perfect information; fail rate is not

**Silence.** §6 requires "solver 100% solvability with zero-booster line". §2
introduces mystery screws, whose colour is hidden until they pop free. Whether
the solver is allowed to see through them is not stated.

**Call.** `solve()` searches with perfect information. `predictFailRate()`'s
player model is blindfolded to unrevealed colours.

**Why.** These answer different questions. Solvability asks *does a winning line
exist* — and a careful player can always defer a mystery screw until the tray
has room for any outcome, so a perfect-information line existing is exactly the
guarantee that the board is never a forced guess. Fail rate asks *how often will
a real person jam*, and a real person cannot see the colour. Letting the
fail-rate bot peek would systematically under-predict the difficulty of every
board with mystery screws on it — the boards where the prediction matters most.

**Where.** `sim/solver.ts`, the `perfectInfo` flag on `scoreMove`.

---

## 5. Board acceptance requires a second, independent measurement

**Silence.** §6 promises the solver bot "scores predicted fail rate within
±4pts" but does not say how a board is accepted.

**Call.** A board is accepted only when its fail rate lands inside a margin of
its band *and* survives a re-measure on an independent seed. Comparisons against
band boundaries use a 95% Wilson interval, not a point estimate.

**Why.** The fail rate is an estimate from a few hundred simulated players, not
a measurement. At 300 trials the standard error near 10% is about 1.7 points —
wider than half the medium band. Tuning a board until its estimate crosses into
the band and then shipping it on the strength of that same estimate is measuring
the seed, not the board: roughly half of edge-tuned boards re-measure out of
band. The margin plus the confirmation pass took the out-of-band rate over
levels 1–120 from 12% to under 2%.

This is also why the CLI reports intervals and flags a board only when its
interval clears the band entirely.

**Where.** `sim/boardForge.ts` (`settled`), `sim/solver.ts` (`wilsonInterval`,
`intervalOverlapsBand`).

---

## 6. Boards are forged on demand, not shipped as a bank

**Silence.** §6 describes a "launch bank: 600 boards" produced by two designers
and a solver. It does not say how they reach the client.

**Call.** Boards 1–5 are authored by hand and live in source. Everything above is
forged on demand from a deterministic seed (`unscrewed:L214`), cached per
session. `npm run forge` validates any range and can bake a report.

**Why.** A deterministic seed gives the same guarantee a shipped bank does —
board 214 is board 214 for every player and for the validation CLI — without a
megabyte of JSON in the repository, and it makes the content genuinely endless
in the way §3 "Endless Play" asks for. Forging a board takes 20–600ms, which is
inside the load beat between boards.

The FTUE is authored rather than generated because §14 gives each of the first
five boards exactly one job, and a 94% completion target is not something to
leave to a generator.

**Where.** `content/levelBank.ts`, `content/ftueBoards.ts`.

---

## 7. Win condition is "every screw off the board", not "tray empty"

**Silence.** §1 describes the board clearing when the stack is empty. It does not
say what happens to screws still sitting in the tray at that moment.

**Call.** The board is won when every screw has left the board. Tray leftovers
are drained cosmetically in the win sequence.

**Why.** The tray is a pressure mechanic, not a completion mechanic. Requiring an
empty tray would create positions where the board is visually clear but
unwinnable — every remaining bar needs three screws and there are no screws left
to fill them — which is a dead end with no player action available. The
generator guarantees each colour divides into whole bars, so a well-played board
ends with an empty tray anyway; the rule only matters for the ragged endings, and
there it should be forgiving.

**Where.** `sim/boardSim.ts`, `checkWin`.

---

## 8. TypeScript and Canvas instead of Unity 6

**Divergence.** §15 specifies Unity 6 LTS with URP, chosen for mobile ad
mediation, MMP SDKs, and Addressables.

**Call.** TypeScript + Canvas 2D, no runtime dependencies.

**Why.** §15's reasoning is entirely about the *commercial* stack — ad networks,
attribution, streamed content banks. None of that is present here, so none of it
is deciding anything. What is present is the part §15 calls the architecture: the
simulation/presentation split, the headless solver, the deterministic board
pipeline. Those are engine-agnostic, and keeping them in a language with a fast
test runner is what let the solver bot become a real gate rather than a diagram.

Everything under `src/sim`, `src/content` and `src/game` ports to C# almost
mechanically. Only `src/client` is throwaway.

**Where.** Everywhere; noted here so the divergence is a decision rather than an
omission.
