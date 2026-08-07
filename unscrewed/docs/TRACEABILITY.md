# Traceability

Every section of the GDD, and where it lives in the code. Sections marked
*document only* are design work with no runtime surface — team plans, roadmaps,
market reasoning — and are not defects.

| GDD section | Where it lives | State |
|---|---|---|
| **§1** Game Overview — core loop | `sim/boardSim.ts` (the four rules), `client/main.ts` (the beat timeline) | Implemented |
| **§2** Psychology Analysis | See the table below | Implemented |
| **§3** Complete Gameplay Loop | `client/main.ts` board lifecycle; `content/ftueBoards.ts` install → first win | Implemented |
| **§4** Progression System | `game/progression.ts` (phases, unlock schedule with rationale), `sim/boardForge.ts` (`shapeForLevel`) | Implemented |
| **§5** Economy Design | `game/economy.ts` — currencies, booster pricing with brass top-up, daily/weekly tables, balance rails | Implemented as data + rules |
| **§6** Level Design Philosophy | `sim/boardForge.ts`, `sim/solver.ts`, `content/levelBank.ts`, `tools/validateBank.ts` | Implemented, incl. the validation pipeline |
| **§7** Retention System | `game/save.ts` (streak + Grease Day), `game/economy.ts` (login arc, pass), `client/screens/events.ts` | Implemented; push copy is document only |
| **§8** Monetization Plan | `game/adOrchestrator.ts` — RV placements, interstitial never-zones, IAP catalogue, anti-dark-pattern rules | Rules implemented; no real networks or purchase path |
| **§9** LiveOps Roadmap | `client/screens/events.ts` — the five event frameworks and the weekly cadence | Frameworks implemented; calendar is document only |
| **§10** Meta Game | `content/machines.ts`, `game/crates.ts`, `client/screens/workshop.ts` | Implemented |
| **§11** Social Features | — | Document only (league, friends, replay sharing) |
| **§12** Visual Direction | `client/renderer.ts`, `content/palette.ts`, `client/style.css` | Implemented |
| **§13** Audio Design | `client/audio.ts` (synthesised), `client/haptics.ts` | Implemented |
| **§14** UX Design | `index.html` (bottom rail), `client/screens/profile.ts` (accessibility), `content/ftueBoards.ts` (tutorial flow) | Implemented; offline sync is modelled not wired |
| **§15** Technical Scope | `sim/` ↔ `client/` split; `game/save.ts` data models and conflict merge | Architecture implemented; engine differs — see DECISIONS §8 |
| **§16** Analytics Plan | `game/analytics.ts` — typed event taxonomy, KPI targets, difficulty watchlist | Implemented against an in-memory sink |
| **§17** A/B Testing Ideas | Referenced at each affected constant (e.g. tray size, interstitial cooldown) | Document only; hooks noted in code |
| **§18** Expansion Ideas | — | Document only |
| **§19** Risks | Mitigations implemented where they are code: solver guarantees, fail-rate governor thresholds, ad caps, pity timers | Partially implemented |
| **§20** Production Roadmap | — | Document only |

---

## §2 Psychology → mechanic → code

§2's own principle-to-mechanic map, with the third column filled in. The GDD's
claim is that "every principle is implemented in a screw, a plate, a bar, or a
machine — never as an abstract system"; this is the audit of that claim.

| Principle | Concrete expression | Code |
|---|---|---|
| Zeigarnik | Last-screws-visible layouts; mid-board resume + count | `boardSim.snapshot/restore`; `main.ts` resume card naming the literal count |
| Completion Bias | Nested closures: slot → bar → plate → board → part → machine | The `SimEvent` union — each closure is its own event with its own sound |
| Flow | 60–90s boards, feedback inside 100 ms, banded win rates | `main.ts` taps resolve synchronously; `boardForge` band tuning |
| Loss Aversion | Tray at 4/5 warning; save-me rescue | `boardSim.isTrayWarning`, `overflow_pending`, `acceptSaveMe` |
| Variable Rewards | Mystery screws, gilded plates, weighted crates | `ScrewType.mystery`, `shouldBoardBeGilded`, `openCrate` |
| Goal Gradient | 2/3 bars, screw countdown, 10/12 albums | HUD counters; `albumProgress` |
| Endowed Progress | Albums start at 1/12; bars pre-seeded from the tray | `openNextBar` drains matching tray screws on open |
| Curiosity Gap | Occluded layers; tarp-covered next machine | Renderer draws layers bottom-up so higher plates occlude; workshop tarp card |
| Peak-End | Final-screw slow-mo; calm "Next" vs glowing "Workshop"; no ads on peaks | `renderer.playSlowMo`; `.btn.calm` / `.btn.glow`; interstitial never-zones |
| Collection | Machine albums with sets, rarity, living dioramas | `content/machines.ts`, `screens/workshop.ts` |
| SDT | Clean Clear stamps, par times, optional boosters, machine choice | `isCleanClear`, `parTimeS`, `chooseMachine` |
| FOMO (honest) | Cadenced events that always return | `EVENTS[].returns` is a required field — an event cannot be defined without saying when it comes back |
| Habit | 5:00 reset, first-win anchor, Grease Day forgiveness | `rolloverIfNewDay`, `firstWinClaimedDay`, `tickStreak` |
| Reward Prediction | Crate wobble, pity wrench meter, glinting gilded plates | `.crate` wobble animation; workshop pity meter; `drawPlate` gilded sweep |
| Intrinsic Protection | Flat gear rewards, no auto-clear product, play-first routing | `WIN_GEARS` flat per band; no such SKU exists in `IAP_CATALOG` |

---

## §2's Ethical Line, item by item

The GDD closes §2 with a list of concrete commitments. Each one, and whether the
code keeps it:

| Commitment | Kept by |
|---|---|
| No energy system, no punishment for leaving mid-board | No energy exists anywhere in `economy.ts`; `snapshotBoard` preserves state exactly |
| Failure costs time only — never streaks or currency | `onLose` touches neither the wallet nor `streak` |
| All crate odds published in-game | `publishedOdds()` renders from `CRATE_ODDS`, the same table `rollOne` uses |
| No countdown under 24h on real-money purchases | `MIN_OFFER_WINDOW_HOURS = 24`, asserted in tests |
| Spend-pacing notice at $19.99/day, self-serve limits | `SPEND_PACING_NOTICE_USD_PER_DAY`; surfaced on the shop screen |
| Save-me offered once per board, never chained | `perBoardCap: 1` on the placement; reset only by `onBoardStart` |
| Quiet hours on notifications, on by default | `DEFAULT_SETTINGS.quietHours = true` |
| Ad-free purchase is permanent and honest | `no_ads` SKU; `shouldShowInterstitial` returns `no_ads_owner` first |
