# Conveyor Kingdom — Game Design Document

*Build living production lines, hunt the bottleneck, then sell the whole company at its peak — and return tomorrow to an empire that ran the night shift without you.*

| Field | Value |
|---|---|
| Working Title | Conveyor Kingdom |
| Genre | Idle / Incremental Factory Tycoon |
| Platform | iOS 15+ / Android 8.0+ |
| Orientation | Portrait, one-thumb |
| Business Model | Free-to-play — rewarded video + IAP (no banners, no interstitials) |
| Target Avg. Session | 1–3 min check-ins (6–10/day) + 1–2 planning sessions (10–20 min) |
| Document Version | 1.0 |
| Date | August 2026 |

---

## 1. Game Overview

### Core Idea
Conveyor Kingdom is an idle factory tycoon where the production line is not a menu — it is a living, animated machine you can read at a glance. Ore carts rattle out of extractors, conveyors snake across the floor, smelters huff, assemblers stamp, and trucks roll away with finished goods. Every machine is individually upgradeable (speed, capacity, batch size), and the line only moves as fast as its slowest node. The core skill is bottleneck-hunting: find the choke point, fix it, watch throughput visibly surge, and feel the whole floor speed up under your thumb.

The fantasy is honest industrial competence. You are not decorating a factory; you are engineering one. Managers with names, faces, and skill quirks automate stations you used to tap. When a run matures, you take the company public — the IPO prestige — trading everything on the floor for permanent Investor Shares that multiply every future run. Then you rebuild, faster and smarter, across a Corporate Empire Map of five industries (Toys, Food, Electronics, Automotive, Aerospace), each adding one genuinely new production twist.

Why now: the idle genre's audience has matured into optimizers who resent fake progress and forced ads, yet the market leaders still lean on interstitials and opaque math. Conveyor Kingdom is built for the 2026 idle player: fully legible numbers, an all-rewarded ad model woven into the loop as the free player's premium currency, and offline earnings designed as a deliberate, dignified ritual — you *choose* to walk away, because returning is the best moment in the game.

### Target Audience
- **Demographics:** 18–40, slightly male-skewed (58/42), global English-first with strong DE/JP/KR/BR secondary; commuters and desk workers who check their phone at natural breaks.
- **Motivation profile:** optimizers and systems tinkerers — the "spreadsheet brain." They want legible math, compounding growth, and the pride of a system they engineered. They play incrementals for months when respected and uninstall on the first pay-to-win wall.
- **Player archetypes:**
  - *The Engineer* (core, ~45%): plays for the bottleneck puzzle; long planning sessions; loves ratio math.
  - *The Harvester* (~35%): plays for the check-in ritual and the vault moment; 8+ short sessions a day.
  - *The Collector* (~20%): plays for the manager roster, blueprint sets, and empire-map completion.
- **Comparable audiences:** players of incremental/idle tycoons, automation-sim hobbyists, strategy/tycoon community members (subreddit-literate, wiki-writing, guide-making). They arrive genre-fluent: the tutorial must respect that.

### Why People Will Love It
1. **The line is the UI.** Throughput is visible truth — no dashboard claims growth that the floor doesn't show. Legible compounding is the genre's deepest satisfaction, delivered without deception.
2. **Bottleneck-hunting is a real skill.** Every fix produces an observable surge within seconds — competence you can watch (Flow, Competence).
3. **Walking away is a move, not a failure.** Offline earnings to a cap turn absence into strategy; the return is a designed peak (Reward Prediction).
4. **The IPO makes loss feel like winning.** Selling your factory for permanent Investor Shares reframes the genre's reset as the smartest thing you'll do all week (Loss Aversion, reframed).
5. **Managers are people, not buffs.** Recruitable personalities with rarity tiers and quirky bonuses make automation collectible (Collection Psychology).
6. **Your layout is yours.** Conveyor routing and build order are player-authored; two players' Toy campuses never look alike (IKEA Effect, Autonomy).
7. **No ad ever interrupts.** Every ad is opt-in and pays premium value; the check-in habit is never taxed (trust → months-long retention).
8. **Five industries, five real twists.** Perishables, dual-input recipes, assembly sequencing, launch windows — the game keeps teaching new production grammar for months.

### Core Gameplay Loop (30–90 seconds)
```
        ┌────────────────────────────────────────────────────────┐
        │                    OPEN APP (cue)                      │
        └───────────────┬────────────────────────────────────────┘
                        ▼
   VAULT MOMENT ── coins flood, counter spins up (0–10 s)
                        ▼
   ×2 REWARDED CLAIM ── optional 30 s ad at emotional peak (10–40 s)
                        ▼
   SCAN THE FLOOR ── heat-tinted flow shows today's bottleneck (5–20 s)
                        ▼
   FIX & UPGRADE ── spend cash on the slowest node; watch surge (15–30 s)
                        ▼
   EXIT RITUAL ── queue research, note projected $/h, clock out (5–10 s)
                        ▼
        ┌────────────────────────────────────────────────────────┐
        │   CLOSE APP — offline accrual begins toward the cap    │
        └────────────────────────────────────────────────────────┘
```
**Beat-by-beat:** (1) The vault doors strain and burst — everything earned while away piles up physically, counter pitch rising. (2) At the exact peak, one button offers ×2 via rewarded video — the single most valuable ad placement in the game. (3) The floor view tints flow lines by saturation: red = starved or jammed; the bottleneck is findable in under five seconds. (4) One or two upgrades later, throughput visibly jumps; the generative factory soundtrack adds a layer. (5) The exit screen shows projected earnings per hour and time-to-cap — leaving becomes an informed, intentional act. The loop is complete in 90 seconds, satisfying alone, and compounding across 6–10 daily repetitions.

## 2. Psychology Analysis

The design leads with seven principles (Endowed Progress, Reward Prediction, reframed Loss Aversion, Goal Gradient, Collection, IKEA Effect, Flow), then supports them with the full stack. Every entry names the exact mechanic, screen, or moment that expresses it — and both the player benefit and the business benefit.

### Endowed Progress & Visible Compounding (lead)
The factory starts already alive: at first open, one extractor is running, the first truck sells within 60 seconds, and the IPO track shows 1/10 "Founder's Share" pre-filled. Players never start at zero — they inherit momentum and extend it. More important, all growth is *honest*: every multiplier decomposes on tap (base × machine tier × manager × shares × event), and the floor animation physically speeds up when numbers rise. Nothing is fake-inflated; players audit the math and find it true. *Player benefit:* growth feels earned and legible — the optimizer audience's core pleasure. *Business benefit:* honest compounding is the engine of W8 retention (our real north star); audited trust is why incremental players stay for months. Endowment reappears at every scale: new industries open with one starter line pre-built, and each IPO begins with share multipliers already humming.

### Reward Prediction & Offline Anticipation (lead)
Dopamine peaks at *anticipation*, not delivery — so the walk-away is designed as the game's largest anticipation engine. The exit screen states exactly what absence will produce ("~$4.2M/h while you're gone; vault caps in 6h 20m"), converting closing the app into placing a bet you know you'll win. The optional cap-reached push notification is the cue; the vault moment is the delivery — deliberately theatrical (straining doors, physical coin pile, rising pitch) so delivery matches the hours of low-grade anticipation. The ×2 rewarded offer lands precisely at that peak. *Player benefit:* absence has value; the game respects life. *Business benefit:* this loop generates 6–10 daily opens and our highest-converting ad placement (target ≥65% opt-in) without a single forced impression.

### Loss Aversion — Reframed by the IPO (lead)
Prestige resets are where idle games lose players: abandoning a built thing violates loss aversion. Conveyor Kingdom inverts the frame. The IPO screen leads with **what you keep** (Investor Shares, managers, blueprints, HQ levels) before what you sell, shows a projection curve ("back to this point in ~35 min, permanently +20% richer"), and celebrates the sale with confetti, a bell-ringing ceremony, and a framed "Company #3" certificate in HQ. The first IPO is guided at ~$1M valuation (day 2–3) so the lesson lands early: sacrifice-now-for-forever is the best trade on the board. *Player benefit:* the reset becomes the proudest moment, not the scariest. *Business benefit:* IPO cadence (every 1–3 days mid-game) is the retention skeleton; players who complete 3+ IPOs show the genre's strongest D30 cohorts.

### Goal Gradient Effect
Effort accelerates near a visible finish line. Every unlock in the game carries a progress bar that gets louder as it fills: the next line slot at 82%, the next industry gate ("Electronics at 120 Shares — you have 96"), the 100th-shipment product milestone, blueprint sets at 4/5. Near-complete bars pulse gently and surface in the exit screen. Upgrade costs are staged so the last 20% of any gate is reachable within one focused session. *Player benefit:* there is always a "so close" goal worth one more check-in. *Business benefit:* goal-gradient surfacing measurably lifts session count and drives the day-3 to day-7 bridge, our most fragile retention window.

### Collection Psychology
Two permanent collections survive every IPO: the **Manager Roster** (48 at launch across Common/Rare/Epic/Legendary, each with portrait, personality line, and industry affinity) and the **Blueprint Library** (24 sets of 4–6 parts; completing a set unlocks a product variant with a permanent +5% value bonus and a visible floor cosmetic). The Empire Map itself is the meta-collection: industries, campus completion stars, HQ trophies. Collections are progress that *cannot be lost*, which is exactly what a prestige game needs psychologically — a ratchet under the reset. *Player benefit:* nothing you love is ever taken away. *Business benefit:* collectors convert on recruit tickets and blueprint events; roster completion correlates with month-3+ tenure.

### IKEA Effect — "My Line"
Players route their own conveyors, choose build order, and solve bottlenecks their own way; layouts are savable as personal blueprints and re-deployable after IPOs. When a player screenshots their floor, it is recognizably *theirs*. We deliberately avoid auto-optimize buttons that would erase authorship (managers automate *operation*, never *design*). *Player benefit:* pride of engineering — the factory is a self-portrait in machinery. *Business benefit:* authored systems are abandoned far less readily than assigned ones; layout authorship is our organic-share engine (Factory Tour cards, section 11).

