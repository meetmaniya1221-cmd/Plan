# Unscrewed! — Game Design Document

*Tap to free a screw, watch the plate clatter away, and rebuild a forgotten workshop one golden bolt at a time — a tactile planning puzzle about restoring order to beautiful old machines.*

| Field | Value |
|---|---|
| Working Title | Unscrewed! |
| Genre | Hybrid-casual 3D unscrew / pin-board puzzle |
| Platform | iOS / Android |
| Orientation | Portrait, one-handed |
| Business Model | Free-to-play, rewarded-video-forward + IAP |
| Target Avg. Session | 9–12 minutes |
| Document Version | 1.0 |
| Date | August 2026 |

## 1. Game Overview

### Core Idea
Unscrewed! is a 3D unscrew puzzle set on a craftsman's workbench. Each level is a stack of layered metal and wood plates pinned together by chunky colored screws. The player taps a screw; it spins out with a satisfying ratchet of haptic ticks and flies into a matching-color collector bar at the top of the screen. Fill a bar's three slots and it packs away with a clank, sliding in the next color. Freed plates lose their grip and fall away with real physics, revealing hidden lower layers — and screws that were blocked a moment ago. The fantasy is simple and universal: dismantling something cluttered, piece by piece, until the bench is clean.

The tension is not reflexes — it is order. Collector slots are scarce, and any screw that has no matching bar lands in a five-hole parts tray. Overflow the tray and the board jams. Every board is therefore a 60–90 second planning puzzle disguised as idle fidgeting: which color do I open up, which plate do I drop first, which screw is hiding under that steel panel? Later boards layer in rusted screws that need two taps or an oil can, linked bolts that must come out in sequence, glass plates that crack if the order is wrong, and mystery screws whose color stays hidden until the moment they pop free.

Why now: the unscrew genre proved out in 2023–2025 as one of the stickiest hybrid-casual verbs, but most entries stop at the verb — endless boards, no destination. Unscrewed! attaches the verb to a Workshop Restoration meta: golden bolts and machine parts earned in levels rebuild vintage machines (a gramophone, a sewing machine, a motorbike, a clock tower, a biplane) in the player's own workshop. The market has trained the audience; the retention spine is the open opportunity.

### Target Audience
- **Demographics:** 28–55, ~55% female, commute and evening players, phone-first, low twitch-skill expectation. Overlaps the nuts-and-bolts and pin-puzzle audiences and the broader "tidying" cluster (sorting, decluttering, restoration content viewers).
- **Motivation profile:** "order from chaos" tidiers first (they play to feel a mess resolve under their fingers), light planners second (they enjoy being two moves ahead without time pressure), collectors third (the workshop gives their effort a permanent, visible result).
- **Player archetypes:** The Commuter (2–4 min bursts, needs a complete satisfying unit per board), The Evening Untangler (20–30 min wind-down, chases machine completion), The Completionist (albums, badges, every part of every machine).
- **Comparable-audience references:** players who already spend on unscrew, pin-pull, and sort-puzzle titles; watchers of restoration and satisfying-cleaning short-form video.

### Why People Will Love It
1. **The verb is inherently pleasurable.** Unscrewing is rotation + resistance + release — a fidget-toy loop with haptic ticks that feels good on the 1st and the 1,000th screw.
2. **Two screws left is unleaveable.** Boards are engineered so the last stretch is visible and close (Zeigarnik pull baked into layout design).
3. **Plates falling is paid-off curiosity.** Every dropped plate answers "what's under there?" and asks it again one layer down.
4. **Scarce collector slots make them feel smart.** Wins come from ordering, not speed — competence without stress for a 28–55 audience.
5. **Near-miss tray saves are heart-in-throat, then relief.** The overflow warning and the save-me rescue create memorable peaks without punishing exits.
6. **The workshop makes effort permanent.** Levels evaporate; a restored gramophone that actually plays stays forever.
7. **Golden bolts are a lottery ticket embedded in skill play.** Rare, gleaming, and always for the machine you are currently rebuilding.
8. **Sessions end clean.** A board is 60–90 seconds; there is always a natural exit after a win — the game respects the commute.

### Core Gameplay Loop

```
 [Scan board] -> [Plan color order] -> [Tap screw] -> [Ratchet spin + haptics]
      ^                                                        |
      |                                                        v
 [New layer revealed] <- [Plate falls, physics clatter] <- [Screw lands in bar/tray]
      |                                                        |
      |                                                        v
      +---------------- [Bar packs away, next color slides in] +
                                   |
                                   v
              [Final screw: slow-mo turn -> board clear -> parts crate]
```

Beat-by-beat (typical 75-second board): 0–6s scan the stack and the three active bars; 6–50s a rhythm of tap → spin → clatter, punctuated every ~8 seconds by a bar packing away (small completion hit); ~50s the tray tightens to 4/5 and the pulse rises; 55–70s the player opens the right color, drains the tray, and the board tips into cascade; final screw triggers a slow-motion quarter-turn, the last plate clatters off, parts burst toward the workshop meter. Win screen: gears, part crate, next-machine progress — one tap to the next board.

## 2. Psychology Analysis

The design intent: every principle below is implemented in a screw, a plate, a bar, or a machine — never as an abstract system. The five leads (Zeigarnik, Completion Bias, Flow, Loss Aversion, Variable Rewards) carry the deepest treatment because they map directly onto the second-by-second experience.

### Zeigarnik Effect — the two-screws-left board (lead)
An interrupted task occupies the mind until it is closed. Unscrewed! engineers interruption at the micro scale: board layouts are authored so the final 2–3 screws are visible early but unreachable until the stack above them clears — the player watches their own unfinished business the whole board. At the session scale, quitting mid-board preserves exact state, and the app icon badge plus resume screen show the literal remaining screw count ("2 screws left"). Mid-board leavers get one respectful nudge (see Section 7) that names the board and the count, because a specific open loop pulls harder than a generic "come back." At the meta scale, the workshop wall always shows the current machine with silhouetted missing parts — a permanently open loop that only fills by playing. Player benefit: closure feels earned and frequent. Business benefit: mid-board resume rate is a direct D1 lever; target ≥70% of abandoned boards resumed within 24h.

### Completion Bias — the closure cascade (lead)
People disproportionately favor finishable tasks and feel a spike when a unit visibly closes. Unscrewed! nests four closure loops so something completes every few seconds: screw seated in a slot (~every 3s), bar packed away (~every 8s), plate dropped (~every 10s), board cleared (~every 75–90s), machine part earned (~every 3rd win), machine finished (~every 2–14 days). The art of the game is that these loops interlock — packing a bar often frees a plate, which reveals the screws that pack the next bar. The result screen always closes with a progress tick on the current machine so no win is ever "just a win." Player benefit: constant, honest sense of getting somewhere. Business benefit: closure cadence is the engine behind 3–5 sessions/day; a session that ends on a completed unit re-cues the next one.

### Flow State — 60–90 second boards with clean escalation (lead)
Flow needs clear goals, immediate feedback, and challenge matched to skill. Every board states its goal implicitly (empty the stack), feedback lands within 100 ms of every tap (Section 12), and difficulty is tuned per band (Section 6) so the win rate stays between 72% and 92% depending on phase. Boards never introduce two new mechanics at once; hard boards are followed by one or two breathers. No timer exists outside the Rust Rush event — pressure comes from the tray, which the player controls, not from a clock, which they do not. Sessions naturally chain 5–9 boards because each board is one flow unit with a crisp entry and exit. Player benefit: the wind-down feeling the 28–55 audience actually plays for. Business benefit: flow-length sessions produce the 9–12 minute average session and the ad capacity (Section 8) without irritation.

### Loss Aversion — the tray at 4/5 (lead)
Losses loom roughly twice as large as equivalent gains. The parts tray is the game's loss-aversion instrument: it fills visibly, hole by hole, and at 4/5 the tray rim glows amber, the music thins, and haptics add a low warning pulse. The player feels the board slipping — then either plans their way out (competence spike) or takes the save-me: one rewarded ad or 60 Brass adds a temporary sixth tray hole and a 15-second grace of highlighted legal moves, once per board. Crucially, failure costs only the 1–3 minutes invested — no lives, no energy, no streak damage on a single loss — so the aversion stays motivating, not punishing. Player benefit: high stakes, low cruelty. Business benefit: the save-me is the highest-intent rewarded placement in the genre; target 55–65% acceptance at overflow (Section 8), and near-miss boards measurably raise next-board start rate.

### Variable Rewards — mystery screws, golden bolts, and the next plate (lead)
Fixed rewards habituate; variable ones keep anticipation alive. Unscrewed! varies rewards on three axes. Content: every dropped plate reveals an unknown layer (small surprise, ~every 10s). Mechanics: mystery screws hide their color until freed — a controlled gamble the player chooses to time. Loot: part crates on every 3rd win contain 1 part weighted toward the current machine (70%), any-machine (25%), or a golden bolt (5%); golden bolts also drop from gilded plates roughly every 10 boards with a pity guarantee at 12 (remote-config tunable). The slot-machine moment is honest — odds are stated on the crate screen. Player benefit: opening a crate stays exciting for months. Business benefit: variable part drops power the 2× parts rewarded ad (the single most accepted RV placement, projected 2.5–3.5 shows/DAU) and stretch machine completion into a D30 arc.

