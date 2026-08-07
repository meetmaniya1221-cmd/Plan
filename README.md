# Unscrewed!

*Tap to free a screw, watch the plate clatter away, and rebuild a forgotten workshop one golden bolt at a time.*

A playable implementation of the **Unscrewed!** game design document — a hybrid-casual
unscrew / pin-board puzzle about restoring order to beautiful old machines.

The full design doc lives at [`docs/GDD.md`](docs/GDD.md). This repository is that
document executed: the board simulation, the solver bot, the level pipeline, the
economy, the meta progression and a playable client, each traceable back to the
section of the GDD it comes from.

```bash
npm install
npm run dev        # play it
npm test           # 212 tests
npm run forge      # validate the level bank with the solver bot
npm run qa         # drive the real build in a browser and try to break it
```

---

## What's here

| | |
|---|---|
| **Playable** | Full core loop in the browser — boards, bars, tray, save-me, boosters, crates, workshop albums, five machines, events, shop, accessibility settings |
| **Simulated** | Deterministic grip-graph board sim; solver bot proving zero-booster solvability; Monte-Carlo fail-rate model; procedural level pipeline tuned per band |
| **Modelled** | Economy tables, unlock schedule, ad orchestration rules, analytics taxonomy, KPI targets — as typed data with the rules enforced in code and asserted in tests |
| **Not here** | Real ad networks, real IAP, backend/cloud save, Unity 6 / native builds, art and audio assets (all audio is synthesised) |

The GDD specifies Unity 6 with URP for iOS/Android (§15). This is a TypeScript +
Canvas implementation, which trades the native target for something that runs
anywhere and keeps the simulation honest and testable. Everything above the
renderer — the sim, the solver, the forge, the economy — is engine-agnostic and
ports directly.

---

## The idea, in one board

A stack of layered wood, steel and glass plates pinned together by coloured screws.

1. **Tap a screw.** It spins out and flies into a matching-colour collector bar.
2. **Fill three slots** and the bar packs away with a clank; the next colour slides in.
3. **A plate whose last screw leaves falls**, revealing the layer underneath — and
   screws that were blocked a moment ago.
4. **A screw with no matching bar open waits in the parts tray.** The tray has five
   holes. Overflow it and the board jams.

The tension is not reflexes, it's order. Every board is a 60–90 second planning
puzzle disguised as idle fidgeting.

---

## Architecture

```
src/
  sim/            deterministic core — no DOM, no timers, no randomness
    types.ts        BoardDef, ScrewDef, PlateDef, the event union
    boardSim.ts     the grip graph: occlusion, support, routing, glass
    solver.ts       solvability search + Monte-Carlo fail-rate model
    boardForge.ts   procedural level generation, tuned to a band
    rng.ts          seeded PRNG so content is reproducible

  content/        the game's data
    ftueBoards.ts   boards 1–5, authored by hand (§14)
    levelBank.ts    the §6 wave sequencer + on-demand forging
    machines.ts     the five workshop albums (§10)
    palette.ts      the §12 colour bible

  game/           rules with no pixels
    economy.ts      currencies, boosters, reward tables (§5)
    crates.ts       drop odds, pity, duplicates (§10)
    progression.ts  phases and the unlock schedule (§4)
    adOrchestrator.ts  RV placements, interstitial never-zones (§8)
    analytics.ts    the §16 event taxonomy, typed
    save.ts         PlayerSave, streak forgiveness, conflict merge (§15)

  client/         presentation only, strictly downstream of the sim
    renderer.ts     canvas board, animation, hit testing
    ease.ts         the animation curves, in one place
    audio.ts        WebAudio synthesis — every sound in §13, no samples
    haptics.ts      haptics mirroring the SFX 1:1
    main.ts         board lifecycle, HUD, cards
    screens/        workshop, events, shop, profile

  tools/
    validateBank.ts the Board Forge validation CLI
    smoke.mjs       browser end-to-end playthrough
    qa.mjs          the hostile pass — input abuse, interrupts, frame budget
```

### The unscrew

The game has one verb, so it gets three beats rather than one (§12):

| beat | | |
|---|---|---|
| **bite** | 70 ms | The head counter-turns an eighth and sinks. Resistance before release. |
| **spin** | 330 ms | 3.5 turns easing out, unthreading upward toward the camera. Five ratchet ticks land here. |
| **fly** | 320 ms | It lets go, tumbles, and arcs into its slot — which recoils on impact. |

The plate underneath is *held on screen* by the presentation layer until the
screw is clear, even though the simulation removed it the instant its last screw
was freed. Then it sags — it is no longer pinned — and only then lets go, on
§12's authored-then-physics blend: 0.2s of authored motion pushing it clear of
the stack silhouette, and only after that does gravity take over. Falling
straight down from frame one is what makes plates clip through the layers they
are supposed to be revealing.