### Flow State — The Planning Session
Long sessions (10–20 min, 1–2 per day) are structured as a flow ladder: spot bottleneck → fix → observe surge → next bottleneck emerges. Clear goal, instant feedback, difficulty that scales with line complexity — the textbook flow triad, delivered by per-node throughput labels (units/min in and out) that make every fix verifiable within seconds. Later industries deepen the ladder: ratio math (2:1 dual inputs), timing (perishables), sequencing (Automotive). *Player benefit:* absorbing, meditative optimization — the "one more fix" trance. *Business benefit:* players with ≥4 planning sessions in week 1 retain at roughly double the D30 rate; the tutorial and Work Orders deliberately teach the planning posture.

### Variable Rewards
Randomness is layered on top of deterministic growth, never instead of it: Golden Trucks (1 in 50 shipments, ×5 value, coin-burst fanfare), Supply Crates from Freight Keys (blueprint parts 60% / boosts 25% / gems 10% / Executive Contract 5%), manager recruit pulls with revealed rarity animation, and Demand Surges (2h price spikes on a random owned product, 3×/week). *Player benefit:* texture and surprise on top of reliable math — never slot-machine progress. *Business benefit:* variable moments are the screenshot/clip generators and lift check-in frequency without touching fairness.

### Zeigarnik Effect
Open loops itch. The game always leaves two visible: a research timer mid-completion and a *known but unfixed* bottleneck (the floor scan stays tinted until addressed). Blueprint sets at 4/5 and Work Orders at 2/3 do the same at meta level. The exit screen deliberately names one open loop ("Smelter Bay is still your slowest node") so the next session begins pre-loaded with purpose. *Player benefit:* returning always has a first move. *Business benefit:* named open loops raise next-day return intent; we A/B the exit-screen loop callout (section 17).

### Curiosity Gap
The Empire Map shows all five industries from day 1 — fogged, silhouetted, each teasing its twist in one line ("Electronics: two inputs. One product. New math."). Unrevealed products render as "???" crates on the market board; unrecruited managers show silhouettes with one visible trait. *Player benefit:* the future is a promise, not a spoiler. *Business benefit:* industry teasers measurably pull mid-game players through share gates; curiosity is our cheapest progression fuel.

### Completion Bias
Humans finish what is nearly finished. Campus completion stars (build all lines, all products, all local managers), a per-industry completion % on the map, and the 100-shipment product badges all exploit the pull toward 100%. We cap simultaneous visible checklists at three per screen to keep the pull crisp rather than noisy. *Player benefit:* tidy, satisfying closure at every scale. *Business benefit:* completion surfaces are where lapsing mid-game players re-anchor; comeback flows (section 7) always land on the nearest near-complete goal.

### Flow of Peaks — Peak-End Rule
Sessions are engineered to peak at the start (vault moment) and end on anticipation (projected earnings + one named open loop), so memory encodes both the biggest moment and the final note as positive. Long sessions additionally end with the "Shift Report" card: throughput delta, bottlenecks fixed, next recommendation. No session ever ends on failure — there is no fail state to end on. *Player benefit:* every session is remembered as a win. *Business benefit:* peak-end shaping is why check-ins stay pleasurable at 8+/day without fatigue — the habit stays warm for months.

### Competence, Autonomy & Mastery (Self-Determination Theory)
*Competence:* throughput mastery is uncapped and measurable ($/h, units/min, IPO speedruns). *Autonomy:* build order, layout, which industry to push, when to IPO — all genuinely player-chosen; the game recommends, never forces. *Relatedness:* Union Challenges (server-wide co-op quotas) make individual output part of a collective shift. Intrinsic needs are fed by the systems themselves, which is why the game can monetize acceleration without selling achievement. *Player benefit:* self-directed mastery. *Business benefit:* SDT-satisfied players are the ones still playing at week 8 — the metric this genre actually lives on.

### FOMO — Softened to Scheduled Scarcity
Events are time-limited but *scheduled and rerun*: Prototype Rush blueprint lines return twice a year; exclusive event managers re-enter the recruit pool after two reruns; the event calendar shows return windows in-app. Urgency exists (72h rushes, weekend overtimes) but permanent missability does not. *Player benefit:* excitement without dread; missing a weekend never means forever. *Business benefit:* trust-preserving scarcity sustains event participation across months instead of burning anxious players in weeks — and our audience publicly punishes hard-FOMO games in reviews.

### Habit Formation (cue → routine → reward)
- **Cue:** a natural break (commute, coffee, pre-meeting) reinforced by at most one value-first push at the exact minute the offline cap fills ("Your vault is full").
- **Routine:** the 90-second check-in loop (section 1) — identical shape every time, deliberately unchanging so it automates.
- **Reward:** the vault burst plus one visible growth delta (a new bar filled, a surge observed).
The design goal is a stable 6–10 check-in day anchored to the player's real schedule, since offline caps (4h→24h) literally tune the habit interval. *Player benefit:* the game slots into life instead of demanding it. *Business benefit:* habit stability — not D1 — is what converts to the long-tail D30 12–15% and W8 8–10% this model needs.

### Reward Prediction Error — Tuned Delivery
Beyond anticipation (above), we manage the *error* term: delivery slightly exceeds prediction at key moments. The vault always rounds its preview conservatively (shows ~97% of true accrual), Golden Trucks are never previewed, and first-time milestones attach surprise crates. Predictable baseline, positive surprise on top — the dopamine-healthy ordering. *Player benefit:* the game under-promises and over-delivers, perpetually. *Business benefit:* positive prediction error at the vault is the psychological substrate of the ×2 rewarded conversion — players say yes while delighted.

### Intrinsic vs. Extrinsic Motivation
The intrinsic core — solving lines, watching them purr — is protected by three hard rules: (1) money buys *time*, never *answers*: no purchase reveals ratios, solves sequencing, or auto-designs layouts; (2) rewards celebrate the act, not replace it (boosts accelerate the line you built; they cannot build it); (3) currency rewards for core actions are framed as consequences ("your line earned this"), never as wages for playing. Rewarded videos are positioned as *investor deals* the player initiates, keeping locus of control internal. *Player benefit:* the game never turns your hobby into a job. *Business benefit:* undamaged intrinsic motivation is the only known way to hold optimizer audiences for 6+ months of monetizable engagement.