### Goal Gradient Effect
Effort accelerates as the goal nears. Visible everywhere: bars show 2/3 slots filled, the board's remaining-screw counter ticks down in the HUD, machine albums show 10/12 parts with the missing two silhouetted. Level chapters end at round numbers (…38, 39, 40 → chapter badge) and the last board before a machine completes is flagged "Final part in reach." Business benefit: the gradient converts "one more board" into 2–3 more boards at session end, lifting boards/DAU without any timer pressure.

### Endowed Progress
People finish what feels already started. Every new machine album begins with the chassis pre-mounted ("Frame: found in the attic — 1/12 parts"), so restoration starts at 8%, never 0%. New collector bars slide in pre-seeded with any matching screws waiting in the tray — progress the player "already made." The Restoration Pass grants tier 1 instantly on first open. Business benefit: endowed starts raise album engagement and pass attach; a 0% bar is the least-clicked object in mobile UI.

### Curiosity Gap
The stack is a stack of questions. Lower layers are partially occluded — a glint of teal under the steel plate, half a gilded edge showing. Level previews tease "Something's shining under layer 4." Mystery screws are the purest gap: the player pays attention (and tray risk) to close it. The workshop teases the next machine as a dusty tarp-covered silhouette with three visible clues (a handlebar? a pedal?). Business benefit: curiosity is the cheapest re-engagement hook the game has — it costs content authoring, not economy.

### Peak-End Rule
Sessions are remembered by their peak and their end. The engineered peak is the final-screw ritual: slow-mo quarter-turn, plate physics clatter, parts bursting to the meter (Section 12). The engineered end: after a win, the "Next board" button is calm and the "Back to workshop" button glows softly — the game invites ending on a win at the workshop, where completed machines hum and the current one visibly waits. Interstitials never run on the last board of an event or after a machine completion, protecting the end memory. Business benefit: sessions that end on the workshop screen return 12–18% more often same-day (to be validated in soft launch cohorts).

### Collection Psychology
Humans complete sets. The workshop is a chapter-album system: each machine is an album (12–28 parts) organized in named sets (Gramophone: Horn set, Motor set, Cabinet set). Parts have rarity frames, duplicates convert to gears at stated rates, and completed machines animate permanently — the gramophone plays a period tune, dust motes drift in its light shaft. Albums multiply retention for this exact audience: tidiers become curators. Business benefit: album completion is the D30 spine; collectors are the highest LTV cohort in comparable audiences.

### Competence, Autonomy & Mastery (Self-Determination Theory)
Competence: win by planning; the game surfaces mastery with par times, "no-tray-used" badges, and a subtle "Clean Clear" stamp when the tray never passed 2/5. Autonomy: boosters are always optional, boards can be replayed for stars, and the workshop lets players choose which machine to restore first once two are open (level 60+). Mastery visibility: the profile shows lifetime screws freed, clean clears, and fastest board. Nothing in the core loop is pay-gated; a skilled free player can clear every board. Business benefit: perceived skill fairness is the #1 review-score driver in this genre.

### FOMO
Used sparingly and honestly. Weekend Rust Rush and the biweekly Golden Bolt Hunt are genuinely time-boxed, always pre-announced 48h ahead, and always return on a stated cadence ("Rust Rush returns every Friday") — miss-one-catch-next, never miss-forever. Limited cosmetics rotate back within 2 seasons. No real-money offer ever carries a countdown shorter than 24h, and none target players under 18 flags. Business benefit: cadence FOMO concentrates weekend DAU without training anxiety.

### Habit Formation (cue → routine → reward)
Cue: commute/evening context + the daily first-win double-gears bonus resets at 5:00 local (catches both morning train and evening couch), plus one value-first push at the player's own historical play hour (opt-in, Section 7). Routine: open app → 1 tap into the next board → 3–5 board chain. Reward: gears, a part crate on the 3rd win, and the workshop meter ticking. The loop is stabilized by the Workbench Streak (daily first win), which forgives one missed day per week automatically ("Grease Day"). Design rule: the habit anchor is the first win, not login — we reward doing the satisfying thing, not opening the app.

### Reward Prediction (anticipation vs. delivery)
Dopamine peaks on anticipation, not receipt. The game stretches anticipation deliberately: crates wobble for 0.6s before opening; the gilded plate glints two layers before it is reachable; the pity counter for golden bolts is visible as a wrench meter filling toward "guaranteed find"; machine completion plays a 3-second lights-flicker before the reveal animation. Delivery is then fast and generous — no double-confirm screens between the player and their reward. Business benefit: anticipation assets are cheap juice with measurable session-length effects; delivery speed protects trust.

### Intrinsic vs Extrinsic Motivation
The intrinsic core — the tactile pleasure of unscrewing and the pride of a restored machine — must not be crowded out by payouts. Guardrails: base gear rewards are flat and modest (the fun is not the number); XP-style meters never overlay the board during play; 2× offers amplify rewards the player already earned rather than replacing play with claiming; no "auto-clear board" product exists at any price. Extrinsic layers (pass, events, streaks) always route through playing boards, never around them. Business benefit: intrinsically motivated players are the ones still here at D90 — the payback window for this genre's UA.

### Principle-to-Mechanic Map (build reference)
| Principle | Concrete Expression in Unscrewed! | Primary Metric Moved |
|---|---|---|
| Zeigarnik | Last-screws-visible layouts; mid-board resume + count badge | Resume rate ≥70%, D1 |
| Completion Bias | Nested closures: slot → bar → plate → board → part → machine | Sessions/day 3–5 |
| Flow | 60–90s boards, 100 ms feedback, banded win rates 72–92% | Avg session 9–12 min |
| Loss Aversion | Tray at 4/5 warning state; save-me rescue | RV accepts, next-board rate |
| Variable Rewards | Mystery screws, gilded plates, weighted part crates | 2× parts RV, D30 |
| Goal Gradient | 2/3 bars, screw countdown, 10/12 albums | Boards per session |
| Endowed Progress | Albums start 1/12; pre-seeded bars; pass tier 1 free | Album engagement, pass attach |
| Curiosity Gap | Occluded layers, tarp-covered next machine | Next-board start rate |
| Peak-End | Final-screw slow-mo; workshop exit ritual; no ads on peaks | Same-day return |
| Collection | Machine albums with sets, rarity, living dioramas | D30 8–11% |
| SDT | Clean Clear stamps, par stars, optional boosters, machine choice | Review score ≥4.5 |
| FOMO (honest) | Cadenced events that always return; ≥24h offer windows | Weekend DAU lift |
| Habit | 5:00 reset, first-win anchor, Grease Day forgiveness | D7 18–22% |
| Reward Prediction | Crate wobble, pity wrench meter, glinting gilded plates | Session length |
| Intrinsic Protection | Flat gear rewards, no auto-clear product, play-first routing | D90 retention |

### The Ethical Line
Unscrewed! builds engagement on satisfaction, not compulsion. Concrete commitments: no energy system and no punishment for leaving mid-board; failure costs time only, never streaks or currency; all crate odds published in-game; no countdown pressure on real-money purchases (minimum 24h offer windows, none for suspected minors); spend-pacing awareness — a soft "you've bought 3 offers today, everything here is earnable free" notice at $19.99/day (remote-config tunable), with purchase-limit self-serve controls in settings; save-me is offered once per board, never chained; quiet hours on all notifications (22:00–09:00 local, on by default); ad-free purchase is permanent and honest. We measure success by players who return because the bench feels good — churn from respect is acceptable; churn from resentment is not.

## 3. Complete Gameplay Loop

### Install → First Open (retention job: prove the fantasy in under 20 seconds)
Store page leads with a 15s video: thumb taps, screw spins, plate clatters, final-screw slow-mo. First open: no splash carousel, no account wall — logo (1.5s) straight into Board 1 already on screen with one pulsing screw. Time-to-first-tap target: <8s from app open; time-to-fun (first plate falls): <20s. Total download-to-playing budget: under 60 seconds on a mid-tier Android.

### Tutorial (Boards 1–5; retention job: 94% completion)
Board 1: 6 screws, 2 plates, 2 colors, one pulsing hint — zero text. Board 2: introduces the tray with a single forced off-color screw ("No bar for teal? It waits in the tray."). Board 3: bar packing and the queued-bar preview. Board 4: first plate physics reveal moment, celebrated. Board 5: first full board with mild tray pressure and the first part crate. Every instruction is a highlight + 4-word label, dismissed by doing. Skip logic: any player who acts before the hint fires never sees that hint. Full flow in Section 14.

### First Win → First Session Close (retention job: plant the meta hook)
The Board 5 crate opens the workshop tease: "Found: Gramophone Crank (1/12) — someone abandoned a beautiful machine here." The workshop itself unlocks at level 9, ~7 minutes in, when the player has 2–3 parts already banked (endowed progress). First session typically runs 9–14 boards (12–18 minutes — deliberately above steady-state; day-1 appetite is the cheapest retention we will ever get). Session close screen: the gramophone silhouette with owned parts glowing.

### Second Session Same Day (retention job: convert install to habit seed)
Pulls: (1) the daily first-win double-gears bonus visibly resets at 5:00 local and is flagged "come back after 5:00"; (2) if the player left mid-board, resume state + one push at their exit +4h ("2 screws left on Board 12"); (3) the part crate meter sits at 2/3 wins on purpose after the typical first-session length — one win from a crate. Target: 55% of D0 installs open a second session.