### Performance

`npm run qa` samples the render loop's own frame timings while playing a
45-screw board:

```
frame ms  p50=1.10  p95=1.60  max=3.50
```

Against a 16.7 ms budget for 60 fps. The board's per-frame work is bounded:
plate footprints, layer buckets and screw→plate lookups are computed once per
board, not rebuilt every frame.

### The one architectural rule

**The simulation never knows the presentation exists.** GDD §15 asks for a
"simulation/presentation split: the board is a deterministic grip-graph
simulation; falling plates are presentation-only rigidbodies spawned after the
sim removes them — game state can never be corrupted by physics wobble."

That split is what makes everything else possible. `BoardSim` has no DOM, no
timers and no randomness, so the *same* code runs on the phone, inside a unit
test, and inside the solver bot playing a board four hundred times. Solvability
validation means something precisely because the thing being validated is the
thing that ships.

### Board Forge

Boards are built *from a solution*:

1. Lay out plates and screw sockets — pure geometry, no colours.
2. Walk a legal free order through that geometry.
3. Chunk it into threes, paint each chunk a colour, emit the bar queue in chunk
   order. The board is now perfectly solvable with a tray that never fills — and
   completely boring.
4. **Scramble.** Swapping colours between chunks, and swapping bars in the queue,
   is what forces screws into the tray. Scramble count is a single monotone
   difficulty dial.
5. Validate: structure → zero-booster solve → Monte-Carlo fail rate. Bisect the
   dial for the scramble that lands the board in its band.

Because step 3 guarantees a solvable starting point, step 5 almost never rejects
— it tunes.

```
$ npm run forge -- --from 1 --to 120 --trials 300

Boards validated      120
Unsolvable / broken   0
Out of band           2  → L36 4.7%, L48 18.0%
Plays itself          0
  easy      n= 78  mean fail  0.0%  target  0–3%
  medium    n= 30  mean fail  9.1%  target  8–12%
  hard      n=  9  mean fail 20.1%  target 18–25%
  showcase  n=  3  mean fail 27.7%  target 22–30%
```

Every band mean sits on its §6 target. The two stragglers are reported for a
designer pass rather than silently retried — which is exactly the process §6
describes ("out-of-band boards hot-swapped to authored variants within 48h").

---

## Commitments enforced in code

The GDD makes promises in prose. These are the ones the code actually keeps,
each with a test that fails if it stops being true:

- **Every board is winnable without spending.** The solver proves a zero-booster
  line before a board can enter the bank (§8 anti-dark-pattern #2).
- **Save-me is only offered when the rescue is real.** The client forks the live
  sim, grants the extra tray hole, and asks the solver whether a win still
  exists — before the ad is allowed to appear (§8 #5).
- **Crate odds are published from the table they roll against**, so the printed
  numbers cannot drift from the real ones (§8 #6).
- **Interstitials never run** after a fail, on the first board of a session,
  below level 16, after a machine completes, on an event final, in Night Shift's
  last ten minutes, within 3s of a rewarded video, or for a No-Ads owner (§8).
- **No energy, no lives.** Failing costs 1–3 minutes and nothing else — no
  streak damage, no currency loss (§5).
- **The streak forgives.** One missed day per rolling seven is absorbed
  automatically, a second pauses rather than resets, and your best is never
  erased (§7 "Grease Day").
- **Colour is never the only channel.** All eight screw colours carry a distinct
  engraved head shape, mirrored on the bar slots (§14).
- **Quitting mid-board costs nothing.** State is snapshotted exactly and the
  resume screen names the literal remaining screw count (§2 Zeigarnik).

---

## Where the GDD contradicted itself

Two places needed a call, both documented in
[`docs/DECISIONS.md`](docs/DECISIONS.md) with the reasoning:

- **§6 starts medium boards at level 16; §4's phase table wants a ~98% win rate
  through level 20.** §4 wins — at 12–15 screws a board physically cannot reach
  an 8–12% fail rate without being unfair rather than interesting.
- **§4 gates 4-bar boards at level 80; §6 makes every chapter finale a showcase,
  and level 80 is one.** Both ship: a fourth bar is *headroom*, not a threat, so
  debuting it on the chapter-2 showcase is a gift. Boards 81–82 still teach it.

---

## Testing

```bash
npm test          # 189 tests across sim, forge, sequencer, economy, meta
npm run typecheck
npm run forge     # solver validation over a level range
npm run smoke     # real browser, real taps, plays three boards
```

The board simulation tests are written against the four rules the sim is built
from — occlusion, support, routing, glass — rather than against implementation
details, so they document the game as much as they check it.

---

## Licence

MIT. See [`LICENSE`](LICENSE).