### The Ethical Line
Conveyor Kingdom builds engagement on satisfaction, not compulsion. Explicit commitments: no forced ads of any kind; offline progress means absence is never punished (perishables pause when you're away; nothing decays); no countdown timers on real-money purchases; all recruit odds and pity counters published in-UI; spend-pacing safeguards (soft warning dialog past $99.99/week, remote-config tunable, plus store-level parental controls surfaced in settings); quiet-hours defaults on notifications (22:00–09:00); and no mechanic that manufactures anxiety to sell relief. The game must win by being worth returning to — a factory you're proud of, not a debt you're afraid of. This is both the moral position and the commercially correct one for an audience allergic to manipulation.

## 3. Complete Gameplay Loop

### Stage 1 — Install & First Open (minute 0–2)
Store page leads with the signature clip: a zoomed-out floor purring at full automation, then the vault burst. Download ≤ 80 MB initial. First open: no splash chain, no account wall — the Toys campus fades in with one extractor already running and ore visibly moving. **Time-to-fun target: first truck sells within 60 seconds of first tap.** Retention job: prove within one minute that this game shows real machines doing real work, not menus.

### Stage 2 — Tutorial (minute 2–8)
Five guided actions, all diegetic (a foreman speech bubble, never a modal wall): tap to collect, build a conveyor, buy a processor, upgrade the slow node (first bottleneck lesson — the surge is the "aha"), hire first manager "Rosie Rivets" who takes over tapping. Skippable per-step for genre veterans (fast-forward, not skip-all). Tutorial completion target ≥ 92%. Retention job: teach the *posture* — you are an engineer, not a tapper.

### Stage 3 — First Win (minute 8–12)
First full mini-line runs hands-free for 30 seconds while the camera pulls back — the player watches their factory work *without them*. Then the game teaches the walk-away: "Your factory keeps producing when you leave — vault caps at 4h." Session 1 ends with the exit screen showing projected $/h. Retention job: plant the offline bet that produces session 2.

### Stage 4 — Second Session (same day, 2–6h later)
The first real vault moment: 2–4h of accrual, doors strain, coins pile, ×2 rewarded offer introduced here (at peak, with the honest line "watch a 30s ad, double the vault"). New goal surfaces: second line slot at 60% affordable. Retention job: convert the offline bet into the check-in habit; D1 hinges on this session existing.

### Stage 5 — Daily Habit (days 2–7, stabilized)
The routine day: 6–10 check-ins of 1–3 min (vault → ×2 → bottleneck → queue → exit) plus one 10–20 min planning session, typically evening, spent on layout, research, and the Work Orders board. Day 2–3: first IPO at ~$1M valuation (guided; +10 Shares = +20% forever). Day 4–6: second IPO unlocks the **Food campus** and its perishables twist. Retention job: establish IPO cadence as the week's heartbeat; bridge D3→D7.

### Stage 6 — Long-Term Progression (weeks 2–8)
Electronics unlocks at 120 Shares (~day 12–16) introducing dual-input recipes — the depth cliff where optimizers fall in love. Manager roster grows via daily Standard Contracts and event Executive Contracts; blueprint sets complete; HQ levels raise offline cap (6h→12h). Events enter rotation (Overtime Weekend, Prototype Rush, Union Challenge). Automotive at 400 Shares (~week 5) adds sequencing. Retention job: convert habit into identity — "my empire" — and carry the W2→W8 curve that defines this business.

### Stage 7 — Late Game (months 2+)
Aerospace at 1,000 Shares adds launch windows (burst logistics). Play shifts to portfolio management: five campuses, rotating attention, IPO timing optimization (players compute marginal Shares/hour — the game surfaces this stat at HQ 25 because they'll build the spreadsheet anyway). Union Challenge leadership, leaderboard seasons, blueprint completionism. Retention job: give the spreadsheet brain an endgame worthy of a spreadsheet.

### Stage 8 — Endless Play (months 3+, systems that never exhaust)
Three renewables: (1) prestige mathematics — Share formula rewards ever-deeper runs with no ceiling; (2) LiveOps rotation — event variants, seasonal product lines, new blueprint sets monthly; (3) social comparison — seasonal valuation leaderboards reset every 28 days so late joiners compete fresh. Planned expansions (section 18) add industries and a second HQ tier. Retention job: make month 6 a plateau of comfort, not a cliff — the long tail *is* the revenue model, and W8 retention matters more than any launch-week number.

## 4. Progression System

### Phase Definitions
| Phase | Band | Player State | What Unlocks |
|---|---|---|---|
| Beginner | Day 1–3, HQ 1–5, 0–10 Shares | Learning bottleneck literacy on Toys | Lines 2–3, managers, research bench, first IPO |
| Intermediate | Day 3–21, HQ 5–15, 10–120 Shares | IPO rhythm; Food perishables; roster building | Food campus, Freight Keys, events, Fiscal Quarter Pass |
| Advanced | Week 3–8, HQ 15–28, 120–1,000 Shares | Ratio mastery; Electronics + Automotive twists | Electronics, Automotive, Executive Contracts, Union Challenge |
| Expert | Month 2+, HQ 28–40, 1,000+ Shares | Portfolio play; Shares/hour optimization | Aerospace, prestige perk tree tiers 5–6, seasonal leaderboards |

### Unlock Schedule
| Feature | Gate | Why Gated There |
|---|---|---|
| Second line slot | 15 min / $8K cash | First parallelism after solo-line literacy |
| Manager slot 1 (Rosie Rivets) | Tutorial step 5 | Automation must arrive before tapping fatigues |
| Research bench (timed upgrades) | HQ 2, ~30 min | Introduces Zeigarnik timers once the loop is stable |
| First IPO offer | $1M valuation, day 2–3 | Early enough to defuse reset fear, late enough to hurt a little |
| Food campus (perishables) | 2nd IPO (~25 Shares) | New twist lands right as Toys mastery plateaus |
| Freight Keys & Supply Crates | HQ 8 | Variable rewards only after deterministic trust is built |
| Electronics (dual-input) | 120 Shares (~day 12–16) | The depth cliff — held until the habit is stable |
| Union Challenge access | HQ 12 | Co-op quotas need meaningful personal output |
| Automotive (sequencing) | 400 Shares (~week 5) | Mid-game wall breaker; re-peaks difficulty |
| Shares/hour optimizer stat | HQ 25 | Formalizes what experts already compute by hand |
| Aerospace (launch windows) | 1,000 Shares (~week 8–9) | Endgame grammar for the committed |

### Difficulty Scaling Rules
Machine upgrade costs grow geometrically (×1.09 per level early, ×1.13 late, remote-config tunable); income grows stepwise via tier breakpoints every 10 levels (×3 jumps). This creates the idle sawtooth: acceleration → wall → breakthrough. Soft walls (upgrade >30 min of income away) are scheduled no earlier than day 2 and always co-located with an alternative lever (different node, manager, research, or IPO) so "stuck" always has a move. Twists scale within industries: Food spoilage windows shrink from 8 min to 3 min across its product list; Electronics ratios go 2:1 → 3:2 → 5:3.

### Reward Pacing ("big moment" cadence)
Session-scale: a visible surge every 60–90 s of planning. Day-scale: ≥1 milestone (line slot, product unlock, set part, HQ level). Week-scale: 2–3 IPOs, one event peak, one roster addition. Month-scale: a new industry or campus star. The calendar of big moments is authored, not emergent — LiveOps (section 9) fills any gap longer than 5 days.

### Player Skill Curve
The trained skill, in order: (1) bottleneck identification (read the red node); (2) throughput arithmetic (units/min in vs. out); (3) ratio planning (multi-input balance); (4) buffer strategy (capacity vs. speed trade); (5) IPO timing (sell when marginal Shares/hour falls below the player's threshold); (6) portfolio scheduling across five campuses and the event calendar. Mastery is made visible via the Shift Report (throughput delta per session), per-campus efficiency grades (D→S), IPO speedrun timers, and seasonal leaderboard rank — the optimizer's trophy shelf.

## 5. Economy Design

### Currency Overview
| Currency | Type | Persists IPO? | Primary Earn | Primary Sink |
|---|---|---|---|---|
| Cash ($) | Soft, per-campus | No — sold at IPO | Truck sales | Machines, upgrades, line slots |
| Gems | Hard, global | Yes | Missions, RV drip, achievements, IAP | Recruits, queue slots, instant-finish, cosmetics |
| Investor Shares | Prestige | Yes | IPO events | Passive multiplier + perk-tree thresholds |
| Blueprint Parts | Special | Yes | Crates, milestones, events | Complete sets (+5% product value each) |
| Freight Keys | Keys | Yes | Golden Trucks, 100-shipment milestones, events | Open Supply Crates |
| Recruit Contracts | Tickets | Yes | RV (Standard, 1/day), events/gems (Executive) | Manager recruiting |
| Boost Inventory | Boosters | Yes | RV, crates, pass | 4h Overdrive ×2 production (max 2 stacked) |
| Union Credits | Season/event | Yes (season) | Union Challenge + event quotas | Event Depot (managers, parts, cosmetics) |

### Cash (soft)
All cash sinks are priced in **minutes-of-current-income (MoI)** so the curve survives exponential growth: small upgrade 2–4 MoI, new machine 8–15 MoI, line slot 30–60 MoI, campus expansion 90–120 MoI. Daily earn rate is by design ~1,400 MoI (24h minus cap losses); daily sink pressure at healthy play ~900–1,100 MoI, leaving surplus that the IPO harvests. **Pinch points:** pre-IPO runway (final line slot before $1M) and each industry's third product tier — both intentional, both IPO-solvable.

### Gems (hard)
- **Earn (F2P active day):** Work Orders 20, Investor Pitch RV drip 3×8 = 24, streak/achievement amortized ~6 → **~50/day**.
- **Sinks:** Executive Contract 250; research queue slot 2 unlock 400 (one-time); instant-finish research 10–60 by remaining time; cosmetic machine skins 300–1,200; manager wardrobe 150.
- **Pinch point:** recruiting cadence — F2P affords an Executive pull every ~5 days; events gift 1–2 more monthly. Deliberate: roster desire funds both RV engagement and IAP without gating progression (Commons/Rares fully cover automation needs).

### Energy — deliberately none
Time itself is the metering resource: production accrues offline to a cap, and the cap *is* the energy bar inverted — it fills value while you're gone instead of draining permission to play. Adding energy to an idle game would tax the check-in habit we monetize. The pacing role energy plays elsewhere is covered by research timers (10 min → 8h) and the offline cap ladder (4h base → 6/8/12/18/24h at HQ 8/14/22/30/38; VIP +8h on top).

### Boosters
Overdrive (×2 production, 4h) from RV, crates, and bundles; max 2 active stacks (×4 ceiling) to protect economy sanity; unused inventory caps at 10 (anti-hoard). Conveyor Grease (×1.5 belt speed, 1h) drops from crates — a cheap thrill for planning sessions. Boosters multiply the line the player built; they never redesign it.

### Tickets & Keys
Standard Contract (1/day via RV; Common 69.8% / Rare 27% / Epic 3% / Legendary 0.2%). Executive Contract (250 gems or events; Rare 70% / Epic 25% / Legendary 5%; published pity: Epic ≤ 10, Legendary ≤ 40, counters shown on the recruit screen). Freight Keys: ~4/week F2P from Golden Trucks (1/50 shipments) and milestones; Supply Crate table: blueprint parts 60%, boosts 25%, gems (30–80) 10%, Executive Contract 5%.

### Union Credits (season/event currency)
Earned only during events (Union Challenge quotas, Overtime side-goals: 200–600 per event). Spent in the Event Depot: rerun exclusive managers 800, blueprint parts 120, cosmetics 300–900. Expire at season end (28 days) with a 7-day grace conversion to gems at 10:1 — scheduled scarcity, no silent loss.

### Daily Reward Envelope (active F2P, day ~14)
| Source | Cash (MoI) | Gems | Keys | Contracts | Boosts |
|---|---|---|---|---|---|
| Production + vault | ~1,400 | — | — | — | — |
| Work Orders (3) | 60 | 20 | — | — | 1 Grease |
| RV placements (6–8 views) | 120 (vault ×2 share) | 24 | — | 1 Standard | 1 Overdrive |
| Clock-In calendar | 30 | 5–15 | 0.3 | — | — |
| Milestones/crates (avg) | 40 | 8 | 0.4 | 0.05 | 0.3 |

### Weekly Reward Envelope (highlights)
| Source | Reward |
|---|---|
| Board Directives (3 weekly) | 120 gems + 2 Freight Keys + 1 Overdrive |
| Perfect Attendance (7/7, with Sick Day forgiveness) | 60 gems + 1 Executive Contract |
| Event participation (avg) | 300–600 Union Credits + 2–4 blueprint parts |
| Seasonal leaderboard (median finisher) | 40 gems + cosmetic frame |

### Balancing Rules
- **Payer vs. non-payer:** spend accelerates milestone arrival by at most ×2.5 (measured at Electronics unlock and 1,000 Shares); never gates content. Union Challenge scoring uses quota-normalized contribution so payers cannot dominate co-op payouts.
- **Free premium flow:** RV delivers the F2P "premium wage" — ~50 gems/day and 1 recruit/day — sized so a diligent free player completes the Common+Rare roster by week 6.
- **IPO equilibrium:** Shares = floor(10 × sqrt(valuation / $1M)); each Share +2% global profit (additive). Doubling run length must roughly double Shares/hour early and taper late, pushing experts toward more frequent, smarter IPOs rather than longer grinds.

### Anti-Inflation & Anti-Hoarding Levers
(1) Cash resets at IPO — the master inflation valve. (2) MoI pricing keeps sinks proportional forever. (3) Gem faucets are flat while sinks scale with roster/cosmetic depth; gem balances >5,000 trigger richer cosmetic offers, not bigger faucets. (4) Boost inventory caps (10) and stack caps (2). (5) Crate key drops pause above 12 unopened crates. (6) Remote-config tunables on every faucet/sink with a weekly economy review dashboard (section 16) watching median balances, MoI drift, and pull cadence.

## 6. Level Design Philosophy

Conveyor Kingdom has no discrete levels; its "level design" is **line design + wall pacing** — the authored sequence of production patterns, economic walls, and twist introductions across five campuses. The same discipline applies: introduce a pattern, let the player master it, then mix it.

### The Pattern Curriculum (introduction → mastery → mixing)
| # | Pattern | Introduced | Mastered By | Mixed With |
|---|---|---|---|---|
| P1 | Single chain (extractor→conveyor→processor→truck) | Tutorial, min 2 | First IPO | Everything |
| P2 | Parallel lines (duplicate + shared truck dock) | Toys, line slot 2 (~min 40) | Day 2 | P4 buffers |
| P3 | Split node (one extractor feeds two processors) | Toys, product 4 (day 2) | Day 4 | P6 ratios |
| P4 | Buffer strategy (warehouse capacity vs. speed) | Toys, HQ 4 | Week 1 | All later campuses |
| P5 | Perishables (spoilage timers, 8→3 min windows) | Food campus (day 4–6) | Week 2 | P4 (cold buffers) |
| P6 | Dual-input recipes (2:1 → 3:2 → 5:3 ratios) | Electronics (day 12–16) | Week 4 | P3+P4 (the ratio web) |
| P7 | Assembly sequencing (ordered stations, WIP limits) | Automotive (week 5) | Week 7 | P6 (sequenced ratios) |
| P8 | Launch windows (batch everything toward a 10-min burst) | Aerospace (week 8–9) | Month 3 | P4–P7 (grand logistics) |

### Difficulty Curve Shape
Waves, not a ramp: each campus runs *honeymoon → optimization → wall → IPO release*, and each new campus resets tension one notch higher. Post-IPO the first 15 minutes are deliberately frictionless (everything affordable — the breather band). Global shape across months: rising sawtooth whose peaks are new-twist introductions and whose floors are post-IPO honeymoons.

### Banding & Target Stall Rates
"Fail" in an idle game = stalling (no meaningful purchase available and no clear move). Banding by *time-to-next-meaningful-action*:
- **Easy band** (honeymoons, tutorial, post-IPO): next action always <2 min away; stall rate target <2% of sessions.
- **Medium band** (mid-run optimization): next action 5–20 min; stall rate 5–8%; this is where bottleneck skill pays.
- **Hard band** (pre-IPO walls, new-twist ramps): next action 20–45 min; stall rate ≤12%, alarm at 15% (section 16 monitors time_to_next_purchase). Every hard-band moment must offer an alternative lever: another node, a manager swap, research, an event, or the IPO itself.

### Breathers, Skill-Checks, Showcases
- **Breather:** post-IPO honeymoon (15 min), Overtime Weekend openings, the first hour of any new campus.
- **Skill-check:** *Efficiency Audits* — optional 3–5 min fix-this-broken-line puzzles (a deliberately misconfigured layout; reward: 15 gems + parts). One per campus per week; they measure and teach ratio literacy without punishing anyone who skips them.
- **Showcase:** the 100th-shipment ceremony per product, Golden Truck parades, first full automation of a campus (camera pull-back + generative score swells to full arrangement — the "watch it purr" moment), and each industry reveal cinematic (8 s, skippable).

### Content Production at Scale
Line/economy content is data, not code: products, recipes, cost curves, and twists are CSV/remote-config driven. Pipeline: economy designer authors curves in the balance sheet → headless simulator runs 10,000 bot-days per config overnight (bots model Harvester/Engineer/Collector check-in patterns) → stall-rate and MoI-drift reports gate promotion to staging → 200-player beta cohort validates feel. A new product line ships in ~3 designer-days; a new blueprint set in 1; a new campus (new twist, art, audio layer) is a 6–8 week strike-team effort. Weekly LiveOps needs (section 9) consume ~1.5 designer-days/week at steady state.

## 7. Retention System

### Daily Login — the Clock-In Bonus
A punch-card on the HQ door, 7-day cycle, claimable in 2 taps within the first 10 seconds (never blocks the vault moment). Values scale with player phase (MoI-priced cash so it never inflates away):
| Day | Reward |
|---|---|
| 1 | 30 MoI cash |
| 2 | 5 gems |
| 3 | 1 Conveyor Grease |
| 4 | 10 gems |
| 5 | 1 Freight Key |
| 6 | 1 Overdrive (4h) |
| 7 | 1 Executive Contract shard (4 shards = 1 Contract) + 15 gems |

### Weekly Arc & Streaks — Perfect Attendance
The week has a shape: Monday seeds Board Directives, midweek Night Shift boosts overnight accrual, weekends carry the marquee event. **Perfect Attendance** (7/7 logins) pays 60 gems + 1 Executive Contract. **Forgiveness:** one *Sick Day* token auto-covers a missed day each week; a second miss pauses (never resets) the streak. Streak-protection is free by design — punishing absence would contradict the offline-earnings promise.

### Missions & Quests
- **Work Orders (daily, 3):** drawn from the player's actual state — "Fix 2 bottlenecks," "Ship 40 Plush Bears," "Complete 1 research." Each: 20 MoI cash + 5–8 gems; all three: +1 Grease. Refresh 09:00 local; one free reroll.
- **Board Directives (weekly, 3):** bigger arcs — "Complete 2 IPOs," "Open 3 Supply Crates," "Contribute 5,000 units to the Union quota." Each: 40 gems; all three: 2 Freight Keys + 1 Overdrive.
- Both boards are visible from the exit screen, feeding the next session's purpose (Zeigarnik).

### Achievements & Collections
- **Corporate Milestones:** 120 achievements at launch (lifetime shipments, IPO counts, speedruns, audit scores), each with a plaque on the HQ lobby wall; tiered payouts 5→50 gems.
- **Manager Roster:** 48 managers; roster screen shows silhouettes + one visible trait for unowned (Curiosity Gap); collection thresholds at 12/24/36/48 pay Executive Contracts and a Legendary selector at full roster.
- **Blueprint Library:** 24 sets; each completed set = permanent +5% value on its product + floor cosmetic; library completion % feeds campus stars.

### Events Cadence (weekly rhythm of the calendar)
| Event | Cadence | Duration | Hook |
|---|---|---|---|
| Demand Surge | 3×/week, random owned product | 2h | ×3 price spike; optional push; re-tool or ride it |
| Night Shift | Tue + Thu | 22:00–08:00 | Offline earnings ×1.5 — rewards sleeping, on purpose |
| Overtime Weekend | Biweekly, Fri 17:00–Sun 24:00 | 55h | ×2 production + ×2 offline cap; the planning-session magnet |
| Golden Freight | Monthly weekend (alternating) | 48h | Every 8th truck golden (×5 + Freight Key) |
| Prototype Rush | Monthly | 72h | Limited blueprint line (fixed-layout puzzle factory) + exclusive manager |
| Union Challenge | Monthly, week 4 | 7 days | Server-shard co-op quota (500 players), 5 payout tiers |

### Season Pass — the Fiscal Quarter Pass
28-day season, 30 tiers, progressed by *Payroll Stamps* from Work Orders/Directives/events (no purchasable tiers-skips beyond +5 catch-up). Free track: gems, keys, parts (~600 gem-equivalent). Premium ($4.99): cosmetic machine livery set, 1 Epic manager selector, 2 Executive Contracts, gem total ~1,400 equivalent. Tier 30 reachable at ~20 min/day; catch-up stamps double in the final week for late joiners.

### Limited-Time & Comeback
- **Limited rewards** always follow the rerun rule (section 2, FOMO): event-exclusive managers return to the Event Depot within 2 seasons; the calendar shows return windows.
- **Comeback flows:** lapsed 3 days — "The line kept your place" (vault shows capped earnings + 1 free Overdrive). Lapsed 7 — foreman letter + 100 MoI cash + 1 Executive Contract + a one-tap "refit" that pre-queues obvious upgrades. Lapsed 30 — *Re-Founder's Program*: guided mini-IPO that converts the stale run into Shares immediately (turning absence into prestige progress), + 7-day boosted Clock-In. No comeback flow ever shames; copy is always "welcome back," never "you lost."
- **Re-engagement (out of app):** CRM emails only for 14+ day lapses, max 1/month; playable ads showcasing the vault moment retarget 30-day lapsed installs.

### Push Notifications (value-first, capped, quiet)
Policy: max 2/day (1 vault + 1 event), default quiet hours 22:00–09:00 local, every category individually toggleable at first prompt (we ask after the first vault moment, when value is proven — target 55% opt-in). Example copy, verbatim:
1. "Your vault is full: 6h of profits are waiting. The Toys line kept running without you."
2. "Smelter Bay finished its upgrade — your bottleneck just moved. Come find the new one."
3. "Overtime Weekend starts in 2 hours: double production, double vault cap through Sunday."
4. "Union Challenge, final 6 hours: your shift is at 82% of the Tier 4 quota."
5. "Rosie Rivets cleared 214 shipments on her own today. She'd like a word about a raise (and your idle Loom)."
6. "Demand Surge: Rocket Toys are paying ×3 for the next 2 hours."
Every line states real game state and a reason to care; none manufactures fear. Notification fatigue is monitored via opt-out rate (>8%/week triggers copy review).

## 8. Monetization Plan

**Model:** all-rewarded ads + IAP. No banners. No interstitials, ever. Projected mix at month 3: **~55% ads / 45% IAP**, shifting toward IAP (45/55) by month 9 as tenured cohorts deepen. Blended ARPDAU target $0.16–0.20 at month 3 (ads $0.09–0.11 at 6–10 rewarded views/DAU and ~$13 blended eCPM; IAP $0.07–0.09 at 4.0–4.5% D30 payer conversion).

### Rewarded Video — the free player's premium currency
| Placement | Offer | Cap | Psychology | Guardrail |
|---|---|---|---|---|
| Vault ×2 | Double offline earnings | Every return ≥30 min accrual | Lands at the emotional peak; positive prediction error makes "yes" feel like winning twice | Base earnings never reduced to force it; VIP gets ×2 free |
| Overdrive | ×2 production, 4h | 2/day | Extends a planning session's momentum | Stack cap ×4; never required to beat walls |
| Rush Finish | Instant-complete research ≥30 min remaining | 3/day | Closes a Zeigarnik loop on demand | Research timers tuned playable without it |
| Investor Pitch | 8 gems | 3/day | The dependable gem wage — RV as income, not interruption | Flat value; no escalating "streak" pressure |
| Standard Contract | 1 recruit ticket | 1/day | Collection pull; the daily roster ritual | Standard pool only; odds published |
| Rush Order | Next 10 trucks ×2 value | 1/day, unlocks HQ 10 | A visible, countable payoff — watch 10 richer trucks roll | Small enough to never warp the economy |
Expected volume: 6–10 completed views/DAU (inventory cap 12/day). Placements appear only when their value is real (no vault ×2 under 30 min accrual — protecting offer credibility).

### Interstitials — none, with the math
An interstitial after a 90-second check-in is a 25–35% session-time tax on the exact behavior we monetize 6–10 times daily. Genre benchmarks show forced interstitials in idle check-in loops depress D7 by 2–4 pp and RV opt-in by 8–12 pp (habit poisoning: the cue "open app" must never predict annoyance). At our volumes, interstitials would add ~$0.02 ARPDAU short-term and cost more than that in RV + retention by week 3 — strictly dominated. This is a product moat, stated on the store page: "No forced ads. Ever."

### Banner Policy — none
Banners pay ~$0.003–0.006 ARPDAU at our session lengths, permanently steal 8% of a portrait screen whose entire job is line legibility, and brand the game as disposable to an audience that punishes it. Rejected.

### Offer Wall — declined at launch
Offer walls inject unbounded currency (economy contamination), attract fraud chargebacks, and read as bottom-tier to optimizer audiences. Revisit at month 6 only for gem-poor geos where RV fill is weak, behind a remote-config flag and a separate economy audit.

### IAP Catalog
| Item | Price | Contents | Psychology | Guardrail |
|---|---|---|---|---|
| Starter Pack | $3.99 | 400 gems + Rare manager "Foreman Flint" + 3 Overdrives | First-purchase anchor at the day-3 competence high | One-time; shown after 1st IPO, never before |
| Gem Ladder | $1.99 / $4.99 / $9.99 / $19.99 / $49.99 / $99.99 | 160 / 450 / 1,000 / 2,200 / 6,000 / 13,000 gems | Standard value ladder (+12%→+63% bonus); anchoring, honest | No fake "was $X" strikethroughs, ever |
| Automation Pack | $7.99 | 2 Executive Contracts + 1 Epic selector (industry of choice) | Collector intent, made deliberate (selector = agency, not gacha-only) | Selector excludes Legendaries; odds pages linked |
| Timed Skip Bundle | $2.99–$12.99 | Overdrives + Rush Finishes + cash (MoI-priced) | Time-is-money for busy professionals | Caps at ×2.5 milestone acceleration (section 5) |
| Fiscal Quarter Pass | $4.99 / 28 days | Premium track (section 7) | Commitment device + cosmetics + clear total value | Tier 30 reachable at 20 min/day; no tier-skip ladder |
| Re-Founder's Kit | $5.99 | Post-IPO: 2 Overdrives + 300 gems + 1 Executive Contract | Peak-moment relevance: fuel the fresh run | Appears max 1/week, only post-IPO, dismiss remembers |
| VIP Subscription | $7.99/mo | Auto-collect trucks, +8h offline cap, vault ×2 built-in (no ad), exclusive manager "Concierge Vela," 2× daily gem drip, gold nameplate | Convenience + status for the tenured; the "I live here now" purchase | Never exclusive progress; Vela's bonus (+10% truck value) is matched by earnable Legendaries; cancel-anytime with full-value reminder before renewal |

### No-Ads Purchase — why it doesn't exist
There are no ads to remove: every impression is player-initiated and paid. The honest equivalent is VIP's "vault ×2 built-in," which converts our biggest RV placement into a subscription perk — ad-free by generosity, not by ransom.

### Limited Offers
Event-timed bundles only (Overtime Weekend "Foreman's Duffel" $4.99: 2 Overdrives + 500 MoI cash + 1 key). Rules: real calendar scarcity only (the event actually ends), no countdown clocks on the purchase button itself, identical price on every appearance (no decoy pricing), max 2 active offers at once.

### Anti-Dark-Pattern Commitments
1. No fake discounts or strikethrough anchor prices; a price shown once is that item's price forever.
2. No pay-to-progress walls disguised as difficulty: every wall is IPO-solvable free, verified by the F2P bot cohort each release.
3. No countdown pressure on real-money screens; timers live on events, not on wallets.
4. Published odds + visible pity counters on all recruit pools.
5. Spend-pacing awareness: soft cap dialog past $99.99/week (remote-config tunable), purchase history always visible in-app, store parental controls linked in settings.
6. No currency obfuscation games: gem packs map to catalog prices in ≤1 arithmetic step, and the store shows "gems needed" deltas honestly.
7. RV offers never degrade base rewards to inflate their lift (the ×2 is a true ×2 on the true base).
8. Subscriptions state renewal date and price inside the game, with one-tap cancel deep-link.

### Revenue Mix & Evolution
Month 1: ads 60/IAP 40 (RV habit forms before purchase trust). Month 3: 55/45 (target ARPDAU $0.16–0.20). Month 9: 45/55 as VIP + pass attach deepen with tenure (VIP attach target 3% of MAU by month 6; pass attach 8–10% of WAU). LTV(D365) target $2.20 blended ($1.60 Android / $3.40 iOS), consistent with section 20's ROAS gates.

## 9. LiveOps Roadmap

### Weekly Cadence (steady state)
- **Mon:** Board Directives refresh; economy dashboard review (30-min ops ritual).
- **Tue/Thu:** Night Shift overnight boosts.
- **Wed:** Demand Surge #2 of 3; mid-week push copy rotates.
- **Fri–Sun:** marquee slot — Overtime Weekend, Golden Freight, or event finale.
- Content burn: ~1.5 designer-days/week (surge configs, depot rotation, one fresh Work Order template, A/B variants).

### Monthly Cadence
Week 1: Prototype Rush (72h, new limited blueprint line + exclusive manager). Week 2: Overtime Weekend. Week 3: Golden Freight weekend + new blueprint set drops into crates. Week 4: Union Challenge (7 days) closing the season; Fiscal Quarter Pass rolls over every 28 days with a fresh cosmetic livery theme.

### Holiday Events (year one, themed to the factory fiction)
| Event | Window | Twist |
|---|---|---|
| Toy Drive December | Dec 12–26 | Toys campus ships to a charity meter; server milestone unlocks the "Sleigh Line" livery + snow particles on conveyors |
| Lunar Lantern Line | Lunar New Year, 10 days | Limited lantern product chain in Food; red/gold livery set |
| Spring Retooling | Late Mar, 7 days | Audit-festival: double Efficiency Audits, machine "deep-clean" cosmetics, +50% blueprint part drops |
| Summer Cooldown | Jul, 10 days | Ice-cream pop-up line (Food) with faster spoilage — perishables mastery celebration |
| Harvest Logistics | Late Nov, 7 days | Truck-fleet themed: every truck cosmetic unlockable, Rush Order caps doubled |
| Founders' Day | Launch anniversary | Every player receives a framed "Year One" certificate + free Executive Contract; IPO ceremonies get golden confetti all week |

### Special Themes & Community
- **Layout Spotlight (community):** weekly featured Factory Tour cards voted in the subreddit/Discord; featured players get a lobby statue cosmetic.
- **Developer Ledger:** monthly in-game post showing real tuning changes ("we raised Food spoilage windows 8%") — transparency as content for this audience.
- **Union Challenge** doubles as the community event: shard quotas are announced with a live progress site embed.

### Example 12-Week LiveOps Calendar
| Week | Mon–Thu | Fri–Sun | Season Beat |
|---|---|---|---|
| 1 | Night Shift ×2, Surges | Overtime Weekend | Fiscal Quarter Pass S1 opens |
| 2 | Prototype Rush (Tue–Thu) | Rush finale + rest day | Exclusive manager "Dr. Ohm" debut |
| 3 | Night Shift, new blueprint set | Golden Freight | Depot rotation |
| 4 | Union Challenge opens | Union finale Sun | Season 1 closes; leaderboard rewards |
| 5 | Night Shift, Surges | Overtime Weekend | Pass S2 opens; livery theme "Copperline" |
| 6 | Prototype Rush | Rest weekend (no marquee — deliberate breather) | Mid-season depot restock |
| 7 | Night Shift, audits ×2 | Golden Freight | New blueprint set |
| 8 | Union Challenge opens | Union finale | Season 2 closes |
| 9 | Night Shift, Surges | Overtime Weekend | Pass S3 opens |
| 10 | Prototype Rush (rerun: week-2 manager returns) | Rush finale | Rerun-promise honored publicly |
| 11 | Night Shift | Golden Freight + Layout Spotlight gala | New cosmetic line |
| 12 | Union Challenge opens | Union finale | Quarter review; Founders' teaser |

### Content Pipeline & Future Hooks
One LiveOps designer + 0.5 artist sustain the calendar; each Prototype Rush needs 1 new fixed-layout line (3 designer-days + 2 art-days, built 4 weeks ahead). Expansion hooks pre-wired into the calendar: a sixth industry slot on the map (fogged from day 1), Syndicate (guild) infrastructure shipping dark in month 4, and seasonal "Annual Report" mega-recap planned for month 12.

## 10. Meta Game

### The Corporate Empire Map
The meta layer is a stylized world map — your holding company's portfolio. Each industry is a **campus**: a physical factory complex you zoom into (Toys → Food → Electronics → Automotive → Aerospace), plus the **HQ tower** at center. The map is the long-horizon home screen: at a glance it shows campus completion stars, HQ level, share count, and which campuses are capped on offline earnings.

### How Core-Loop Currency Feeds It
- **Cash** builds within a campus; its terminal sink is valuation — harvested by IPO into **Investor Shares**.
- **Shares** are the map's spine: +2% global profit each, and the gate currency for opening new campuses (25 / 120 / 400 / 1,000).
- **HQ levels** (paid in cash tithes from any campus + research time) grant global perks: offline cap ladder (4→24h), Work Order slots, Rush Order unlock, the Shares/hour optimizer stat, +1 manager slot per campus at HQ 20.
- **Blueprint parts and managers** drop from campus play and live on the map forever — the collection layer that survives every IPO.

### Collection & Completion Structure
Each campus awards up to 5 stars: all line slots built, all products shipped 100+, all local blueprint sets complete, all 6 industry managers recruited, campus efficiency grade A. Full-map completion (25 stars) unlocks the *Chairman's Penthouse* atop HQ — a trophy floor displaying certificates, statues, and the player's lifetime stats. Per-industry manager sub-rosters (6 each) and blueprint sub-libraries give the Collector archetype a nested checklist at every zoom level.

### Why It Multiplies Retention for This Audience
The empire map converts session-scale optimization into a months-scale identity: optimizers get a portfolio to allocate attention across (the week-8 question stops being "is there more?" and becomes "which campus tonight?"); collectors get permanent, IPO-proof progress; and the fogged sixth campus slot keeps the curiosity gap open indefinitely. Every industry adds one twist, so the map is also the difficulty curve made visible — players can literally see the next lesson.

### Optionality
A player who only wants the core loop can live in Toys forever: IPO math, events, managers, and leaderboards all function within one campus, and nothing nags. The map surfaces as an *offer* (a glowing gate when a Share threshold is crossed), never as a redirect. Target: ≥70% of D14 retained players voluntarily open Food — measured, not forced.

## 11. Social Features

### Launch (v1.0)
- **Leaderboards:** seasonal (28-day) valuation boards, scoped three ways — global top 100, country, and *shift* (the player's 500-person Union shard, where median players can visibly rank). Separate boards per industry speedrun ("fastest Toys IPO from zero") for the optimizer subculture.
- **Union Challenge:** the proto-guild — server-shard co-op quota with 5 payout tiers; contribution normalized by player phase so week-2 players matter. Chat-free at launch (emote stickers only) to keep moderation lean.
- **Friend codes:** mutual follows; friends' HQ towers appear as skyline silhouettes on your map edge.
- **Factory Tour cards (the shareable moment):** one tap renders a poster of your floor — layout silhouette, $/h, tenure, rarest manager — with a replayable 10-s throughput loop when opened in-app. Designed for the genre's screenshot culture ("look at my line"), this is the organic-growth engine; deep link installs credit both sides 100 gems.
- **Gifting:** daily 1-tap gift of 5 gems or 1 Grease to 5 friends (sender pays nothing; anti-farm capped).

### Post-Launch (phase 2, months 4–6)
- **Syndicates (guilds, 20 players):** shared weekly freight contract, Syndicate depot, officer roles; entered via Union Challenge graduates. Adds the relatedness layer once systems are proven.
- **Ghost tours / asynchronous competition:** walk a friend's factory as a read-only ghost; "beat their layout" audit challenges (same broken line, compare fix times).
- **Blueprint gifting:** duplicate parts tradeable inside Syndicates only (economy-safe, rate-limited 3/week).
- **Community competitions:** quarterly Layout Grand Prix judged on efficiency-per-tile; winners' layouts become in-game visitable landmarks.
Rationale: idle audiences are asynchronous by nature — they compare, they don't co-play. Everything social here is glanceable, brag-friendly, and never requires synchronous presence.

## 12. Visual Direction

### Art Style
Chunky, toy-like industrial machines with personality: pistons that huff, conveyors that snake and flex around corners, trucks that squat under heavy loads. Touchstones in words: (1) a hand-painted model-train diorama brought to life; (2) mid-century advertising illustration's warm optimism applied to heavy machinery; (3) precision-engineered clockwork you can almost hear. Silhouettes are the law: every machine class reads at full zoom-out by shape alone (extractors are towers, processors are boxes with signature kinetic elements, trucks are wedges).

### Camera, Lighting, Animation
Portrait orthographic 3/4 view; pinch zoom from single-machine close-up to full-campus overview (three snap levels); one-thumb pan. Warm key light with soft AO; campuses shift ambient hue by industry. Animation principles: everything on the floor moves on the *factory beat* (a global 92 BPM tick grid — see section 13); squash-and-stretch on product pops; anticipation frames on every machine cycle so speed upgrades are visibly legible (cycle animations compress, never blur).

### Particles & Juice Policy
Particle budget is a feature: sparks on smelters, steam on presses, confetti on milestones, coin-fountains at the vault. Rules: juice always *reports state* (a particle burst means a real event), density LODs with zoom, and a "reduced effects" toggle for battery/motion sensitivity. Milestone celebrations cap at 4 s and are tap-skippable.

### Feedback Hierarchy (every tap answers in <100 ms)
1. Touch: machine depresses + haptic tick (10 ms).
2. State: readout chip appears (units/min in/out) (50 ms).
3. Consequence: purchase = machine visibly levels (new part bolts on every 10 tiers); flow tint updates within 100 ms.
4. Celebration: reserved for real milestones only — scarcity keeps it meaningful.

### Engineered Satisfying Moments
- The **vault moment**: doors strain, bulge, burst; coins pile with physics; counter spins with rising pitch (the signature).
- First full automation: camera pull-back, all layers of the generative score enter, machines sync to the beat for one bar.
- Bottleneck fixed: the red tint drains away down the line like a wave, followed by an audible throughput surge.
- Golden Truck parade; IPO bell-ringing ceremony with ticker-tape; new campus reveal as fog rolls off the map.
- 100th shipment: the product gets a tiny podium and a camera wink.

### Color Palette
Base: warm brass/copper family — copper #B87333, brass #C9A227, bronze shadow #8C5A2B, cream floor #F2E8D5, slate steel #3A3E46, ink outline #23262B. Industry accents: Toys candy #FF5D73, Food fresh #7BC950, Electronics circuit #35C4B5, Automotive steel-blue #5C7CFA, Aerospace violet #6C5CE7. Feedback: bottleneck red #E5484D, surge green #46C46E, gem #7ED0FF, gold #FFC53D. Backgrounds stay desaturated so flow tints always win legibility.

### UI Style & UX Principles
UI as shop-floor signage: riveted panels, stenciled type (geometric sans, tabular numerals for the spreadsheet brain), ticket-shaped buttons. Principles: numbers always tappable to decompose; one primary action per screen; bottom-sheet everything (thumb zone); no modal ever interrupts the vault moment; empty states always show the next goal, never a blank.

## 13. Audio Design

### Music Strategy — the Factory Is the Band
The score is generative: a 92 BPM groove where **each machine class is an instrument voice**, quantized to the global beat grid. Extractors are kick-drum thumps, conveyors are hi-hat ticks and shaker rolls, smelters add low brass swells, assemblers stamp snare accents, looms arpeggiate, trucks resolve phrases with a bass slide as they depart. A small harmonic bed (warm keys, per-industry mode: Toys major-pentatonic, Food lydian, Electronics synthetic minor, Automotive dorian, Aerospace airy mixolydian) glues it together. **Complexity literally sounds richer:** a starter line is a sparse beat; a fully automated campus is a full arrangement — progression you can hear with the screen off.

### Ambient & ASMR Layers
Under the groove: room tone per campus (warehouse air, distant forklift beeps, rain on skylights at night hours). The ASMR layer serves the core verb — *watching throughput*: bearing purrs, belt leather flexing, satisfying "kachunk" of batch completions, porcelain-soft product pops, the granular coin-slide of the vault pile. All tactile sounds are recorded-foley-first (real gears, real coins) with pitch tied to speed tier, so upgrades are audible as brightness.

### Reward Sounds (variable-reward tiering)
Tier 1 (constant): batch completes — soft, low, never fatiguing at 6,000 plays/day. Tier 2 (frequent): upgrades, Work Orders — brass tick + chime. Tier 3 (occasional): Golden Truck — a three-note horn flourish; crate opens roll a snare. Tier 4 (rare): IPO bell — a real NYSE-style bell with hall reverb; Legendary recruit — the full band hits one synchronized bar. Rarity has a sound budget: the rarer, the longer and wider the mix moment (Tier 4 caps at 3.5 s).

### Failure & Soft-Negative Sounds
There is no failure state; negatives are *information*: a starved machine idles with a polite woodblock "tut," spoilage in Food is a deflating whistle (comic, not scolding), a capped vault hums quietly. Nothing harsh, nothing punishing — the audio never blames.

### Session Emotional Arc (Peak-End in sound)
Open: vault crescendo — coin cascade with rising pitch ramp (the peak, 2.5 s). Middle: groove settles to the player's floor complexity; fixes trigger an audible surge (the band tightens, +2 dB momentary lift). End: the exit screen fades the band to the ambient bed + one warm chime on "clock out" — a closing breath, so the remembered ending is calm anticipation, not abrupt silence.

### Mix Policy
Music, ambient, ASMR/SFX on separate sliders; music-off players keep full feedback (all reward/state cues live in the SFX bus). Auto-duck under notifications and VO-free by design (text + pantomime worldwide). Loudness normalized to -16 LUFS mobile target; no sound ever exceeds comfort at default volume; haptics mirror Tier 2+ rewards for silent commuters.

## 14. UX Design

### Menu Map
```
Empire Map (home)
 ├─ Campus floor (per industry) ── machine sheet ── upgrade/manager slots
 ├─ HQ tower ── perks, Clock-In, achievements wall, Chairman's Penthouse
 ├─ Managers (roster, recruit, assign)
 ├─ Blueprints (library, sets, crates)
 ├─ Boards (Work Orders / Directives / Events / Union)
 ├─ Market (store: gems, packs, pass, VIP)
 └─ Settings (audio, haptics, notifications, accessibility, purchase history)
```
Depth never exceeds 3 taps from home; the campus floor is the default resume screen (players return to *the game*, not a lobby).

### Navigation Model (one-thumb)
Bottom-sheet architecture: all panels rise from the bottom into the thumb arc; the top third of the screen is view-only (the floor itself). Primary actions sit in a persistent bottom bar (Floor / Boards / Managers / Map / Market). Machine interaction = tap to inspect, long-press drag to re-route conveyors with magnetic snapping (fat-finger tolerant, 44 pt minimum targets). Every destructive action (sell machine, IPO) confirms with an undo window (10 s) instead of a scary modal.

### Tutorial Flow (screen-by-screen, show-don't-tell)
1. Cold open on the floor; one extractor running; a single pulsing arrow: "tap the ore pile." (0:00–0:15)
2. Drag-to-place a conveyor along a dotted ghost path; product flows immediately. (0:15–0:45)
3. Buy the press (button pre-funded); first truck departs; **first sale at ≤0:60** — coins fly to the counter.
4. The line visibly jams at the press; the bottleneck tint appears; "your line is only as fast as its slowest machine" — upgrade it; surge. (1:00–2:30)
5. Rosie Rivets walks in, introduces herself in one speech bubble, takes over collection taps. (2:30–3:30)
6. Free play with goal chips; at ~min 8 the exit lesson: projected $/h + "your factory works while you don't."
Skip logic: each step fast-forwardable after 2 s (genre veterans finish in ~90 s); tutorial state server-flagged so reinstalls skip it. Time-to-first-win ≤ 60 s; tutorial completion target ≥ 92%.

### Accessibility
Colorblind-safe flow tints (red/green replaced by patterned pulses + blue/orange set, toggle default-on when system flag detected); font scaling to 130% without layout breaks (tabular numerals reflow-safe); full haptics toggle; reduced-motion mode (disables camera pulls, swaps particle bursts for glows); left/right-hand bottom-bar mirroring; no information conveyed by color alone (bottleneck also badges an icon). Localized launch: EN, DE, FR, ES, PT-BR, JP, KR, ZH-TW.

### Short & Long Session Support
Short (1–3 min): the check-in loop is completable one-handed standing on a train: vault → ×2 → fix → exit, with zero forced dialogs; notification deep-links land directly on the vault. Long (10–20 min): planning mode adds an overlay (per-node throughput labels + ratio hints at Electronics+), infinite-safe (no energy, no fatigue walls, no "come back later" gates mid-session); auto-save every 10 s keeps interruptions costless.

### Offline Support (exact behaviors)
The entire core loop runs offline: production sim, upgrades, layout edits, IPOs, tutorial. Offline earnings accrue to cap from last *close*, computed on device and re-validated server-side on reconnect (authoritative time = server clock; device-clock jumps beyond ±10 min are clamped to server elapsed time — cheating yields nothing, honest timezone travel is safe). Requires connection: recruit pulls, events/leaderboards, store, cloud save (all queue gracefully with a "reconnect to sync" chip, never a blocking wall). Sync rule: last-writer-wins per field with lifetime-valuation tiebreak; collections union-merge so nothing owned is ever lost.

## 15. Technical Scope

### Engine & Client Architecture
**Unity 2022 LTS + URP** (series default, correct here): portrait 3D-lite with heavy instancing, addressables for campus content, C# Jobs/Burst for the line simulator. The simulation is a deterministic fixed-tick model (10 ticks/s gameplay, decoupled from render): machines are nodes in a flow graph; offline earnings integrate the same graph analytically (closed-form per-line throughput × elapsed capped time), guaranteeing online/offline parity — the honesty promise is an architecture decision. Big numbers use a custom mantissa+exponent type (supports 1e308+ with 3-significant-digit display: 4.21 AA notation beyond trillions).

### Data Model (key structures)
- `PlayerProfile`: shares, HQ level, roster[], blueprint_sets[], cosmetics[], streaks, entitlements (VIP/pass).
- `Campus`: layout graph (machines[], conveyor edges[], versioned), product states, valuation, efficiency grade.
- `Machine`: class, tier, speed/capacity/batch levels, manager_slot, position.
- `LedgerEvent` append-log for economy audit (last 10k events client-cached, sampled to server).
Save = protobuf snapshot (~40 KB) + delta log; autosave 10 s local, cloud checkpoint 60 s and on background.

### Cloud Save & Conflict Resolution
Anonymous device account at first open; optional platform sign-in at day 2 prompt (never during tutorial). Conflicts: field-level last-writer-wins; if two devices diverge >1 h of play, the higher lifetime-valuation snapshot wins the campus state while collections/entitlements union-merge; player sees a one-line "synced from your other device" toast, never a choice dialog.

### Analytics, Config, LiveOps Tooling
Stack: Firebase (crash, push, Remote Config) + Amplitude (product analytics) + Adjust (MMP) + our warehouse (BigQuery, dbt). Remote Config drives every tunable flagged in this document (cost curve exponents, caps, odds, event params) with staged rollout (1% → 10% → 100%) and kill switches per feature. LiveOps runs on an internal CMS ("Foreman"): event scheduler with preview-as-player, depot/catalog editor, notification composer with quiet-hour lint, and the economy dashboard (median balances, MoI drift, stall rates) — all deployable without client releases.

### Performance Targets
| Target | Value |
|---|---|
| Min spec | Android 8.0, 2 GB RAM (Helio A22 class); iPhone 8 |
| Initial download | ≤ 80 MB (campuses stream via addressables; full install ≤ 220 MB) |
| Cold load to floor | ≤ 6 s min-spec, ≤ 3 s mid-tier |
| Frame rate | 60 fps mid-tier+; 30 fps floor on min-spec |
| Battery/thermal | Auto-drop to 30 fps after 45 s without input (idle-watching mode); particle LOD; target ≤ 8%/h battery on mid-tier |
| Crash-free sessions | ≥ 99.6% |

### Team Size
Core 13: 1 game director/designer, 1 economy designer, 1 LiveOps designer, 3 Unity engineers, 1 backend engineer, 2 3D/2D artists, 1 tech artist/VFX, 1 UI/UX designer, 1 producer, 1 data analyst. Plus contract audio (generative-music specialist), outsourced QA (3 FTE-equivalent at beta), and marketing/UA shared at studio level.

## 16. Analytics Plan

### Event Taxonomy (snake_case; all events carry session_id, player_day, hq_level, shares, campus)
| Event | Key Parameters |
|---|---|
| session_start / session_end | source (organic/push/deeplink), duration_s, session_type (check_in/planning) |
| offline_earnings_claimed | elapsed_s, capped (bool), base_amount_moi, doubled (bool), rv_offered (bool) |
| rv_offered / rv_completed | placement, reward_type, opt_in_latency_s |
| bottleneck_fixed | machine_class, detect_to_fix_s, surge_pct |
| machine_upgraded | machine_class, tier, cost_moi, was_bottleneck (bool) |
| research_started / research_finished | research_id, duration_s, rushed (bool) |
| ipo_completed | ipo_number, valuation, shares_gained, run_duration_h, campus |
| campus_unlocked | campus, day_number, shares_at_unlock |
| manager_recruited | pool, rarity, pity_count, source (rv/gems/event) |
| blueprint_set_completed | set_id, days_to_complete |
| event_joined / event_completed | event_id, tier_reached, credits_earned |
| iap_purchase | sku, price_usd, first_purchase (bool), trigger_screen |
| stall_detected | time_to_next_purchase_s, band, campus |
| notification_opt_in / opt_out | category |

### Funnels
1. **Onboarding:** install → first_open → first_truck_sale (≤60 s) → tutorial_complete (≥92%) → exit_lesson_seen → session_2_same_day (≥55%) → D1.
2. **Prestige funnel:** $1M valuation reached → ipo_screen_viewed → ipo_completed (target ≥85% within 24 h of eligibility; the #1 mid-funnel health metric).
3. **Campus funnel:** food_unlock_eligible → opened (≥70% by D14) → electronics → automotive → aerospace.
4. **Monetization funnel:** store_viewed → sku_viewed → purchase; rv_offered → rv_completed per placement (vault ×2 opt-in ≥65%).

### KPI Targets (idle-genre benchmarks; long-tail model)
| KPI | Target Band |
|---|---|
| Tutorial completion | ≥ 92% |
| D1 / D7 / D30 retention | 38–45% / 20–25% / 12–15% |
| W8 retention | 8–10% — **weighted above D1 in every review; this game's economics live in the tail** |
| Sessions/DAU | 7–11 (6–10 check-ins + 1–2 planning) |
| Avg session | check-ins 1–3 min; planning 10–20 min; blended 3.5–5 min |
| Rewarded ads/DAU | 6–10 (all opt-in); vault ×2 opt-in ≥65% |
| Stall rate (hard band) | ≤ 12% of sessions; alarm 15% |
| IPO cadence (D7–D30 players) | 1 per 1–3 days |
| Payer conversion (D30) | 4.0–4.5% |
| ARPDAU (M3) | $0.14–0.22 blended |
| Ad revenue share | ~55% M3 → ~45% M9 |

### Difficulty & Economy Monitoring
Automated weekly cohort report: stall-rate heatmap by HQ level and campus (any cell >15% triggers a curve-tuning ticket), time-between-IPOs distribution (a right-shift = prestige fatigue early warning), MoI price drift, gem faucet/sink ledger, RV opt-in by placement trend (a falling vault ×2 rate flags either eCPM creep in ad length or vault-value erosion). Bot-simulated F2P baseline re-runs on every economy config change; live cohorts are compared against sim expectation, and >10% divergence blocks rollout at the 10% stage.

### Cohorts & LTV Method
Cohort by install week × acquisition channel × platform. LTV = ad LTV (impressions × placement eCPM curves) + IAP LTV (survival-curve × ARPPU), projected via D30→D180 retention curve-fitting against the soft-launch tail (Weibull fit, updated weekly); payback target ≤ 90 days on blended CPI, with D365 LTV $2.20 blended as the planning anchor (section 8).

## 17. A/B Testing Ideas

All tests run ≥2 weeks on new-install cohorts (min 20k/arm via UA), staged 10%→50%, with guardrails that auto-stop a variant breaching thresholds. Store/pricing tests exclude existing payers to avoid trust damage.

1. **Vault ×2 offer timing.** If we present the ×2 button *after* the coin count-up completes (vs. simultaneously), opt-in rises +6–10 pp, because the offer lands at the top of the prediction-error peak instead of competing with it. Guardrails: session length, D1, uninstall rate.
2. **First IPO trigger valuation ($1M vs. $1.5M).** If we trigger at $1M, D3 retention +2 pp because the loss-aversion reframe lands before attachment hardens; if $1.5M wins on D7, attachment needs the extra run length. Guardrails: prestige-funnel completion ≥85%, tutorial-to-D1.
3. **Base offline cap (4h vs. 6h).** If 4h, sessions/DAU +1.2 (tighter habit interval) with no D7 loss, because scarcity of cap drives check-ins while the ladder promises relief. Guardrails: D7, vault ×2 opt-in, notification opt-out.
4. **Exit-screen open-loop callout (on/off).** If the exit screen names one unfixed bottleneck, same-day return rate +5 pp (Zeigarnik made explicit). Guardrails: planning-session length (must not cannibalize), stall complaints.
5. **Starter pack trigger (post-first-IPO vs. day 3 fixed).** If post-IPO, conversion +25% relative, because purchase intent peaks with the fresh-run competence high. Guardrails: D7 payer retention, refund rate.
6. **Recruit pity counter visibility (visible vs. hidden).** If visible, Executive Contract usage +12% and store sentiment improves, because published odds + progress read as fairness to this audience. Guardrails: gem balance sinkage, recruit complaint tickets.
7. **Mid-game cost exponent (×1.11 vs. ×1.13 at HQ 15+).** If ×1.11, W2→W4 retention +1.5 pp at a cost of −4% skip-bundle revenue, because gentler walls preserve flow for Engineers. Guardrails: IPO cadence stays ≥1/3 days, ARPDAU floor $0.14.
8. **Tutorial length (guided 5-step vs. minimal 3-step for store-tagged genre veterans).** If minimal, D1 +2 pp on veteran cohort because respect for fluency beats hand-holding. Guardrails: first-IPO funnel, bottleneck-fix rate day 1.
9. **Gem ladder top anchor ($99.99 visible vs. hidden until first purchase).** If visible, ARPPU +8% via anchoring with no conversion loss; if trust metrics dip, hide it. Guardrails: first-purchase rate, spend-cap dialog frequency, review sentiment.
10. **Demand Surge frequency (3/wk vs. 5/wk).** If 5, sessions/DAU +0.8 but notification opt-out may rise; net habit value decides. Guardrails: opt-out ≤8%/week, surge participation ≥40%.
11. **Overdrive stack cap (2 vs. 3).** If 3, ads/DAU +0.9 with tolerable inflation (MoI drift <5%), because boost chaining is a planning-session ritual. Guardrails: economy sim divergence, IPO cadence compression.
12. **Fiscal Quarter Pass price ($4.99 vs. $6.99).** If $6.99 holds attach ≥7% of WAU, take the revenue; if attach falls >2 pp, the pass's habit value outweighs margin. Guardrails: pass-holder W8 retention, free-track engagement.
13. **Notification copy voice (state-fact vs. character-voice).** If Rosie-voiced lines lift open rate +15% relative without opt-out change, character CRM becomes the standard. Guardrails: opt-out rate, open-to-session conversion.
14. **Night Shift schedule (Tue/Thu vs. player-chosen night).** If self-scheduled, overnight cap utilization +10 pp because autonomy over the habit interval deepens it. Guardrails: event ops complexity, morning session rate.

## 18. Expansion Ideas

**Next 3 months (post-global stabilization)**
1. **Syndicates (guilds):** 20-player freight contracts, depot, and the Layout Grand Prix — the relatedness layer (section 11 phase 2).
2. **Efficiency Audit Weekly League:** ranked puzzle-audit ladder for Engineers; pure skill, cosmetic crowns.
3. **Blueprint Set Series 2:** 12 new sets + set-bonus rework (set pairs grant micro-perks).
4. **Rosie's Apprentice program:** onboarding revamp where the player trains a rookie manager — tutorialization as fiction.

**By 6 months**
5. **Sixth industry — Robotics campus:** twist = self-modifying lines (machines that upgrade neighbors); the fogged map slot pays off.
6. **Manager Mastery tracks:** duplicate recruits convert to mastery XP, adding perk choices per manager (collector depth without power creep).
7. **Chairman's Challenges:** weekly global modifier runs (e.g., "conveyors cost double, trucks pay triple") on a separate score ladder — roguelite seasoning for veterans.
8. **Factory Tour 2.0:** interactive replays with throughput scrubbing; creator codes for guide-makers.

**By 12 months**
9. **Second HQ tier — the Holding Company:** meta-prestige converting Investor Shares into *Board Seats* (a second, slower permanent layer) for month-6+ players; ships only if time-between-IPOs telemetry shows appetite.
10. **Interplanetary Logistics arc:** Aerospace extends into orbital freight contracts (launch windows become recurring schedules) — endgame content arc.
11. **Union federations:** cross-shard Union Challenge playoffs with spectator progress pages (community broadcast moments).
12. **Cosmetic Workshop Editor:** player-made liveries with revenue-shared featured picks (ethical UGC monetization).
13. **Offline "Ledger Widget":** home-screen widget showing vault fill % — habit support with zero notification cost.
14. **Accessibility+ pack:** screen-reader floor summaries and one-switch play mode; underserved-audience goodwill that also hardens UI architecture.

## 19. Risks

| Risk | Why It Could Kill the Game | Early-Warning Metric | Prevention / Mitigation |
|---|---|---|---|
| Player frustration at walls | Hard-band stalls read as paywalls to this audience; trust collapse is unrecoverable | stall_detected >15% in any HQ×campus cell; store reviews mention "wall" | MoI-priced curves + alternative-lever rule (section 6); weekly heatmap tuning; IPO always solves |
| Ad fatigue / RV burnout | The model runs on voluntary views; if offers feel spammy, the engine stalls | vault ×2 opt-in <55%; rv_completed/DAU falling 3 weeks | Inventory cap 12/day; placements only at genuine value; no escalating nag; VIP as pressure valve |
| Prestige fatigue | If IPOs stop feeling like gains, the retention skeleton breaks (mid-game churn) | time-between-IPOs right-shifting; prestige funnel <80% | Share perk thresholds add texture; Prototype Rush varies the loop; Board Seats meta-prestige (section 18) as long-term answer |
| Content exhaustion at Aerospace | Optimizers finish curricula; an empty map ends the story | W8→W12 drop >40% among 1,000+ Share players | Chairman's Challenges + seasonal ladders are renewable; Robotics campus staged for month 6 |
| Economy imbalance / inflation | One bad config can trivialize months of pacing | MoI drift >5%/week; sim-vs-live divergence >10% | Staged config rollout with bot baseline gate; cash-reset valve (IPO); ledger audit events |
| Offline-time cheating | Clock exploits destroy fairness and leaderboards | clamped-clock events >0.5% of syncs | Server-authoritative elapsed time (section 14); leaderboard entries require synced sessions |
| Market saturation / UA cost | Idle CPIs creep as majors defend share; long-tail LTV means slow payback | blended CPI >$1.10 Android T2; payback >90 days | Factory Tour organic engine; "no forced ads" as differentiated creative; tail-weighted LTV bids (W8 seed audiences) |
| Watch-only boredom (non-optimizers) | Harvesters may find mid-game planning opaque and drift | Harvester-segment D14 <60% of Engineer segment | Ratio hints overlay, one-tap "suggest fix" (advice, never auto-build), audits as gentle teaching |
| Sensory habituation to the vault | If the signature moment dulls, the habit's reward weakens | vault dwell time falling; ×2 opt-in decay on tenured cohorts | Vault celebration variants by milestone tier; Golden vault skins at HQ 25; keep Tier-4 audio scarce |
| Platform policy shifts on ads/privacy | eCPM shocks break the 55% ad leg | blended eCPM <$10 four-week trend | IAP-lean levers ready (pass/VIP features staged); mediation redundancy (3+ networks); mix designed to shift toward IAP anyway |

## 20. Production Roadmap

| Phase | Duration | Team | Goals | Exit Criteria |
|---|---|---|---|---|
| Pre-production | 6 wk | 5 (director, economy, 2 eng, artist) | Simulation architecture spike; economy model v1 in sheets + headless sim; art target frame | Sim runs 10k bot-days overnight; vault moment prototype scores ≥4/5 in hallway tests |
| Prototype | 8 wk | 7 | Toys campus playable: line building, bottleneck tint, offline earnings, vault | "Watching is fun" validated: 20-person panel avg session ≥8 min unprompted; first-truck ≤60 s |
| Vertical Slice | 10 wk | 10 | Full Toys polish (art/audio/juice), first IPO flow, managers v1, RV vault ×2 | Slice D1 ≥35% in a 2k-install smoke test; IPO completion ≥75%; crash-free ≥99% |
| Alpha | 10 wk | 12 | Food + Electronics, empire map, economy full, events framework, cloud save | All 20 sections' systems present; bot economy stable ±5% over 60 sim-days; content-complete Toys→Electronics |
| Beta | 8 wk | 13 | Automotive + Aerospace, LiveOps CMS, store, pass/VIP, localization (8 lang) | Feature-complete; perf targets on min-spec; closed beta (2k) D7 ≥18% |
| Soft Launch | 14 wk | 13 + UA | PH/ID/MY month 1 (funnel), CA/AU/NL months 2–3 (monetization + retention truth), 3 iteration cycles | KPI gates below |
| Global Launch | 2 wk ramp | 13 + studio UA | Featuring pitch ("no forced ads" angle), 12-week LiveOps calendar pre-built, day-1 event live | Store featuring secured or UA plan B funded; live-ops runbook drilled |
| Post-Launch LiveOps | Ongoing | 9 core + LiveOps pod | Section 9 cadence; monthly economy review; quarterly expansion beats (section 18) | W8 8–10% held; ARPDAU $0.16+; roadmap re-planned quarterly |

### Soft-Launch KPI Gates (measured on CA/AU/NL cohorts, week 8+ of soft launch)
- **Kill** (after 3 full iteration cycles): D1 <32% or D7 <14% or vault ×2 opt-in <45% — the core ritual failed.
- **Iterate:** D1 32–38%, D7 14–19%, D30 8–11%, CPI ≤$1.20 Android T1-lite; hold UA, fix funnels.
- **Scale:** D1 ≥38%, D7 ≥20%, D30 ≥11% with the tail bending toward W8 ≥8%, blended CPI ≤$0.90 (Android T2) / ≤$3.50 (iOS US), D30 ROAS ≥28% with fitted D180 ROAS ≥110%.

### Timeline & Headcount Summary
Concept to global launch: **~14 months** (58 weeks + 2-week buffer). Core team 13, peaking at 16 with contract audio and outsourced QA in beta; post-launch steady state 9 core + 3 LiveOps/UA. First expansion beat (Syndicates) lands 10 weeks after global. The plan optimizes for the only curve this genre truly rewards: a long, warm tail of players who are proud of their factories — and glad they came back.