### Daily Habit, stabilized (weeks 1–2; retention job: D7)
Minute-by-minute of the modal 11-minute session: 0:00 open → workshop glance (machine progress, streak flame); 0:20 board chain begins; ~2:00 win #1 (double gears claimed, daily missions tick); ~4:00 win #2; ~5:30 win #3 → part crate → optional 2× parts RV; ~7:00 hard board — tray reaches 4/5, save-me moment or clean escape; ~9:30 win #5, chapter or event meter progress; 10:30 workshop exit ritual — mount new parts, watch the machine hum, close app on a completed unit. Repeated 3–5×/day = 20–26 boards.

### Long-Term Progression (weeks 2–8; retention job: D30)
The sewing machine (levels 41–90) and motorbike (91–160) arcs stretch part rarity; hard-band boards introduce linked bolts, glass plates, and mystery screws (Section 6 schedule); the Workbench League (Section 11) starts mattering; Rust Rush and Golden Bolt Hunt structure the week. The player's identity shifts from "clearing boards" to "restoring the motorbike by Sunday."

### Late Game (months 2+; retention job: keep mastery fresh)
Expert boards (401+) are mixed-mechanic set pieces with authored cascades. Star-replay of old chapters (par time + clean-clear stars) gives completionists a second lap. The clock tower and biplane are multi-week restorations with epic parts gated behind hard boards and events. Machine Marathon gives veterans a community stage monthly.

### Endless Play (retention job: never say "you're done")
Systems that do not exhaust: procedural-assisted level pipeline (60–80 new boards/week, Section 6); rotating event calendar (Section 9); post-biplane machines shipped one per ~3 weeks (Section 18); workshop cosmetics and seasonal re-themes; league seasons reset weekly. The content promise: a player clearing 25 boards/day at D180 always has unseen boards ahead of them.

## 4. Progression System

### Phase Definitions
| Phase | Levels | Player State | What Unlocks |
|---|---|---|---|
| Beginner | 1–20 | Learning the verb; ~98% win rate; sessions 12–18 min | Tray (2), bar queue (3), part crates (5), workshop + gramophone (9), daily missions (12), rusted screws (18), streak (20) |
| Intermediate | 21–120 | Planning consciously; 85–90% win rate | Boosters staggered (24–48), Restoration Pass (25), linked bolts (30), golden bolts (35), glass plates (45), league (50), mystery screws (60) — full table below; sewing machine arc (41), second-machine choice (60) |
| Advanced | 121–400 | Fluent; 78–85% win rate; chases stars and events | Glass plates already live (45); 4-bar wide boards (80); epic parts (121); motorbike (91) and clock tower (161) arcs; Rust Rush ladder top division |
| Expert | 401+ | Mastery identity; 72–80% win rate | Set-piece boards, biplane arc (251–360), prestige workshop cosmetics, Tinkerer badges |

### Unlock Schedule
| Feature | Gate | Why Gated There |
|---|---|---|
| Parts tray | Board 2 | Core tension, taught by one forced screw |
| Part crates | Level 5 | Meta seed inside the first session |
| Workshop + Gramophone album | Level 9 | Hook lands after competence, before novelty fades |
| Daily missions | Level 12 | Habit scaffolding once the verb is fluent |
| Rusted screws | Level 18 | First mechanic twist at first competence plateau |
| Streak ("Workbench Streak") | Level 20 | Only meaningful once D2+ return exists |
| Oil Can booster | Level 24 | Sold as the answer to rust the player has felt |
| Restoration Pass | Level 25 | Monetization after value proof, pre-D7 |
| Linked bolts | Level 30 | Sequencing depth for fluent players |
| Undo Wrench booster | Level 32 | Answers self-inflicted tray mistakes |
| Golden bolts (gilded plates) | Level 35 | Rarity lands once crate rhythm is internalized |
| Magnet booster | Level 40 | Power tool once boards are big enough to warrant it |
| Glass plates | Level 45 | Order-consequence mechanic for planners |
| Spare Rack booster | Level 48 | Pre-board planning purchase |
| Workbench League | Level 50 | Comparison only after skill identity forms |
| Mystery screws | Level 60 | Risk mechanic for confident players |
| 4-bar wide boards | Level 80 | Screen-density ceiling raised late |

### Difficulty Scaling Rules
Screw count 12→45, colors 4→8, layers 3→9 across phases; never raise two axes on consecutive boards; every new mechanic gets 3 teaching boards at ≤5% fail before mixing. Fail-rate governor: if a board's live fail rate exceeds its band ceiling (Section 6) by 5pts for 48h, remote config swaps in the authored easier variant.

### Reward Pacing Rules
A "big moment" (chapter badge, machine part milestone, machine completion, event reward, league result) lands at least every 2 days of modal play; machine completions pace 2 days (gramophone) → 5 (sewing) → 9 (motorbike) → 16 (clock tower) → 24 (biplane), each with a stated-in-album target so anticipation is legible.

### The Skill Curve
The trained skill is **decomposition ordering**: reading a 3D stack, predicting reveal chains, and sequencing colors against scarce slots. Mastery is made visible through par-time stars, Clean Clear stamps (tray never past 2/5), the profile's lifetime counters, and league placement — not through bigger numbers on the same buttons.

## 5. Economy Design

### Currency Map
| Currency | Type | Earned From | Spent On | Daily Free Earn | Daily Sink Pressure |
|---|---|---|---|---|---|
| Gears | Soft | Board wins, missions, streak, duplicates | Boosters, event retries, cosmetic tier 1 | ~850 | ~900–1,100 (soft deficit) |
| Brass | Hard | IAP, weekly missions, pass, achievements, league | Save-me, booster bundles, golden bolt top-up, cosmetics | ~30/week free | Episodic (save-me 60) |
| Machine Parts | Collection | Part crates (every 3rd win), events, pass | Mounted into machine albums (not spendable) | ~6–7 parts | Album slots |
| Golden Bolts | Special | Gilded plates (~1/10 boards, pity 12), crates (5%), events | Keystone slots (final 2–4 slots per machine) | ~2/day | 6–24 per machine |
| Blueprint Stamps | Season | Daily missions (30), wins (1 each, cap 25), events | Restoration Pass tiers (45/tier) | ~50 | 30 tiers / 28 days |
| Toolbox Keys | Keys | 3 consecutive wins without a fail = 1 key (cap 3/day) | Toolbox Vault bonus board (3 keys) | ~2 | Vault every ~1.5 days |
| Boosters | Consumable | Gears purchase, vault, events, pass, free daily RV | Consumed in/before boards | 1–2 free | 2–6 on hard bands |

### Energy — deliberately absent
No energy, no lives. Rationale: (1) the audience plays 3–5 short sessions/day — an energy cap would tax exactly the behavior we want; (2) failure already self-limits (a fail costs 1–3 minutes and re-queues the board); (3) monetization concentrates on save-me, boosters, and parts acceleration instead of gating play. The knock-on rule: because play is unlimited, all daily bonuses cap (double gears 1×, key earns 3×, win-stamps 25×) so botting/grind cannot inflate the economy.

### Tickets — deliberately folded into Keys
No separate event-ticket currency: all events are free-entry (attendance is the point of LiveOps), and gated bonus content runs through Toolbox Keys instead. One gate currency keeps the wallet legible for a casual audience; a second would add friction without adding a decision.

### Booster Pricing (soft currency, hard top-up)
| Booster | Effect | Gear Price | Brass Top-up (if gears short) |
|---|---|---|---|
| Oil Can | Instantly loosens one rusted screw | 150 | 15 |
| Undo Wrench | Returns last screw from tray to board | 100 | 10 |
| Magnet | Pulls all screws of one chosen color into their bar/tray | 250 | 25 |
| Spare Rack | +1 tray hole for this board (pre-board) | 200 | 20 |
| Save-me | +1 temporary tray hole + 15s guidance, once/board | RV (primary) | 60 |

Top-up rule: the store never converts brass→gears directly; the buy button simply completes a booster purchase when gears are short (transparent line item: "120 gears + 8 brass"). This keeps gears meaningful while removing dead-end friction.

### Daily & Weekly Reward Tables
| Daily Source | Amount |
|---|---|
| First win of the day (double gears) | +30 gears bonus |
| Board wins (~19 × 30 avg) | ~570 gears |
| Daily missions (3 × 40 gears + 10 stamps each) | 120 gears, 30 stamps |
| Streak day tick | 20–60 gears (scales to day 7) |
| Toolbox Vault (~0.7/day) | ~90 gears + 1 booster |
| Free daily RV Toolbox | 1 random booster |

| Weekly Source | Amount |
|---|---|
| Weekly mission chest (12 missions) | 20 brass + 300 gears + 2 boosters |
| League placement (bracket of 50) | 5–40 brass by tier |
| Rust Rush milestones (weekend) | ~150 gears, 1–2 boosters, 10 brass, 1 golden bolt (rung 20) |
| Achievements (amortized) | ~10 brass |

### Pinch Points (designed, monitored)
1. **Hard-band booster squeeze (levels 120+):** hard boards invite 1–2 boosters; free earn covers ~4 boosters/day vs. ~5–6 desired — the gap is the RV Toolbox and small brass top-ups. Monitored via booster_deficit metric; must not exceed 2× on non-payers.
2. **Golden bolt keystone gap:** each machine's final slots need bolts at roughly 1.4× natural drop pace, closing with event earns or brass top-up (150 brass/bolt, hard-capped 2 purchased bolts per machine so collection stays play-first).
3. **Stamp finish line:** free track completes at ~26/28 days of modal play; premium track needs the +5 stamp daily RV or weekend events — a lean-in, not a wall.

### Balancing Rules
- Payer vs. non-payer progression ratio: payers may finish a machine at most 2.0× faster (bolt purchase cap + no part purchases beyond crate doublers). Verified per cohort weekly.
- Free-user booster earn floor: ≥1.5 boosters/day through vault + RV + events, so hard bands never read as paywalls.
- Win gear reward is flat per band (28/30/34/38) — difficulty is never "paid more to suffer more," keeping replay of easy boards non-optimal but not punished.

### Anti-Inflation / Anti-Hoarding Levers
Duplicates convert at declining rates (1st dupe 40 gears, 4th+ 15); gear wallet soft cap at 5,000 (earnings above display a "spend prompt," never confiscation); booster inventory cap 9 each; seasonal cosmetic gear-sink shop (tier 1 items 500–1,500 gears) absorbs veteran surplus; all drop rates and prices remote-config tunable with a 24h change-notice banner for player-facing prices.

## 6. Level Design Philosophy

### Difficulty Curve Shape
Waves, not a ramp. The macro curve rises across chapters, but locally every 10-board block follows tension → release: roughly 6 easy-to-medium boards, 2 hard, 1 breather, 1 showcase or skill-check. A player should end most sessions on a save, a near-miss escape, or a showcase cascade — never on three hard fails in a row (the sequencer forbids consecutive hard boards below level 200).

### Banding & Target Fail Rates
| Band | Where It Lives | Target Fail Rate | Feel |
|---|---|---|---|
| Easy | ~55% of boards; all of 1–15 | 0–3% | Rhythm, tidying, breathers |
| Medium | ~30% of boards from level 16 | 8–12% | One real planning decision |
| Hard | ~12% from level 40 | 18–25% | Tray hits 4/5; save-me territory |
| Showcase / skill-check | ~3%, chapter ends | 22–30% first attempt | Set-piece cascades, star chases |

First 15 levels: fail rate ≤1%, no interstitials (Section 8), tutorial completion target 94%.

### Pattern Introduction → Mastery → Mixing
| Mechanic / Pattern | Introduced | Teaching Boards (≤5% fail) | Mastery Checks | Freely Mixed From |
|---|---|---|---|---|
| Color scarcity (tray discipline) | Board 2 | 2–5 | 15, 22 | 16 |
| Layer reveal planning | 4 | 4–8 | 20 | 16 |
| Rusted screws (2 taps / Oil Can) | 18 | 18–20 | 28, skill-check 35 | 24 |
| Linked bolts (sequence chains) | 30 | 30–32 | 39 | 38 |
| Gilded plates (golden bolts) | 35 | 35 | — (reward, not threat) | 35 |
| Glass plates (order consequence) | 45 | 45–47 | 55, showcase 60 | 52 |
| Mystery screws (hidden color) | 60 | 60–62 | 70 | 68 |
| 4-bar wide boards | 80 | 80–82 | 90 | 88 |
| Dual-mechanic set pieces | 120 | 120–123 | chapter finals | 130+ |

### Breathers, Skill-Checks, Showcases
- **Breather boards** (every ~10): oversized screws, generous bars, guaranteed cascade finish — pure ASMR, resets frustration after hard boards.
- **Skill-check boards** (chapter mid-points): one mechanic isolated at full difficulty; failing twice triggers an optional 15s ghost-hint replay (no reward penalty).
- **Showcase boards** (chapter finals): authored so the last 8–10 screws chain-collapse the whole remaining stack — the marketing clip generator, and the board players share (Section 11).

### Production at Scale
- Pipeline: in-house Board Forge tool — designers author plate stacks and color graphs; a solver bot validates solvability, counts forced-move depth, and scores predicted fail rate within ±4pts (calibrated against live data monthly).
- Throughput: 2 level designers produce 60–80 validated boards/week (launch bank: 600 boards ≈ 4–6 weeks of top-percentile play ahead of the pipeline).
- Validation: every board passes (1) solver 100% solvability with zero-booster line, (2) bot fail-rate within band, (3) 20-player playtest panel for feel on hard/showcase boards.
- Live tuning: per-board analytics (fail %, quit %, save-me %, duration) reviewed weekly; out-of-band boards hot-swapped to authored variants via remote config within 48h.

## 7. Retention System

### Daily Login vs. Daily First Win
Login rewards exist but are deliberately modest; the real daily anchor is the **first win of the day** (double gears +30, streak tick, mission progress). We reward the satisfying act, not the app open.

| Day (weekly login arc) | Reward |
|---|---|
| 1 | 40 gears |
| 2 | 60 gears |
| 3 | 1 Oil Can |
| 4 | 80 gears + 5 stamps |
| 5 | 1 Undo Wrench |
| 6 | 100 gears |
| 7 | Toolbox Key + 10 brass + weekly chest visual |

### Workbench Streak (with forgiveness)
- Streak = consecutive days with ≥1 board win. Rewards scale 20→60 gears/day by day 7, then flat with a weekly 10-brass bonus.
- **Grease Day:** one automatic missed-day forgiveness per rolling 7 days — the streak flame "greases over," it does not break.
- Second miss within the week: streak pauses (not resets) for 48h; an RV restore is offered once ("Re-light the workbench"). Hard resets only after 3+ missed days — and even then the streak counter shows "best streak" permanently, so history is never erased.

### Missions & Quests
- **Daily (3, rotate from a pool of 14):** e.g., "Pack 12 bars," "Clear 5 boards," "Free 8 rusted screws," "Finish a board with an empty tray." Each: 40 gears + 10 stamps. All completable inside ~20 minutes of normal play; none require boosters or spending.
- **Weekly (12, mixed difficulty):** e.g., "Earn 3 Toolbox Keys," "Collect 5 machine parts," "Clean Clear 4 boards." Chest: 20 brass + 300 gears + 2 boosters.
- Design rule: missions describe things players already do, slightly stretched — they aim behavior, never distort it (no "fail 3 boards" style perversity).

### Achievements
Lifetime ladder ("Certified Tinkerer" track): screws freed (1k/10k/100k), machines completed, Clean Clears, event trophies. Each tier: brass (5–25) + a workshop wall plaque — visible in the diorama, feeding identity, not power.

### Collections / Albums
The workshop machine albums are the collection spine (full design in Section 10): per-machine part sets, rarity frames, duplicate conversion, completion dioramas. Album screens are reachable in one tap from the win screen whenever a part drops.

### Events Cadence (weekly rhythm)
| Slot | Event | Cadence |
|---|---|---|
| Fri–Sun | **Rust Rush** — speed-unscrew ladder, 30 rungs, par-time boards | Weekly |
| Tue–Wed (alt weeks) | **Golden Bolt Hunt** — hidden bolts in standard levels, 20-bolt meter | Biweekly |
| Last weekend / month | **Machine Marathon** — community co-op restoration of Steam Locomotive No. 9 | Monthly |
| Daily 19:00–22:00 local | **Night Shift** — 2× machine parts window | Daily micro-event |
| Rotating 24h | **Blueprint Bounty** — 3 mutator boards (all-mystery, rust-storm, glass-floor) | 2×/week |

### Restoration Pass (season structure)
28-day seasons themed to an era ("Age of Brass," "Radio Days"). 30 tiers, 45 stamps/tier; free track: gears, boosters, 15 brass, 2 golden bolts; premium ($4.99): 220 brass total, 6 golden bolts, exclusive workshop cosmetic set (e.g., neon "OPEN" sign, era wallpaper), 2× part crates at tiers 10/20/30. Tier 1 unlocks instantly on first open (endowed progress). Catch-up: stamps from any 5 wins/day, missions, and a +5 stamp daily RV; the final tier is reachable by ~day 26 of modal play.

### Limited-Time Rewards
Event cosmetics (Rust King Wrench trophy, Marathon contributor plaque) are time-boxed but return within 2 seasons via the cosmetic shop (stated on the item). Golden-bolt event caches are one-time per event run.

### Comeback Flows
| Lapse | Trigger & Offer |
|---|---|
| 3 days | Push (if opted in) + "dusty workshop" state: cobwebs on the bench, wiped by 1 win; 2× parts for next 3 boards |
| 7 days | Welcome-back crate: 5 parts (current machine weighted), 100 gears, 2 Oil Cans; streak restored to pre-lapse tier |
| 30 days | "Grand Reopening": machine progress intact and celebrated, 1 free golden bolt, 3-board refresher of any mechanics shipped since, one 50%-value booster bundle (real discount, shown against standing price) |

### Push Notifications (opt-in, value-first)
Caps: max 2/day total (1 game-state + 1 event), quiet hours 22:00–09:00 local enforced by default, per-category toggles in settings, auto-mute any category ignored 5× in a row. Example copy (verbatim):
1. "2 screws left on Board 214. That board isn't going to finish itself."
2. "Your gramophone is one part away — tonight's first win drops a crate."
3. "Rust Rush ends at midnight. You're 2 rungs from the Oil Tin trophy."
4. "Night Shift is on until 10pm: every board pays double machine parts."
5. "Day 6 of your Workbench Streak. One board today keeps the flame lit."
6. "The workshop's gone quiet. The motorbike is 4 parts from its first ride." (lapsed 3–7d only)

### Re-Engagement Beyond Push
Email digest (monthly, opt-in) showing the player's workshop diorama render; platform features (iOS Live Activity for Rust Rush rung status; Android widget showing current machine part count); paid re-engagement only for lapsed 14d+ payers with a no-strings crate deep link.

## 8. Monetization Plan

Stance: rewarded-video-forward. Ads are opt-in value exchanges wrapped in game fiction; interstitials are a bounded tax on wins only; IAP removes friction or accelerates collection — never buys wins outright.

### Rewarded Video Placements (each with its psychology)
| Placement | Trigger | Reward | Psychology | Frequency Cap |
|---|---|---|---|---|
| Save-me | Tray overflow moment | +1 temp tray hole + 15s guidance | Loss aversion at its peak; rescues sunk effort | 1/board |
| 2× Part Crate | Every 3rd-win crate | Doubles crate contents | Amplifies an owned reward (endowment); no ad = still paid | 4/day |
| Free Toolbox | Daily, from workshop shelf | 1 random booster | Daily gift ritual; habit cue | 1/day (2 with No-Ads pack) |
| Spare Slot | Pre-board on hard bands | Spare Rack effect free | Planning players buy insurance with time | 2/day |
| Double First-Win Gears | First win of day | +30→+60 gears | Sweetens the habit anchor | 1/day |
| +5 Stamps | Pass screen, daily | Pass progress | Goal-gradient assist near tiers | 1/day |
| Bolt Re-roll | Part crate showing dupe | Re-roll a duplicate part once | Rescues the worst crate outcome; protects crate trust | 2/day |

Projected RV shows/DAU: 4.5–6.0. Fill from 2 mediated networks minimum; eCPM planning band $12–18 (T1), $4–7 (T2/T3).

### Interstitial Rules (exact)
- **Only after win screens.** Never after a fail, never mid-board, never on first board of a session.
- **Cooldown:** 90s minimum since any ad (remote-config tunable; 120s test planned, Section 17).
- **Never zones:** levels 1–15; within 3s of an RV; after machine completions; final board of any event; during Night Shift's last 10 minutes; for No-Ads owners.
- **Caps:** 8/day hard cap; skippable at 5s where network allows.
- Projected interstitials/DAU: 2.0–3.0 → total ads/DAU 6–9 (RV-heavy mix ≥60% RV, matching the KPI band).

### Banner Policy
None. Banners pollute the bench aesthetic, cost thermal headroom on the physics scene, and cannibalize interstitial eCPM for pennies. The screen belongs to the screws.

### Offer Wall
Not at launch. The 28–55 tidier audience skews low-tolerance for task walls, and offer walls import support burden (missing credits) that damages review scores. Revisit post-launch only if T2/T3 ad LTV underperforms by >20% vs. model.

### IAP Catalog
| Item | Price | Contents / Effect | Why a Player Buys (psychology) | Fairness Guardrail |
|---|---|---|---|---|
| Starter Kit | $2.99 | 300 brass + 5 Oil Cans + 3 Spare Racks + 1 golden bolt | First hard-band friction meets a one-time obvious deal | One per account; no countdown; shown only after level 12 and a first fail |
| No-Ads | $6.99 | Removes interstitials forever; keeps opt-in RV; +1 daily Free Toolbox | Buys calm; the RV bonus makes it feel additive, not defensive | Permanent, restorable across devices; RVs stay 100% optional |
| Restoration Pass | $4.99/season | Premium track (Section 7) | Collection acceleration + exclusive cosmetics for the curator identity | Final tier reachable by day 26 free-modal play; cosmetics return in shop after 2 seasons |
| Brass Pouch → Crate ladder | $1.99 / $4.99 / $9.99 / $19.99 / $49.99 / $99.99 | 120 / 340 / 750 / 1,650 / 4,500 / 9,800 brass | Standard ladder; value/$ rises 60→98 brass | No first-purchase-only inflation lies; ladder printed in store |
| Golden Bolt (single) | 150 brass | 1 golden bolt for current machine | Keystone gap closure near machine completion | Hard cap 2 purchased bolts/machine — collection stays play-first |
| Weekend Toolbelt | $3.99 | 8 boosters mixed + 30 stamps | Event-weekend convenience | Identical value always; "weekend" = availability window ≥72h, no fake scarcity |
| Cosmetic packs | $1.99–$7.99 | Workshop wallpapers, bench skins, machine paint schemes | Identity & diorama pride | Zero gameplay power |

### VIP / Subscription — not at launch
A recurring VIP tier is deferred: this audience's first subscription dollar is already contested by the Restoration Pass, and stacking subscriptions at launch muddies the value story. Revisit at month 6+ as a "Master Craftsman" tier (ad-free + daily brass + exclusive bench cosmetics) only if pass attach proves subscription appetite ≥6%.

### Anti-Dark-Pattern Commitments
1. No fake discounts — every "was" price is a real standing price logged ≥14 days.
2. No pay-to-progress walls disguised as difficulty — every board solvable zero-booster, verified by solver bot.
3. No countdowns under 24h on real-money offers; no decoy pricing screens.
4. Spend-pacing awareness: soft notice at $19.99/day; self-serve purchase limits; refund path linked in store screen.
5. No ad bait: save-me never appears unless the rescue genuinely makes the board winnable (solver check).
6. Odds for all crates published; pity timers visible.
7. Age-gated: suspected-minor profiles see no brass ladder promotions and no limited offers.

### Projected Revenue Mix
Launch: ads 55% / IAP 45%. Target by month 6: 50/50 as pass attach (target 6–8% of D7+ actives) and No-Ads (target 2.5% of D30 actives) mature. Blended ARPDAU target band $0.13–0.20 (Section 16).

## 9. LiveOps Roadmap

### Weekly Cadence
- **Mon:** league results + new league week; weekly missions reset; board bank tops up (60–80 new boards staged).
- **Tue/Wed:** Golden Bolt Hunt (alternating weeks) or Blueprint Bounty rotation.
- **Thu:** pass spotlight (mid-season tier gift); shop rotation.
- **Fri–Sun:** Rust Rush ladder; Weekend Toolbelt available; Night Shift runs daily year-round (19:00–22:00 local).

### Monthly Cadence
Week 1: new Restoration Pass season theme. Week 2: Golden Bolt Hunt "double meter" edition. Week 3: quality-of-life release + new cosmetics. Week 4: Machine Marathon (community co-op weekend) + season finale wrap.

### Holiday Events (year map, workshop-themed)
| Event | Window | Content |
|---|---|---|
| Lunar Lantern Workshop | Jan/Feb (2 weeks) | Limited machine: Lantern Carousel; red/gold bench dressing; bolt-lantern board skins |
| Spring Tune-Up | April (10 days) | "Spring cleaning" board set (extra-dusty plates that wipe clean); 2× Clean Clear rewards |
| Summer Road Trip | July (2 weeks) | Motorbike sidecar cosmetic line; postcard board backdrops; Rust Rush "Route 66" edition |
| Harvest Gearworks | October (10 days) | Limited machine: Cider Press; amber twilight lighting preset |
| Frost & Chrome | December (3 weeks) | Limited machine: Winter Music Box; snow-dusted workshop; advent-style 24-day mini calendar |
| Anniversary Open House | Launch month | Free cosmetic for all; "greatest boards" showcase playlist; double golden bolt weekend |

### Special Themes & Community
Machine Marathon each month targets a community machine (Steam Locomotive No. 9 first): global part-donation meter (e.g., 40M parts), personal contribution threshold (40 parts) for the contributor plaque + 60 brass; live progress bar on the event screen and in the workshop window (the locomotive visibly assembles in the town square backdrop).

### Content Pipeline (who makes what, weekly)
- 60–80 validated boards — 2 level designers + Board Forge solver (Section 6).
- 1 event configuration (reuse of 5 templated event frameworks) — 1 LiveOps designer via Foreman CMS, no client release needed.
- 2–4 cosmetics + seasonal dressing — 1 artist (shared with marketing).
- 1 machine album every ~3 weeks post-biplane — 1 artist + 1 designer (bank of 6 machines maintained ahead of live).

### Example 12-Week LiveOps Calendar
| Week | Fri–Sun | Midweek | Special |
|---|---|---|---|
| 1 | Rust Rush | Blueprint Bounty ×2 | Season "Age of Brass" opens |
| 2 | Rust Rush | Golden Bolt Hunt | — |
| 3 | Rust Rush | Blueprint Bounty ×2 | Cosmetic drop: Enamel Sign set |
| 4 | Machine Marathon | Golden Bolt Hunt | Season finale + wrap rewards |
| 5 | Rust Rush | Blueprint Bounty ×2 | Season "Radio Days" opens |
| 6 | Rust Rush | Golden Bolt Hunt (double meter) | — |
| 7 | Rust Rush | Blueprint Bounty ×2 | QoL release + Harbor teaser |
| 8 | Machine Marathon | Golden Bolt Hunt | Contributor plaque v2 |
| 9 | Rust Rush | Blueprint Bounty ×2 | Season "Aviator's Dawn" opens |
| 10 | Rust Rush (Route edition) | Golden Bolt Hunt | Summer Road Trip begins |
| 11 | Rust Rush | Blueprint Bounty ×2 | Road Trip cosmetics wave 2 |
| 12 | Machine Marathon | Golden Bolt Hunt | Season finale; next-season teaser tarp |

### Future Expansion Hooks
Event frameworks are data-driven, so new mutators (fog boards, mirrored bars) ship without client updates; the workshop window backdrop is a slot for future community builds; pass themes seed future machine wings (Section 18).

## 10. Meta Game

### What It Is — Workshop Restoration
The player inherits a dusty workshop. Boards yield **machine parts** and **golden bolts**; parts mount into per-machine chapter albums; when an album completes, the machine is restored — lights flicker on, the machine animates for the first time (the gramophone spins a record, the motorbike coughs, then purrs), and it lives permanently in the workshop diorama, emitting ambient life (music, ticking, headlight glow, drifting dust motes).

### How Core-Loop Currency Feeds It
- **Part crates:** every 3rd win; contents 70% current-machine part, 25% any-machine part, 5% golden bolt (odds published). 2× via rewarded ad.
- **Golden bolts:** gilded plates in boards (~1/10, pity at 12), crates, event caches; they fill each machine's final keystone slots — the "engine" of the machine.
- **Gears** buy nothing in the meta directly (protects collection integrity); duplicates convert back to gears (40→15 declining).

### Collection / Completion Structure
| Machine | Levels Arc | Parts (sets) | Golden Bolts | Modal Completion |
|---|---|---|---|---|
| Gramophone | 9–40 | 12 (Horn / Motor / Cabinet) | 6 | ~2 days |
| Sewing Machine | 41–90 | 16 (Head / Treadle / Case) | 10 | ~5 days |
| Motorbike | 91–160 | 20 (Engine / Frame / Chrome) | 14 | ~9 days |
| Clock Tower | 161–250 | 24 (Movement / Face / Bells) | 18 | ~16 days |
| Biplane | 251–360 | 28 (Engine / Wings / Cockpit / Livery) | 24 | ~24 days |

Parts carry rarity (Common / Fine / Epic frames); Epics drop only from hard-band boards, events, and the pass — the late-album chase. From level 60 two machines can be open at once and the player chooses which crates favor (autonomy).

### Why It Multiplies Retention for This Audience
The 28–55 tidier plays for visible order; levels alone evaporate on the next board. The workshop converts every session into permanent, inspectable progress — a diorama they curated. It creates the D30 arc (multi-week machines), the collection identity (album completionists), the event motivation (parts and bolts are always useful), and the emotional peak the core loop cannot produce alone (a machine waking up). Completed machines are also the share asset (Section 11).

### Strictly Optional for Core-Loop Purists
Levels never require workshop interaction: parts auto-bank, crates can be opened later in bulk, and the win screen's workshop button is an invitation, not a gate. A player who only ever taps "Next board" loses nothing mechanically — the workshop quietly assembles itself from their play, and the first time they do visit, it is full of finished machines (endowed progress at the meta scale).

## 11. Social Features

### Philosophy & Phasing
This audience compares quietly and shares proudly; it does not want chat pressure. Launch ships asynchronous comparison + sharing; cooperative structures come post-launch once retention is proven.

### Launch (v1.0)
- **Workbench League:** weekly 50-player brackets matched by boards-cleared volume; score = stars (par-time + Clean Clear). Tiers Tin → Copper → Brass → Steel → Chrome → Titanium; top 10 promote, bottom 10 drop. Rewards 5–40 brass. No names required — bench handles + avatar wrenches.
- **Friend codes + gifting:** add friends by code/contacts opt-in; send 1 Oil Can/day each way (cap 5 claims/day) — a light reciprocity ritual.
- **Replay sharing (the organic engine):** every showcase clear and machine completion auto-captures a 6-second clip — final-screw slow-mo, plate cascade, parts burst, board number sticker ("Board 214 — 0 screws left"). One-tap share to socials with store link. Target: ≥1.2% of DAU share weekly; clips are the UA creative farm.
- **Ghost runs:** on showcase boards, a translucent wrench cursor replays a friend's (or global percentile) clear timing after your own win — comparison after success, never during.

### Post-Launch (months 2–4)
- **Repair Crews (12 players):** shared crew bench, crew leaderboard in Machine Marathon, crew part-donation perk (+5% crate luck when 8+ members active weekly — cosmetic-adjacent, capped). Canned-phrase communication only ("Nice save!", "Rust Rush tonight?") — no free chat, no moderation surface at this scale.
- **Community competitions:** Marathon global goals; seasonal "Best Bench" diorama gallery voted with wrench stamps (cosmetic prize, jury-featured).

## 12. Visual Direction

### Art Style
Warm, tactile miniature realism. Three touchstones in words: (1) a golden-hour garage where dust hangs in a single shaft of light; (2) mid-century industrial catalog illustration — confident shapes, embossed labels, enamel badges; (3) stop-motion miniatures — everything slightly chunky, hand-worn, believably heavy. Screws are the heroes: oversized heads, exaggerated thread detail, soft specular rim so color reads instantly.

### Camera & Lighting
Fixed 60° top-down tilt, gentle 2° parallax sway on device motion (off with reduced-motion). One warm key (amber, from upper left, volumetric shaft with dust motes) + cool teal fill; baked ambient occlusion on plates; screws get a subtle contact shadow so depth ordering is legible at a glance.

### Animation Principles & Juice Policy
Anticipation: every unscrew starts with a 1/8 counter-turn "bite." Ease-out spins (3.5 turns in 0.45s, 5 haptic ticks). Weight: plates fall with authored-then-physics blend (first 0.2s authored so they never clip the stack, then rigidbody). Juice budget: ≤120 particles on screen mid-tier; effects never obscure unfreed screws; screen shake ≤2px and only on bar-pack and final screw.

### Feedback Hierarchy (every tap answers in <100 ms)
1. Legal tap → screw highlight + first ratchet tick + light haptic (16 ms target).
2. Illegal tap (blocked screw) → head wiggle + dull thunk + the blocking plate flashes its outline (teaches, never scolds; no red X).
3. Bar-relevant events → bar slot glint; tray events → tray hole thud + counter.
4. State danger (tray 4/5) → amber rim pulse + low haptic + music thins.

### Engineered Satisfying Moments
| Moment | Treatment |
|---|---|
| Final screw of a board | 0.9s slow-mo quarter-turn, focus vignette, plate clatter, parts burst to meter |
| Bar packs away | Metallic clank, bar slides off with inertia, next bar snaps in |
| Tray drain | When a new bar matches tray screws, they fly in as a whoosh chord |
| Gilded plate reveal | Glint sweep two layers early; golden bolt unscrews with deeper, slower ticks |
| Machine completion | Workshop lights flicker on section by section; machine's first animation; camera dolly |
| Clean Clear stamp | Ink-stamp thunk over the result card |

### Color Palette
Wood ambers #C98A3B / #5C3A21; brushed steel #B9C0C8 / #7E868D; cream paper #F2E8D5; teal accent #2E8C8C; brass/gold #D9A441; rust #A65A2E; warning amber #E8A13C; charcoal ink #2B2B2B. Screw set (colorblind-checked, shape-coded heads): red #D95440, blue #4A7FD9, green #6BAF5B, yellow #E8C547, purple #9A6BD9, orange #E8873C, pink #D976A8, steel-white #EFEFEF.

### UI Style & UX Principles
Enamel-sign panels, riveted corners, embossed buttons with 2-frame press depth; numerals on flip-plate counters. Principles: board always ≥78% of screen during play; one tap from win to next board; nothing modal during a board except save-me; text minimal — the bench explains itself.

## 13. Audio Design

### Music Strategy
Lo-fi workshop swing: brushed drums, upright bass, warm vibraphone. Three intensity layers cross-faded by board state (calm scan → working rhythm → tray-pressure thinning where percussion drops and a single ticking motif remains). Loops 90–120s, key-matched so transitions are seamless across boards.

### Ambient & ASMR Layers
Ambient bed: clock tick, distant rain on tin roof (toggleable), occasional far-off train. The core verb gets full ASMR treatment: per-material screw audio (wood squeak-creak, metal ratchet, rusted grind, glass-adjacent tink), 6 velocity layers, 8 round-robin samples each to defeat habituation; screw-into-slot is a soft magnetic "snick"; plate falls are material-true clatters with room reverb; the tray thud is deliberately drier and duller than bar sounds — safety vs. danger coded acoustically.

### Reward & Failure Sounds
Reward tiering matches variable-reward tiers: slot snick (constant) → bar clank + chord tone (frequent) → crate fanfare, 3 variants by rarity (periodic) → golden bolt: deep triple-tick + shimmer (rare) → machine completion: the machine itself becomes the instrument (gramophone plays a period tune; clock tower chimes the hour). Failure: a muffled clunk and an exhale of steam — resolution downward, never a sting; retry button sounds eager.

### Session Arc & Mix Policy
Peak-End in audio: the final board's clear adds a warmer tail reverb; returning to the workshop brings the completed machines' quiet ensemble (each adds one ambient voice — the workshop literally grows richer as the player progresses). Mix rules: SFX fully expressive with music off; haptics mirror key SFX 1:1; ducking — reward sounds duck music −6 dB for 0.8s; loudness normalized to −16 LUFS mobile target; no audio ads ever inherit the game's mix bus.

## 14. UX Design

### Menu Map & Navigation
Bottom rail, one-thumb: **Bench** (play — default tab) / **Workshop** / **Events** / **Shop** / **Profile**. Everything reachable in ≤2 taps; the board's "Next" button sits at 25% screen height, dead-center thumb zone. No hamburger menus; settings via Profile.

### Tutorial Flow (screen-by-screen)
1. **Board 1 (0:00–0:35):** one pulsing screw, zero text; after first unscrew, second screw pulses; board clears in 6 screws → confetti-free, warm win card ("Bench cleared").
2. **Board 2:** forced off-color screw → 4-word label "No bar? Tray waits." Tray highlighted 1.2s.
3. **Board 3:** bar completes → pack animation slowed 30% once; queued bar preview pointed out.
4. **Board 4:** first multi-layer reveal; camera nudges to the revealed screws.
5. **Board 5:** light tray pressure; first part crate → workshop tease.
Skip logic: any correct action before its hint cancels that hint permanently; returning players (cloud save) skip all. Time-to-first-win <60s; tutorial completion target 94% (KPI floor 92%).

### Accessibility
- Colorblind: every screw color has a unique engraved head shape (slot, cross, hex, square, torx, tri, ring, dot) mirrored on bar slots; palette Deutan/Protan/Tritan-checked; optional pattern-boost mode.
- Haptics toggle (3 levels), font scaling to 200% (UI reflows, board unaffected), reduced-motion mode (no slow-mo, no parallax, instant plate removal with fade), left/right-hand rail flip.
- All timings generous by design: no forced reaction windows anywhere in core play.

### Session Support
- **Short session:** one board + crate + mount = complete satisfying unit in <3 min; app resume returns directly into the interrupted board state.
- **Long session:** no fatigue walls — no forced ad chains, difficulty sequencer inserts breathers, and a dismissible "bench stretch" toast appears at 45 min (respectful, once per session).
- **One-handed:** all interactives in the lower 70% of screen; screws in the top band auto-offset the camera down when tapped-and-held region requires it.

### Offline Support (exact behaviors)
- Fully playable offline: next 50 boards cached; wins, gears, parts, crates, streaks all accrue locally.
- Offline substitutions: RV placements hide; save-me offers 60 brass or one free "workshop favor" per offline day; events/league/shop require connection and show a friendly tin-sign offline state.
- Sync on reconnect: board/level progress = highest index wins; wallets = server-validated delta merge; collections = union; streak = most favorable interpretation. Conflicts resolve player-favorable; unsynced-progress badge shows until confirmed.

## 15. Technical Scope

### Engine & Rationale
Unity 6 LTS with URP. Rationale: best-in-class mobile ad-mediation and MMP SDK ecosystem (critical for an RV-forward model), mature physics with deterministic-enough control for the plate-fall blend, Addressables for streamed level banks, and hiring liquidity. Alternatives considered: Godot 4 (attractive licensing, but ad SDK and LiveOps tooling maturity add integration risk we do not want on this timeline); custom engine (unjustifiable for a 60-person-month project).

### Client Architecture
- **Simulation/presentation split:** the board is a deterministic grip-graph simulation (screws, plates, supports); falling plates are presentation-only rigidbodies spawned after the sim removes them — game state can never be corrupted by physics wobble, and the solver bot runs the same sim headless.
- Modules: BoardSim, PresentationLayer (VFX/SFX/haptics bus), EconomyService (server-authoritative wallets with local offline ledger), LiveOpsService (config + events), AdOrchestrator (placement rules, cooldown clock), SaveService.

### Data Structure Sketch (key models)
- BoardDef { board_id, layer_stack[ PlateDef { shape, material, screw_sockets[] } ], screw_map { socket → color/type }, bar_queue[], tray_size, par_time_s, authored_variant_ids[] }
- PlayerSave { level_idx, board_state?, wallets { gears, brass, bolts, stamps, keys }, boosters{}, albums[ machine_id → parts_owned[], keystones ], streak { count, best, grease_used_at }, settings{}, ftue_flags[] }
- LiveOpsConfig { event_schedule[], price_tables{}, drop_tables{}, board_overrides{}, feature_flags{} }

### Cloud Save & Conflict Resolution
Anonymous ID at first launch; optional platform sign-in (Game Center / Play Games) prompted after level 20, required never. Snapshot on app-background and every 5 min of play; restore flow on reinstall. Conflicts: highest level_idx wins; wallets merge by server-validated deltas (never naive max — prevents dupe exploits); collections union; the losing snapshot is archived server-side for support restoration.

### Analytics, Remote Config & LiveOps Tooling
Firebase Analytics + BigQuery export for product analytics; Adjust as MMP; Crashlytics. Remote config via Firebase RC fronted by our own **Foreman** dashboard: event scheduler (templated event frameworks), board hot-swap, price/drop tables with staged rollout (5% → 50% → 100%) and one-click rollback, segment targeting (new/veteran/payer/lapsed).

### Performance Targets
| Target | Value |
|---|---|
| Min spec | Android 8, 3 GB RAM, Adreno 506-class; iPhone 8 |
| Frame rate | 60 fps on 2019+ devices; locked 30 fps floor on min spec |
| Install size | ≤150 MB day-one (90 MB base + first chapters); later chapters streamed via Addressables |
| Cold load | <8 s min spec, <4 s modern, to interactive board |
| Battery/thermal | Governor drops particle LOD, shadow res, then locks 30 fps at sustained thermal warning; target ≤8% battery per 30-min session |
| Crash-free sessions | ≥99.6% |

### Team Size Estimate
Core through global launch: 12 — 3 client engineers, 1 backend/LiveOps engineer, 2 level designers, 1 game/economy designer, 1 LiveOps designer, 2 artists (3D/UI), 1 QA, 1 PM/analyst hybrid. Audio and marketing art contracted.

## 16. Analytics Plan

### Event Taxonomy (snake_case; core set)
| Event | Key Parameters |
|---|---|
| session_start / session_end | session_len_s, boards_played, source (organic/push/widget) |
| board_start | board_id, level_idx, attempt_n, boosters_preloaded[] |
| screw_freed | screw_type, color, layer_idx, tray_depth_after, ms_since_board_start |
| bar_packed | color, bars_packed_n, tray_drained_n |
| tray_warning | board_id, screws_remaining, ms_in_board |
| save_me_offered / save_me_taken | method (rv/brass), board_id, attempt_n |
| board_result | result (win/fail/quit), duration_s, clean_clear, saves_used, boosters_used[] |
| crate_opened | contents_type, rarity, doubled (bool), machine_id |
| part_mounted / machine_completed | machine_id, parts_total, days_since_album_start |
| golden_bolt_earned | source (plate/crate/event/purchase), pity_counter |
| rv_offered / rv_completed | placement, ecpm_bucket |
| inter_shown | s_since_last_ad, daily_count |
| iap_view / iap_purchase | sku, usd, days_since_install, prior_purchases |
| event_joined / event_milestone | event_id, rung_or_meter |
| booster_used | booster_id, board_band, outcome |

### Funnels
1. **Install funnel:** install → board_1 complete → tutorial complete (board 5) → workshop unlocked (L9) → D1 return. Alert if any step <90% of modeled.
2. **Level funnel (per board):** start → win / fail / quit / save-me; dashboards rank boards by fail%, quit%, save%, duration vs. band.
3. **Monetization funnels:** rv_offered → rv_completed per placement (target: save-me 55–65%, 2× crate 45–55%); shop_view → sku_view → purchase; starter kit view→buy (target 8–12%).

### KPI Targets (genre-appropriate)
| KPI | Target Band | Launch Value |
|---|---|---|
| Tutorial completion | ≥92% | 94% |
| D1 / D7 / D30 | 45–52% / 18–22% / 8–11% | 48 / 20 / 9.5 |
| Avg session length | 9–12 min | 10.5 min |
| Sessions/DAU | 3–5 | 3.8 |
| Boards/DAU | 18–26 | 22 |
| Ads/DAU (RV share) | 6–9 (≥60% RV) | 7.5 (RV 5.0) |
| Fail rate: easy/medium/hard | 0–3% / 8–12% / 18–25% | per Section 6 |
| Save-me acceptance at overflow | 55–65% | 60% |
| Payer conversion (D30 cohort) | 1.8–2.5% | 2.0% |
| ARPDAU blended | $0.13–0.20 | $0.15 |
| Crash-free sessions | ≥99.6% | 99.6% |

### Difficulty Drop-Off Monitoring
Automated watchlist: any board with fail > band ceiling +5 pts, quit >3%, or save-me >25% for 48h triggers review; authored easier variant hot-swaps via Foreman; post-swap cohort comparison auto-reported. Chapter-level churn overlay: D1-by-furthest-board curve inspected weekly for cliffs.

### Cohorts & LTV Methodology
Weekly install cohorts segmented by store, geo tier, and UA channel. Retention curve fit (power-law) from D1/D3/D7/D14/D30 → predicted lifetime days; LTV = predicted lifetime × ARPDAU by segment, validated against realized D90. UA decisioning uses D7 ROAS with a target payback of ≤90 days at scale.

## 17. A/B Testing Ideas

All tests: new-install cohorts unless noted, 2-week minimum, one variable at a time. Guardrails listed must not degrade beyond noted tolerance (else auto-stop).

1. **Interstitial cooldown 90s vs 120s.** If we lengthen the cooldown, session length rises ≥4% because flow chains survive longer, with ads/DAU dropping <0.8. Guardrails: ARPDAU −3% max, D1 must not fall.
2. **First interstitial at level 16 vs 21.** Later first ad lifts D1 +1.5 pts because the honeymoon extends past the first hard boards. Guardrails: ads ARPDAU −5% max on week-1 cohort.
3. **Onboarding tray 5 vs 6 holes (levels 1–30).** The 6-hole tray cuts early fails and lifts D1 +1 pt because pre-competence players feel only wins; tension returns at 5 from level 31. Guardrails: D7 unchanged (long-term challenge intact), save-me revenue −10% max.
4. **Save-me price 60 vs 45 brass.** Cheaper save-me raises brass sink starts +20% because 45 sits under the "small loose change" threshold from the $1.99 pouch. Guardrails: RV save-me acceptance −5 pts max (RV remains primary).
5. **Part crate every 3rd vs every 2nd win, levels 1–40.** Faster early crates lift D1 +1.5 pts via quicker meta hook. Guardrails: crate value halved to keep weekly part income flat; D7 and pass attach unchanged.
6. **Tutorial hint latency 2.5s vs 4.0s.** Slower hints raise perceived autonomy (Clean Clear rate +3% by level 20) because players self-solve. Guardrails: tutorial completion ≥92%, board-2 quit rate flat.
7. **Starter Kit trigger: after first fail vs fixed level 15.** Fail-triggered offers convert +25% because relevance beats schedule (the kit answers a felt problem). Guardrails: refund rate flat; no D1 impact; offer never shown pre-level 12.
8. **Restoration Pass $4.99 vs $6.99 (matched T1 geos).** Higher price holds attach within −25% because collection value anchors above both prices → net revenue +10%. Guardrails: pass-holder D30 retention unchanged; sentiment reviews monitored.
9. **Golden bolt pity 12 vs 10 boards.** Tighter pity lifts D30 +0.5 pt for the collector segment because keystone stalls shorten. Guardrails: bolt purchases −15% max; machine completion pacing stays ≥ Section 10 modal days ×0.8.
10. **App open lands on Bench vs Workshop (D3+ players).** Workshop-first lifts session starts/day +5% because the machine's open loop cues play (Zeigarnik at app-open). Guardrails: time-to-first-board <12s, boards/DAU flat.
11. **Night Shift 3h vs 4h window.** Longer window lifts evening DAU +3% without cannibalizing daytime sessions because the cue widens past dinner routines. Guardrails: parts inflation ≤5% weekly; morning session share flat.
12. **Mystery screws intro at level 60 vs 45.** Earlier mystery lifts mid-game session length +3% via curiosity, unless fail spikes — because risk literacy may not be ready. Guardrails: level 45–60 fail within band, quit <3%, save-me <25%.

## 18. Expansion Ideas

### Next 3 Months
1. **Repair Crews** (Section 11) — 12-player crews with Marathon crew boards.
2. **Work Lamp booster** — reveals all mystery screws for one board; 200 gears; answers the #1 predicted mid-game frustration.
3. **Tinkerer's Trials** — weekly no-booster gauntlet of 7 curated boards; badge ladder for the mastery segment.
4. **Photo Mode** — frame and share workshop diorama renders; feeds organic UA.

### Months 4–6
5. **New mechanics wave:** magnetized plates (re-grab the last screw if adjacent), twin-head screws (occupy 2 slots), conveyor bars (bars cycle on a timer — Rust Rush exclusive first).
6. **Boiler Room annex** — second workshop room unlocked post-clock-tower; houses steam-era machines (pressure gauge, pipe organ).
7. **Crew Machines** — co-op albums where crew members contribute distinct part sets.
8. **Letters From the Previous Owner** — light narrative vignettes attached to machine completions; deepens the restoration fantasy at near-zero content cost.

### Months 7–12
9. **Harbor Warehouse location** — marine machine wing (lighthouse lamp, outboard motor, diving helmet) with its own ambient palette; effectively a "world 2" re-hook.
10. **UGC Board Editor (curated)** — players author boards in Board Forge-lite; solver-validated, editor-curated weekly playlist.
11. **AR Bench View** — place completed machines on a real desk via device AR; shareable.
12. **Seasonal machine collabs** — licensed vintage brands as cosmetic liveries only (no gameplay power), vetted for audience fit.
13. **Adaptive difficulty (ethical)** — invisible easing only after 3 consecutive fails, disclosed in settings, never monetized against.

## 19. Risks

| Risk | Why It Could Kill the Game | Early-Warning Metric | Prevention / Mitigation |
|---|---|---|---|
| Tray feels unfair (frustration) | Loss-aversion engine flips to resentment; reviews crater | Save-me offers >25% of boards; quit-during-board >3% | Solver guarantees winnable lines; fail-rate governor; save-me only when rescue is real |
| Ad fatigue | RV-forward drifts into ad-wall perception; D7 bleeds | Ads/DAU >9; RV accept rates falling 5+ pts month-over-month | Hard caps, never-zones, No-Ads SKU, RV always additive value |
| Difficulty spikes at mechanic intros | Rusted/glass/mystery intros are the churn cliffs | Fail >band+5 on intro boards; D1-by-board cliff | 3 teaching boards ≤5% fail; hot-swap variants; intro-timing A/B (T12) |
| Content exhaustion | Top percentile outruns the board bank | Any player within 100 boards of bank end | 600-board launch bank; 60–80/week pipeline; procedural-assist tooling |
| Economy imbalance | Booster inflation trivializes hard bands; or deficit reads as paywall | Booster use >2/board on hards; booster_deficit >2× on F2P | Caps, declining dupes, sink shop; weekly economy review vs. Section 5 rails |
| Market saturation / UA cost | Unscrew CPIs rise past model; scale stalls | Blended CPI >$0.75; creative CTR decay | Clip-farm from share system; meta-forward creatives (workshop) differentiate; playable ads of Board 4 |
| Sensory habituation | The verb's ASMR dulls; sessions shorten by month 2 | Session length −10% cohort-over-cohort at D30+ | Round-robin audio, new materials per chapter, showcase cascades, seasonal dressing |
| Physics jank on low-end | Clipping plates break the premium feel on min spec | Crash/ANR on Adreno 5xx; fps <28 sustained | Sim/presentation split; authored fall blend; thermal governor; device-tier VFX |
| Clone-field similarity claims | Trade-dress disputes drain focus in a crowded genre | Store takedown notices; legal contact | Original art/naming audit at alpha; no copied board layouts; documented independent design |
| Bad-luck part streaks | Perceived rigging of crates kills trust | Support tickets on drops; crate-open rate falls | Published odds, visible pity, dupe re-roll RV, duplicate gear conversion |

## 20. Production Roadmap

| Phase | Duration | Team | Goals | Exit Criteria |
|---|---|---|---|---|
| Pre-production | 6 wks | 4 | Verb prototype spec, art bible, economy v0 on paper, Board Forge v0 | Greenlight deck; tap-to-unscrew feel approved on device |
| Prototype | 6 wks | 5 | Playable core loop, 40 boards, tray + bars + save-me stub | Internal playtest: ≥8/10 "feels great"; 5-board completion >85% blind |
| Vertical Slice | 8 wks | 8 | FTUE, 100 boards, workshop v1 (gramophone), crates, haptics/audio pass | Slice D1 proxy (playtest return) ≥40%; final-screw moment ships |
| Alpha | 10 wks | 10 | All 5 special mechanics, 300 boards, economy v1, analytics taxonomy live, Foreman v1 | Feature-complete; solver validation on 100% of boards; crash-free ≥99% |
| Beta | 8 wks | 12 | 600 boards, Rust Rush + Bounty live, pass v1, league v1, 2k-player closed beta | Beta D1 ≥42%; tutorial ≥92%; performance targets met on min spec |
| Soft Launch | 12 wks | 12 | PH/ID (retention read) + CA/AU (monetization read); 3 iteration cycles | KPI gates below |
| Global Launch | 2 wks ramp | 12 | Staged rollout 10%→50%→100%, UA scale-up, day-one event calendar loaded | Stability ≥99.6% crash-free at 100% |
| Post-Launch LiveOps | Ongoing | 14 | Section 9 cadence, monthly machine drops, quarterly feature waves | Sustained KPI bands; D90 payback on UA |

### Soft Launch KPI Gates (kill / iterate / scale)
- **Kill:** after 3 full iteration cycles, D1 <38% or D7 <12% or blended CPI >$1.10 with no improving trend — stop, salvage tech and learnings.
- **Iterate:** D1 38–44% or D7 12–15% — targeted fixes (difficulty cliffs, FTUE, ad load), new cohort, re-measure; each cycle 3–4 weeks.
- **Scale:** D1 ≥45%, D7 ≥16% trending to 18+, tutorial ≥92%, blended CPI ≤$0.75 on casual networks, ads/DAU ≥6 without D7 damage, predicted D90 ROAS ≥100% — proceed to global with UA budget unlocked in 3 tranches.

### Total
Roughly 52 weeks from kickoff to global launch; core team 12, peaking at 14 in LiveOps. The bet, in one line: the market has already taught 100M+ people to love unscrewing things — we are the first to give that love a workshop to live in.
