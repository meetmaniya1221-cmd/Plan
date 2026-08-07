# Gridlock City — Game Design Document

*Untangle impossibly packed parking lots one perfect slide at a time, and watch a gridlocked city come back to life — district by district, horn by horn.*

| Field | Value |
|---|---|
| Working Title | Gridlock City |
| Genre | Hybrid-casual traffic-unblock puzzle (Parking Jam) |
| Platform | iOS / Android |
| Orientation | Portrait, one-thumb |
| Business Model | Hybrid (rewarded + interstitial ads, cosmetic-led IAP, season pass) |
| Target Avg. Session | 8–12 minutes, 3–5 sessions/day |
| Document Version | 1.0 |
| Date | August 2026 |

## 1. Game Overview

### Core Idea
Gridlock City hands the player the one fantasy every commuter secretly harbors: being the person who *fixes* traffic. The city of Meridian has seized up — every lot, alley, and depot is packed bumper-to-bumper — and the player is the new Traffic Commissioner. Each level is a single jammed lot viewed top-down with a slight isometric tilt. Every vehicle moves only straight forward or backward along its facing. Drag a vehicle and it slides; if its path to the street is clear, it accelerates out with a happy chirp. If it is blocked, it bumps softly — a honk, a wobble, no damage, no lost move. Clear every vehicle and the lot exhales: traffic streams through, and the district heals a little.

The core mechanic is deceptively simple and endlessly deep: the puzzle is never "can you move a car," it is "can you read the *order*." A sedan blocks a truck that blocks the taxi that blocks the sedan's own exit — until the player spots the one thread that unravels the knot. That instant of insight, engineered to land within 10–40 seconds on standard levels, is the game's core dopamine event. Escalating vocabulary keeps the read fresh for hundreds of levels: multi-cell trucks and articulated trailers, cones and dumpsters as static blockers, one-way arrows, oil slicks that send cars sliding to the wall, VIP cars that must exit first, optional 30-second ambulance bonuses, tow-truck boosters, rotating roundabout boards, and multi-lot complexes joined by gates.

Why now: traffic-unblock is a proven high-CPM hybrid-casual verb with strong ad-creative performance (jams are self-explanatory in a 15-second video), but the sub-genre is shallow on meta and identity. Gridlock City attaches the verb to a City Rebuild meta with idle-lite income and a cosmetic vehicle-skin economy — the two layers the 25–45 audience pays for — while keeping the first 11 levels completely ad-free and friction-free.

### Target Audience
- **Demographics:** 25–45, gender-balanced (target 52% female / 48% male), commuters and office workers in T1/T2 markets (US, UK, DE, JP, KR, BR). Plays at lunch, on transit, and in the 9–11 pm couch window.
- **Motivation profile:** problem-solvers driven by competence and order-from-chaos. They want to feel *clever*, not fast. Low patience for forced waits — this game ships with no energy system. They enjoy the irony of relaxing WITH traffic: the thing that ruins their morning becomes the thing they untangle for fun.
- **Player archetypes:** "The Untangler" (plays for the insight click, ignores meta), "The Restorer" (plays for the district timelapses and landmark trophy case), "The Collector" (plays for the Garage — liveries and horns), "The Ladder Climber" (lives in Rush Hour and Ambulance Run standings).
- **Comparable-audience references:** players who finish daily logic puzzles on their phone before work; audiences of tidy-up and sort-style hybrid-casual hits; city-builder-lite players who never touch hardcore strategy. We are borrowing *why* those products retain (insight, order, visible restoration), not their content.

### Why People Will Love It
1. **The read.** Spotting the unlock order before touching anything feels like x-ray vision — pure competence satisfaction, delivered every 60–150 seconds.
2. **Bumps are jokes, not punishments.** A wrong move honks and wobbles. Early game charges no move cost, so experimentation is free and frustration converts to comedy.
3. **The last car.** Final exit triggers a pull-back camera, choreographed traffic flow, and horns resolving into a melody — an engineered peak that ends every level on catharsis.
4. **A city that visibly owes you.** Districts un-gridlock in timelapses: shops open, lights come on, pedestrians return. Progress is architectural, not numerical.
5. **Getting paid to return.** Restored districts drip City Income while away (4-hour cap), so every session opens with a collect — returning feels compensated, never demanded.
6. **Cars with personality, no babyish faces.** Chunky toylike vehicles squash, lean, and blink their headlights. Your equipped Ride and its signature horn appear in every level.
7. **Pressure only by invitation.** Timers exist solely as the optional ambulance bonus and opt-in events. The base game never rushes anyone.
8. **Honest difficulty.** Hard levels are hard because the knot is deep, never because the game withheld moves to sell a booster. Players can feel the difference, and it builds trust that retains.

### Core Gameplay Loop
The 30–90 second loop:

```
 ┌──────────────────────────────────────────────────────────────┐
 │ SCAN the lot (3–8 s): facings, exits, the obvious suspects   │
 │        │                                                     │
 │        ▼                                                     │
 │ PROBE: slide a likely car ──► blocked? soft BUMP (honk,      │
 │        │                      wobble) ──► re-read the knot   │
 │        ▼                                                     │
 │ INSIGHT (10–40 s): the unlock ORDER clicks                   │
 │        │                                                     │
 │        ▼                                                     │
 │ EXECUTE: chain of slides; cars exit one after another        │
 │   cars-remaining counter ticks 5…4…3 — celebration builds    │
 │        ▼                                                     │
 │ LAST CAR GLIDES OUT: camera pulls back, lot exhales,         │
 │ traffic flows, horn melody ──► loot (coins, mystery trunk?)  │
 │        ▼                                                     │
 │ City map pulse: district bar +1, income tick ──► NEXT JAM    │
 └──────────────────────────────────────────────────────────────┘
```

Beat by beat: the scan primes prediction; the probe produces either progress or a comedic bump that sharpens the read; insight is the peak of competence; execution converts one insight into 5–15 small kinesthetic wins; the countdown celebration accelerates (Goal Gradient made audible); the final-exit choreography is the emotional payoff; loot and the map pulse convert the win into visible city progress and set up the next pull. One level, one complete emotional arc, in under two minutes.

## 2. Psychology Analysis

The design intent in one line: *engineer the insight, celebrate the order, pay the return trip.* Every principle below is expressed through vehicles, lots, districts, and traffic flow — and each carries both the player benefit and the business benefit.

### Competence, Autonomy & Mastery (Self-Determination Theory) — the lead system
The core dopamine event is not the exit animation; it is the moment the player *reads the unlock order* — "the taxi can't move until the box truck backs up, which needs the coupe out first… there it is." Levels are authored so this insight is findable in 10–40 seconds on standard jams: the generator enforces a visible dependency chain of 2–6 vehicles (the "knot depth"), never a blind trial-and-error field. Bumps are diagnostic, not punitive — each honk tells the player *which* car is in the way, feeding the next read. Autonomy: there is no forced booster, no mandatory hint, and multiple valid exit orders on 70% of levels; the player owns the solution. Mastery is made visible through the Clean Exit system (zero-bump clears earn a badge tick) and per-level best stats (fewest slides, fastest read). Player benefit: "I am genuinely good at this." Business benefit: competence is the strongest D30 driver in puzzle — players return to a game that makes them feel smart, and our 7–10% D30 band depends on protecting it (which is why difficulty never fakes depth by hiding information).

### Flow State
Flow needs clear goals, instant feedback, and challenge matched to skill. Goals: the cars-remaining counter and the street exits are always visible. Feedback: every drag responds within 100 ms with motion, sound, and haptic. Challenge matching: levels are banded (see Section 6) into waves of tension and release — two standard jams, one stretch jam, one breather — so a 10-minute session oscillates around the flow channel instead of ramping out of it. The bump mechanic is flow-preserving: in most puzzle games a mistake breaks state and forces a restart; here a mistake *is information* and play never stops. Ambulance timers are optional pressure spikes precisely because mandatory timers eject this audience from flow. Business benefit: flow sessions run 8–12 minutes and produce the 3–5 daily session pattern our ad and event cadence is built on.

### Goal Gradient Effect
Effort accelerates as the goal nears — so we make "near" loud. The cars-remaining counter is the loop's metronome: at 5 cars the exit chirps brighten; at 3 the music adds a layer and each exit gets confetti ticks; at 1 the game inserts a 0.4-second slow-mo before the final glide. Players unconsciously speed up and lean in exactly when the level is easiest, ending every jam in a rush of momentum. The same principle runs the meta: the district progress bar sits on every win screen, and at 80%+ the map tile animates scaffolding coming down. Business benefit: goal-gradient acceleration at level end is what makes "one more jam" the default choice at the moment the interstitial-free early game asks for nothing in return; mid-game it lifts levels-per-session, our ads/DAU base.

### Frustration→Relief Cycling (engineered catharsis)
Gridlock City deliberately builds a small, safe frustration — honking, blocked, bumper-to-bumper stasis — and then resolves it into flowing motion. The audio design literalizes it: as bumps accumulate, ambient honks and idling engines thicken slightly; on the final exit, the honk texture resolves into a happy horn melody and smooth traffic whoosh. The player's nervous system gets the commuter's dream: gridlock that *ends*, on command, because of them. This cycle is tuned, never runaway: if a player bumps 6+ times in 30 seconds, the honk layer caps and the Dispatcher hint button pulses gently (offer, not interruption). Player benefit: catharsis. Business benefit: the relief spike is the peak in our Peak-End design and the single most shareable/clippable moment for UA creatives.

### Variable Rewards
The scheduled rewards (level coins, district income) are predictable on purpose; variance lives in Mystery Trunks. Roughly 1 level in 6 (remote-config tunable, launch value 1-in-6) contains a Mystery Trunk car — visibly rattling, trunk lid cracked. It behaves as a normal puzzle piece; when it exits, the trunk pops: 60% coin bundle (40–120), 20% booster, 12% Miles for the City Pass, 6% livery shard, 2% full livery drop. The player never buys trunk odds with money — trunks are play-generated, and their doubling is a rewarded-ad option after the reveal (see Section 8). The weekly Impound Lot adds a second variance point: three locked trunks, pick one with Impound Keys earned from Clean Exit streaks. Player benefit: delightful surprise without gambling anxiety. Business benefit: variable schedules sustain mid-game session frequency between content beats and give rewarded video a high-value, player-initiated placement.

### Reward Prediction (anticipation vs. delivery)
Dopamine peaks at *anticipation*, so every reward has a pre-reveal beat: the Mystery Trunk rattles harder as its exit path clears; the last car gets slow-mo before the glide; the district timelapse begins with two seconds of dark streets and a single streetlight flicking on; the Impound Lot lets the player hover keys over all three trunks (each emits a different muffled sound — coins clink, boosters clank, liveries hum) before committing. Delivery is then fast and generous — no three-tap chest-opening ceremonies, because this audience resents padding. Business benefit: anticipation beats raise perceived reward value without inflating the economy; the trunk-hover moment measurably lifts rewarded "double it" take rates because desire is formed before the offer appears.

### Zeigarnik Effect
Unfinished jams itch. A level abandoned mid-solve is auto-saved and its map node shows the lot with engines idling and one car nosed out ("Resume — 4 cars left"). District pages show exactly which shops remain dark; the punch list ("2 projects to the Fountain") sits under a district at 80%+. The City Pass track always renders the next tier's silhouette behind frosted glass. Push notifications may reference a genuinely half-done state (see Section 7) but never manufacture one. Player benefit: re-entry is frictionless — you return *into* a thought you already had. Business benefit: resume-state deep links convert lapsed-same-day players at roughly double the rate of generic opens, directly feeding the 44–50% D1 target.

### Endowed Progress
The city map does not start at zero. Two of twelve districts are already partially restored — Old Town at 60%, Riverside at 25% — framed as work the previous Commissioner abandoned ("They quit. You won't."). The first district completion is therefore reachable on day 1–2 rather than week 1, and the map reads as a restoration *in progress* the player is joining, not a cold start. The same principle salts systems: the Garage opens with the starter Ride already owned and one livery shard pre-slotted; the first Clean Exit streak begins at 1/5 because the tutorial's guided clear counts. Player benefit: instant belonging and momentum. Business benefit: endowed maps measurably lift day-2 return (the D1→D3 bridge), because players come back to finish what is "already mostly done."

### Loss Aversion (used lightly, by policy)
Loss aversion is a spice, not an engine. The single sanctioned use: the Clean Run streak — consecutive levels cleared with ≤1 bump build a streak meter (5 levels = 1 Impound Key, 3 keys = weekly Impound Lot pick). Breaking the streak *pauses* progress at the last milestone; it never confiscates earned keys, coins, or trophies. Nothing owned is ever lost: no decaying districts, no expiring boosters, no "your city misses you and got worse." The ambulance timer is a bonus window, not a penalty clock — missing it simply converts the ambulance into a normal vehicle. Player benefit: the game is a safe place; tension is opt-in. Business benefit: trust. Churn autopsies across the genre show punishment mechanics spike short-term ads/DAU and then crater D14; our KPI plan (D7 17–21%) is built on the no-punishment covenant.

### Curiosity Gap
Locked districts render as silhouettes under fog with sensory leaks: Tramway Junction emits a muffled bell, Harborfront a gull and foghorn, Night Market (the Market Quarter landmark) a faint sizzle and lantern glow. Landmarks under construction are wrapped in tarps with one corner loose. Mystery Trunk contents are silhouetted for 0.5 seconds before reveal. New mechanics are teased one level early: L14's win screen shows a cone being unloaded from a truck ("Crews arrive tomorrow"). Player benefit: forward pull that respects intelligence — questions, not clickbait. Business benefit: curiosity gaps convert chapter completions into immediate next-chapter starts (target: 78% same-session chapter rollover).

### Completion Bias
Humans finish what is countable. Every container in Gridlock City is finite and visible: jams per chapter (22/22), projects per district (7/7), liveries per set (4/4), horns in the Horn Library (16 at launch), medals per service ribbon. The win screen shows the chapter checklist ticking, and the district page is a literal punch list. We cap simultaneous open loops at three visible layers (level → district → season) so completion pressure motivates instead of overwhelms. Player benefit: closure, rhythmically delivered. Business benefit: completion bias is the bridge from core loop to meta spend — players finishing a district reliably engage the next monetizable surface (livery sets, pass tiers) without prompting.

### Collection Psychology
The Garage is the identity layer: Rides (hero cars), Liveries (fleet-wide skins by set — Checker Cab Co., Sunday Classics, Silent Volt EV, seasonal sets), and Horns (each skin carries a unique horn voice that plays in *your* levels and in the final melody). Sets complete into a displayed plaque plus a small permanent City Income bonus (+2% per completed set, cap +10%) — meaningful enough to feel earned, small enough that collection stays aesthetic, not power. Collections are exhibited: the Motorcade community event literally parades players' equipped Rides through restored streets. Player benefit: self-expression inside a puzzle genre that usually offers none. Business benefit: collections are the IAP core (Section 8); parade visibility converts collection from private hobby to social signal, the classic multiplier on cosmetic conversion.

### Peak-End Rule
Sessions are remembered by their peak and their end, so both are designed. Peak: the last-car choreography — pull-back camera, the lot exhaling, traffic streaming in a choreographed flow, horns resolving to melody; on district completion, the timelapse (streets flow, shops open, lights on, pedestrians return) is the super-peak. End: the game never ends a session on failure — after any loss in an event mode, the next tap surfaces a guaranteed-solvable standard jam ("one for the road"); and the session's natural exit point, the City Income collect + "tomorrow at the Depot" teaser, is warm and complete. Rush Hour is deliberately surfaced late in a session so its one-attempt drama lands as a memorable peak, win or lose. Business benefit: peak-end memory is what a D1 number *is* — players return to the feeling of the last thing that happened.

### FOMO (soft, and honestly bounded)
Time-limited content exists — Rush Hour is today-only, Ambulance Run is weekends, seasonal liveries rotate — but scarcity is honest and bounded. Every seasonal livery states its return window in the item card ("Returns in ~90 days"); nothing is "never again." Rush Hour's global pass-rate ("Today: 11% cleared") creates social urgency without a paywall — the attempt is free, once, for everyone. There are no countdown timers on real-money purchases anywhere in the game. Player benefit: appointment excitement without dread. Business benefit: soft FOMO drives the daily Rush Hour appointment (target 55% DAU participation) and weekend Ambulance Run spikes, lifting sessions/day toward the 3–5 band without burning trust.

### Habit Formation (cue → routine → reward)
The designed habit loop, stabilized by week 2: **Cue** — a real-world context (commute seat, lunch table, couch at 9 pm) plus the knowledge that City Income capped (4-hour fill means roughly three natural collect windows per day, aligned to the 3–5 session target) and Rush Hour resets at 9 am local. **Routine** — collect income (5 s) → 3–5 jams (6–9 min) → one appointment (Rush Hour attempt or event rung, 1–2 min). **Reward** — income + streak tick + the day's Dispatch Board check-marks, ending on a completed unit. Push notifications reinforce only real cues (full income, Rush Hour open, streak at risk of pausing — max 1/day, quiet hours honored). Player benefit: the game slots into life instead of demanding a slot. Business benefit: cue-anchored habits are what the D30 band (7–10%) is made of; every system above exists to make the routine self-starting by day 14.

### Intrinsic vs. Extrinsic Motivation (and the crowding-out guard)
The intrinsic core is the read — insight is its own reward, and the design's first commandment is *never pay players for what is already fun*, because extrinsic rewards crowd out intrinsic ones. Concretely: there is no coin payout per slide or per bump avoided (only per clear); hints are player-summoned, never auto-played; no "watch ad to auto-solve" exists — the save-me offer appears only in move-limited modes where the player has explicitly opted into constraint; skins never alter vehicle behavior, so collection cannot corrupt the puzzle. Extrinsic systems (coins, income, pass Miles) are framed as *consequences of restoring the city*, narratively downstream of play, not the reason for it. Business benefit: protected intrinsic motivation is the only known defense against the genre's month-3 burnout cliff; it is why our late-game plan (Section 3) leans on harder reads, not bigger numbers.

### The Ethical Line
Gridlock City builds engagement on satisfaction, not compulsion, and commits to specific guardrails: no energy system and no forced waits; no punishment mechanics — nothing owned is ever taken; timers are opt-in only; no real-money countdown pressure and no fake scarcity (all rotations state return windows); interstitials never before level 12, never after a loss, 90-second cooldown, always after wins; spend-pacing awareness (accounts flagged at >$150/month get gentle friction: confirmation dialogs and a cool-down suggestion, and we decline to surface limited offers to flagged minors' devices per platform age signals); streaks pause rather than reset; and every dark-pattern candidate in review answers one question — "would a player who fully understands this system still thank us for it?" If no, it ships differently or not at all.

## 3. Complete Gameplay Loop

### Stage 1 — Install (store page → first open)
Store promise: "Untangle the jam. Rebuild the city." Screenshots lead with a mid-solve lot and a district timelapse frame; the preview video is one full 25-second solve ending on the last-car choreography. First open: no signup, no permission prompts, no logo parade — cold boot to a touchable lot in under 6 seconds on min-spec. **Time-to-fun target: first vehicle sliding under the player's thumb within 15 seconds of first launch; first level cleared within 45 seconds.** Retention job: prove the promise before asking for anything.

### Stage 2 — Tutorial (L1–L3, target completion ≥93%)
Show-don't-tell: L1 has four sedans and one obvious thread; a hand cursor with a dotted path demonstrates exactly one drag, then disappears forever if the player anticipates correctly (skip logic: any correct unprompted move suppresses remaining prompts). L2 introduces the bump — deliberately authored so most players bump once, hear the honk, see the wobble, and learn "mistakes are free." L3 delivers the first real read (knot depth 3, findable in ~15 s). No text beyond three 4-word labels. Emotional beat: "I already get this, and I'm good at it." Retention job: hit ≥93% completion and seed the competence identity in under three minutes.

### Stage 3 — First Win Arc (L1–L8, session 1)
Every clear plays the (scaled-down) signature choreography; by L5 the city map opens with Old Town at 60% and Riverside at 25% (Endowed Progress), and the player spends first coins on a visible project — the corner bakery's lights come on. L8 delivers the first Mystery Trunk. Session 1 ends, by design, near Old Town 80–90%: an almost-finished district is the strongest possible reason to return. Retention job: D1.

### Stage 4 — Second Session (same day)
Three engineered pulls, no pressure: (1) City Income hit its 4-hour cap while away — the Depot icon shows the exact amount waiting; (2) any half-solved lot resumes exactly where left (Zeigarnik); (3) Old Town's remaining 1–2 projects are one session from the first full district timelapse. The notification permission prompt appears only *after* that timelapse, when goodwill peaks — copy: "Want a ping when the city's earned you something?" Retention job: convert D1 into a 2-session day, the strongest single predictor of D7 in this genre.

### Stage 5 — Daily Habit (stabilized by ~day 7–14)
The routine, minute by minute:
- 0:00–0:20 — open, collect City Income at the Depot, glance at Dispatch Board (3 daily tasks).
- 0:20–7:00 — three to five jams (the day's chapter progress; one is usually a stretch jam).
- 7:00–8:30 — the appointment: Rush Hour attempt (one try, global pass-rate on screen) or the weekend Ambulance Run rung.
- 8:30–11:00 — spend: fund a district project, browse the Garage, tick the City Pass tier; exit on the "tomorrow at the Depot" teaser.
Three to five such sessions/day (income cap at 4 h creates natural collect windows). Retention job: make the routine self-starting — cue-anchored, complete in under 12 minutes, never ending on a loss.

### Stage 6 — Long-Term Progression (weeks 2–8)
Districts 3–6 restore (one every 3–5 days); the mechanic vocabulary completes (VIPs, ambulances, Metered Lots, roundabouts, multi-lot gates); City Pass Season 1 ("Tram Revival") runs its 4-week arc ending in the tram line landmark rolling through three districts; the first livery set completes; Ambulance Run leagues place the player among 50 similar-skill Commissioners. Difficulty bands widen and the player starts self-identifying by archetype (Untangler / Restorer / Collector / Ladder Climber). Retention job: D7→D30 — convert habit into identity.

### Stage 7 — Late Game (months 2+)
All 12 launch districts complete around day 45–60 for engaged players. Late-game systems take over: **Gold Plates** (retrofit mastery — re-clear any jam at par slides for a gold plate on its map node; 320 plates to hunt); **Cold Cases** (the Rush Hour archive — every past daily jam replayable, untimed, with its historical pass-rate); Metropolitan Expansion boroughs ship monthly (Section 18); ladder seasons reset every 4 weeks with placement rewards; collection seasons rotate. Retention job: give mastery players a mountain and collectors a horizon.

### Stage 8 — Endless Play
Two systems never exhaust. (1) **Overtime Shifts**: the JamForge generator + solver (Section 6) produces unlimited rated jams; a daily rotating set of 10, tagged by pattern ("Zipper Thursday"), with a weekly par-slides leaderboard. (2) The LiveOps cadence itself (Section 9): daily Rush Hour, weekly Night Shift and Food Truck Friday, weekend Ambulance Run, monthly Gridlock Gauntlet and Motorcade. Content cost per marginal week is near-zero because the generator carries the volume and humans curate the peaks. Retention job: guarantee that no player ever opens the game to nothing.

## 4. Progression System

### Phase Definitions
| Phase | Level Band | Player State | What Unlocks |
|---|---|---|---|
| Beginner | L1–L20 | Learning the read; bumps frequent and funny; no fail states | Map (L5), Mystery Trunks (L8), Garage + Your Ride (L10), Morning Commute (L10), interstitials (L12), Clean Run + Impound Lot (L14), Dispatch Board (L15), one-ways (L16), Rush Hour (L20) |
| Intermediate | L21–L60 | Reads knots of 4–6; plans 2 moves ahead; daily habit forming | Trailers (L21), City Pass (L25), oil slicks (L26), Ambulance Run (L28), Motorcade (L30), VIPs (L31), Horn Library (L34), ambulances (L37), Metered Lots + save-me (L45), roundabouts (L52), multi-lot gates (L60) |
| Advanced | L61–L180 | Mixes full vocabulary; chases Clean Exits and event ladders | Gold Plates (L70), Overtime Shifts (L80), ladder leagues (L90), Cold Cases (L110) |
| Expert | L181+ | Mastery identity; plays for par, plates, ladders, collections | Expansion boroughs, seasonal pattern tags, Commissioner rank prestige track |

### Unlock Schedule (feature → gate → rationale)
| Feature | Gate | Why Gated There |
|---|---|---|
| City map & projects | L5 | Competence first; meta lands after the third insight "click" |
| Mystery Trunks | L8 | Variance enters only after the base loop's value is proven |
| Garage & Your Ride | L10 | Identity choice as a day-1 capstone; too early = noise |
| Interstitials | L12 | First ad only after ~25 min of pure value; goodwill before monetization |
| Clean Run streak / Impound Lot | L14 | Skill expression needs a stable skill; streaks before that punish learning |
| Dispatch Board | L15 | Daily structure begins when there is enough vocabulary to vary tasks |
| Rush Hour | L20 | One-attempt drama requires earned confidence (~2 days in) |
| City Pass | L25 | Pass value is legible only once meta + events exist |
| Ambulance Run | L28 | Weekend ladder needs timer literacy from ambulance intro teasers |
| Metered Lots (move limits) | L45 | Constraint modes only after unlimited-mode mastery; save-me RV arrives with it |
| Multi-lot gates | L60 | The "second act" — doubles spatial scope for the retained core |

### Difficulty Scaling Rules
Difficulty is a vector, tuned per level by the solver: **knot depth** (forced-order dependency chain: 2–3 Beginner, 4–6 Intermediate, 6–9 Advanced+), **vehicle count** (4–6 → 8–14 → 14–22), **distractor ratio** (share of vehicles off the critical path: ≤30% early, up to 55% late — distractors create the read without deepening it), **static density** (cones/dumpsters), and **modifier load** (max 2 modifier types per level until L75, 3 after). Rules: never introduce a new mechanic in a stretch jam; never stack a new mechanic with Metered moves within its first 5 appearances; post-fail (event modes) the next standard jam is drawn from the easy band.

### Reward Pacing (cadence of big moments)
- Every level: choreography + coins (base 30 early → 60 by L100; stretch jams pay 1.5×).
- Every ~6 levels: Mystery Trunk (variance spike).
- Every 3–5 days: district timelapse (the mega-moment) + 20 Medallions + Blueprint.
- Every 2 districts: landmark reveal (fountain, tram line, night market…) — the trophy-case beat.
- Every week: Impound Lot pick, ladder result, Food Truck Friday payout.
- Every 4 weeks: season finale (pass track ends on a landmark, never on a currency dump).

### The Skill Curve (what is actually being trained)
The trained skill is **dependency-graph reading**: seeing vehicles not as objects but as a partial ordering ("this one is free *after* those two"). Sub-skills develop in order: facing recognition (weeks 1), chunking common patterns (Zipper, Comb, Plug — week 2+), planning depth (holding 3–5 exits ahead), and finally sequencing under optional pressure (ambulances, ladders). Mastery is made visible: Clean Exit badge rate on the profile, par-slides deltas per level, Gold Plates on the map, Rush Hour lifetime pass-rate vs. the global average, and the Commissioner rank ribbon that fills from all of the above. The game says "you are getting smarter," and shows the receipts.

## 5. Economy Design

Design stance: two currencies the player thinks in (Coins, Medallions), four instruments with jobs (Boosters, Impound Keys, Transit Tickets, Blueprints), one season meter (Miles), and deliberately **no energy**. Everything feeds the city; nothing gates the next jam.

### Coins (soft currency)
- **Earn:** level clears (30–60 base by band; stretch 1.5×); City Income drip from restored districts (see table); Dispatch Board (120/day); Rush Hour clear (150); events; Morning Commute.
- **Sinks:** district projects (85% of sink volume; costs scale by district index), Detail Shop paints for Your Ride (200–800), horn tuning variants (300), Beautification repeatables (trees/benches/planters, 500 each, cosmetic, infinite sink), event re-entries (200).
- **Daily earn vs. sink, engaged mid-game player:** earn ≈ 1,400–1,700 (wins ~450, income ~600, missions ~250, events ~200) vs. project pressure ≈ 1,500–2,000/day at the current district — a deliberate mild deficit.
- **Pinch point:** the last 2 projects of each district cost ~40% of the district total, landing 1–2 days after its chapter's jams finish. This is the moment 2× City Income (rewarded ad) and the starter pack earn their keep — and it is bridgeable by play alone within 36 hours, by policy.

### City Income (the idle-lite drip)
Each restored district generates Coins per hour, accruing offline, **capped at 4 hours** (collect at the Depot; remote-config tunable). Rates: Old Town 12/h, Riverside 14/h, then +2/h per district (12th district 34/h; all-12 total 276/h). Completed livery sets add +2% each (cap +10%). The cap is the habit metronome: ~3 natural collect windows/day. The 2×-for-4h rewarded ad doubles the *rate*, not the cap window — value without schedule pressure.

### Medallions (hard currency — taxi medallions, the city's scarce license)
- **Earn (free player ~8–12/day):** district completion (20), Dispatch Board weekly chest (15/wk), achievements, Rush Hour clear (5), ladder placement (10–60/wk), City Pass free track, Impound trunks (occasional 10–25).
- **Sinks:** boosters (Tow Hook 25, Dispatcher Call 15, Green Wave 20, Grip Tires 20), save-me +3 moves (15, or 1 rewarded ad), Garage skins (Rides 300–900, livery sets 500–1,200 across 4 pieces), featured weekly skin rotation, Impound re-roll (10).
- **Daily earn vs. sink:** free players can fund ~3–4 boosters/week *or* bank toward a 300-Medallion Ride in ~8–10 days — a real but unhurried choice.
- **Pinch point:** Advanced band (L90+) where stretch jams tempt Dispatcher use; never a wall — every jam remains solvable unaided, verified by solver.
- **Exchange policy:** Medallions→Coins at 1:15 (one-way faucet for payers); Coins never convert to Medallions.

### Energy — deliberately none
This audience (25–45, lunch-break and commute play, low patience for forced waits) churns on wait-walls, and Parking Jam's session ceiling is naturally self-limiting (insight fatigue after ~20–25 min). Session frequency is instead shaped by the City Income cap, daily Rush Hour, and the Dispatch Board — appointment pulls, not locked doors. The revenue an energy system would add via refill IAP is structurally replaced by cosmetics and the pass; the retention it would cost is not replaceable.

### Boosters
| Booster | Effect | Price | Free Earn Rate |
|---|---|---|---|
| Tow Hook | Tow truck drives in and removes any 1 vehicle | 25 Medallions or 1 rewarded ad (1/day cap) | ~1.5/wk (Commute, Impound, events, pass) |
| Dispatcher Call | Highlights the next 3 vehicles of a valid exit order | 15 Medallions | ~1/wk |
| Green Wave | One-way arrows suspended for 15 s | 20 Medallions | ~0.5/wk |
| Grip Tires | Oil slicks inert this level | 20 Medallions | ~0.5/wk |
Rules: boosters never auto-suggest during play except the Dispatcher pulse after 6+ bumps in 30 s; no booster is ever required (solver-verified); inventories never expire.

### Impound Keys (skill instrument)
Earned only via Clean Run streaks (5 consecutive ≤1-bump clears = 1 Key). 3 Keys open the weekly **Impound Lot**: three locked trunks, distinct muffled audio hints, pick one (coin bundle 300–600 / booster pair / livery shard ×2, with a 5% full-livery jackpot). Cap: 9 Keys banked. Job: makes clean play an economy input — mastery literally pays.

### Transit Tickets (event instrument)
3 free Ambulance Run entries per weekend day; extra runs cost 1 Ticket. Earn: Dispatch weekly chest (2), Gauntlet milestones, occasional trunks. Cap: 5. Job: lets ladder players buy *attempts with earned play*, never with money (Tickets are not sold — an explicit fairness stance for competitive modes).

### Blueprints (special currency)
1 per district completion, plus event finales. Sink: landmark construction (Fountain 2, Tram Line 4, Night Market 5, later landmarks 5–8). Job: converts long-arc play into the trophy case; Blueprint gaps set landmark cadence (~every 2 districts).

### Miles (season currency)
Earned per vehicle exited (1 Mile) with bonuses from missions and events; the City Pass season track (Section 8) is 40 tiers / ~4,000 Miles over 4 weeks — reachable at ~25 exits/day free, comfortably inside one engaged session. Resets each season; unspent Miles convert 10:1 to Coins at season end (no hoard anxiety).

### Daily & Weekly Reward Tables
**Morning Commute (daily login, 7-day repeating board):**
| Day | Reward |
|---|---|
| 1 | 100 Coins |
| 2 | 150 Coins + 2 Medallions |
| 3 | 1 Dispatcher Call |
| 4 | 200 Coins |
| 5 | 3 Medallions + 100 Coins |
| 6 | 1 Green Wave |
| 7 | 1 Tow Hook + 300 Coins + 5 Medallions |

**City Council Goals (weekly missions chest):** 400 Coins + 15 Medallions + 2 Transit Tickets + 150 Miles on completing 12 of 18 weekly tasks (tasks span jams cleared, Clean Exits, ambulances rescued, projects funded, event attempts — no task requires spending).

### Balancing Rules
- **Payer vs. non-payer progression:** payers may move through districts at most 1.4× faster (boosters + income doublers); cosmetics carry zero progression power. Monitored weekly via matched-cohort district-index deltas.
- **Free booster floor:** free players earn ≥3 booster-equivalents/week across systems (audited monthly; remote-config topped up via events if under).
- **Sink coverage:** total daily sinks ≥ 105–120% of median daily earn in Beginner–Advanced (mild scarcity), flipping to surplus at Expert where Beautification and Detail Shop absorb overflow.
- **Reward legibility:** no reward smaller than 5% of its currency's median daily earn (nothing feels like lint).

### Anti-Inflation & Anti-Hoarding Levers
Income cap (4 h) bounds idle inflow; project costs scale with district index (D3 ≈ 2,400 total → D12 ≈ 9,500); Beautification is an infinite cosmetic sink; Medallion→Coin faucet is one-way; Keys cap at 9 and Tickets at 5 (banked excess converts to Coins at cap, 100/ea, so caps never *destroy* value); season Miles sunset 10:1. Remote-config levers: income rates, trunk odds, project costs (±20% guardrail bands), Mile pacing — all tunable without client release.


## 6. Level Design Philosophy

### Difficulty Curve Shape
Not a ramp — a tide. Each chapter runs 3–4 waves of tension and release: two standard jams → one stretch jam (top of band) → one breather (bottom of band, high spectacle). Chapter position matters: chapters open easy (re-entry warmth), peak at 70–80% depth (the "chapter boss" stretch jam), and close with a breather+showcase pair so the district timelapse lands on a high. Across the whole game, band ceilings rise while band floors rise slower — the gap between breathers and stretch jams *widens*, which is what makes veterans feel range instead of grind.

### Banding & Target Rates
Unlimited-move jams cannot be hard-failed, so "difficulty" is measured in soft metrics; constrained modes (Metered Lots, Rush Hour, Ambulance Run) carry true fail rates.
| Band | Share of Levels | Median Solve Time | Quit-Without-Clear | Hint (Dispatcher) Use | Hard-Fail Rate (constrained modes) |
|---|---|---|---|---|---|
| Easy / breather | 25% | 35–60 s | <0.5% | <1% | 2–5% |
| Medium / standard | 50% | 60–120 s | <1.5% | 2–4% | 8–14% |
| Hard / stretch | 20% | 120–240 s | <4% | 6–10% | 18–25% |
| Showcase / boss | 5% | 150–300 s | <5% | 8–12% | 25–30% (Rush Hour only) |
Alert thresholds (auto-flagged in the difficulty dashboard): any level with quit >6%, Dispatcher use >15%, or solve-time P90 > 3× median gets pulled into rework within 48 hours.

### Pattern Vocabulary (introduction → mastery → mixing)
Named patterns, with introduction levels and the mixing cadence (introduce solo → 3–5 levels of variations → mix with one prior pattern → enter the general pool):
- **Zipper** (L4): interleaved opposing rows; the read is "which end unzips."
- **Plug** (L7): one car corks the single exit lane; everything queues behind the cork's dependency.
- **Comb** (L11): parallel teeth with one crossing blocker; teaches lateral scanning.
- **Freight Wall** (L9, with box trucks): a 3-cell truck as a movable wall — moving it is the move.
- **Onion** (L17): nested rings around a center car; solve outside-in, exit inside-out.
- **Decoy** (L23): the "obvious" first car is a trap; the true thread starts in a dull corner. Decoys are capped at 1 per level and never in breathers.
- **Domino Run** (L27): each exit frees exactly one next vehicle — a designed flow-state level type used for breathers late.
- **Slick Corridor** (L26, with oil): slides overshoot to walls; position becomes a resource.
- **Velvet Rope** (L31, with VIPs): the exit gate holds until the VIP leaves; re-orders the whole read.
- **Two-Door** (L38): two street exits split the lot into competing flows.
- **Carousel** (L52, roundabouts): driving onto the board rotates facing 90°; converts "impossible" facings into solvable ones.
- **Border Crossing** (L60, multi-lot gates): vehicles exit lot A into lot B; the read spans rooms.
From L75, weekly Overtime tags recombine the vocabulary ("Zipper Thursday," "Double Decoy weekend") so pattern-mixing itself becomes live content.

### Breathers, Skill-Checks, Showcases
- **Breathers** (every 4th–5th level): low knot depth, high vehicle count — lots of exits, minimal thinking; pure Goal Gradient candy. Domino Runs live here.
- **Skill-checks** (chapter positions 70–80%): a just-taught pattern appears with zero scaffolding; passing unaided is the point. Skill-checks are never Metered.
- **Showcases** (chapter finales): big lots, choreographed exit potential, always ending in an extended last-car sequence — designed to be recorded and shared (Section 11).

### Production at Scale (the JamForge pipeline)
1. **Generate:** JamForge produces candidate lots from pattern grammars + constraint targets (knot depth, vehicle count, distractor ratio, modifier load).
2. **Solve & score:** the solver computes minimal exit sequences, par slides, branching factor, decoy strength, and a bump-likelihood estimate (probability a greedy player bumps in the first 3 moves — our proxy for "reads as tricky").
3. **Curate:** a level designer reviews ~4× the shipping volume, tunes spectacle (exit choreography lanes), and tags band + pattern. Throughput: 1 designer curates 60 jams/week; launch needs 320 + a 6-week buffer.
4. **Validate:** three bot personas (greedy, planner, chaotic) simulate 500 runs/level to predict solve time and quit risk; flagged levels go to a 200-player soft-launch cohort with per-level funnels before entering the live sequence.
5. **Tune live:** every level's band assignment is remote-config; sequence hotfixes ship without client updates.

## 7. Retention System

### Daily Login — Morning Commute
The 7-day repeating board (table in Section 5) is deliberately modest: login rewards are a greeting, not the reason to come. It sits on the Depot screen, auto-claims with one tap alongside City Income, and never interrupts play.

### Weekly Arc
The week has a shape: Monday resets City Council Goals (18 tasks, chest at 12); Tuesday is Night Shift; Friday is Food Truck Friday; the weekend runs Ambulance Run; Sunday closes the ladder and pays placement. The Impound Lot pick (from banked Keys) is designed as Sunday-evening ritual — a warm end to the week.

### Streaks (with forgiveness)
- **Green Light Streak** (daily-play streak): each consecutive day played lights one lamp on a 7-lamp traffic signal; day 7 pays 10 Medallions + 1 booster and re-arms. Forgiveness: one automatic **Snow Day** per week — a missed day consumes it silently and the streak holds (the signal shows a snowflake, a small honest acknowledgment). A second missed day *pauses* the streak at its count; it resumes, never resets to zero.
- **Clean Run Streak** (skill streak, Section 5): ≤1-bump clears build toward Impound Keys; breaking pauses at the last milestone.
Both streaks obey the covenant: nothing earned is ever removed.

### Missions & Quests
- **Dispatch Board (daily):** 3 tasks drawn from a 24-task pool, auto-scaled to the player's band ("Clear 5 jams," "3 Clean Exits," "Rescue 1 ambulance," "Fund a project"). Rewards: 40 Coins each + 120-Coin completion bonus + 30 Miles. Refresh 1 task/day free.
- **City Council Goals (weekly):** 18 tasks; chest at 12 (400 Coins, 15 Medallions, 2 Transit Tickets, 150 Miles). Tasks never require spending or ad views.

### Achievements — Service Medals
Ribbon-tiered (bronze/silver/gold) across careers: Exits (100/1,000/10,000 vehicles), Clean Exits, Ambulance rescues, Districts restored, Landmarks built, Rush Hour clears, Gold Plates. Medals pay Medallions (5/15/40) and fill the Commissioner rank ribbon on the profile. Job: a slow, always-advancing meta-meter for the mastery archetype.

### Collections & Albums
The Garage (Rides, Livery sets, Horn Library), the landmark trophy case on the map, Gold Plates per chapter, and Cold Case completion stamps. Every collection surface shows counts (4/6, 12/16) — Completion Bias with receipts. Seasonal sets state return windows on their cards.

### Events Cadence
Daily Rush Hour; Tuesday Night Shift; Friday Food Truck Friday; weekend Ambulance Run; monthly Gridlock Gauntlet and Motorcade; seasonal holiday events (full calendar in Section 9). Cadence rule: at most one *new* thing per day — appointments, not clutter.

### Season Pass Structure
City Pass (Section 8): 4-week seasons, 40 tiers, free + paid track, Miles from ordinary play (~25 exits/day pace). Season finales always end on a landmark or Ride, never a currency pile — the last tier must be a screenshot.

### Limited-Time Rewards
Weekly featured skin rotation (Medallions), event-exclusive liveries (return in ~90 days, stated), Gauntlet milestone frames. No "last chance forever" anywhere.

### Comeback & Re-Engagement Flows
| Lapse | On Return | Why It Works |
|---|---|---|
| 3 days | Depot overflow crate: 4 h of income honored beyond cap + 1 Tow Hook; resume card on the exact half-solved jam | Removes "I lost my momentum" friction; Zeigarnik re-entry |
| 7 days | "The city held your spot": 300 Coins, 10 Medallions, streaks restored to pre-lapse counts, current chapter's next jam pre-set to easy band | Re-onboards skill gently; proves nothing was taken |
| 30 days | Commissioner Recall: 3-day quest chain paying 800 Coins + a comeback paint; one district project discounted 50%; difficulty recalibrated one band down for 10 levels | A dignified fresh start with visible momentum |
Win-back pushes (only if opted in) mirror these states and stop after 2 unanswered sends in 30 days — silence is an answer we respect.

### Push Notifications (opt-in, value-first)
Policy: max 1/day, default quiet hours 21:30–09:00 local (user-adjustable), every send tied to a real game state, all copy A/B tested for usefulness, one-tap deep link to the referenced state. Opt-in prompt appears only after the first district timelapse. At least these five, verbatim:
1. "Depot's full: 640 Coins waiting from Harborfront and Old Town. 10 seconds to collect."
2. "Rush Hour is live — today's jam is The Fishbone. 11% have cleared it. One attempt."
3. "4 cars left in the Riverside lot you started at lunch. The engines are still idling."
4. "Ambulance Run finale tonight: you're 2 rescues from the Night Pulse siren horn."
5. "Market Quarter is one project from its night market. The lanterns are already strung."
6. "Your Green Light Streak hits gold tomorrow. We saved you a Snow Day just in case."
Never sent: guilt copy, fake urgency, purchase prompts, or anything untrue about game state.

### KPI Ownership
Each retention system carries a number it is accountable for: Morning Commute + streaks own the D1→D3 bridge; Dispatch Board and the income cap own sessions/day (3–5); Rush Hour owns the daily appointment (≥55% DAU); Ambulance Run and leagues own weekend WAU; comeback flows own resurrection rate (target: 12% of 7-day-lapsed return within 14 days). When a band slips, the owning system is tuned first — retention debugging by subsystem, not by guesswork.

## 8. Monetization Plan

Stance: hybrid, cosmetics-led. Ads monetize time from non-payers without taxing trust; IAP monetizes identity (skins), convenience (boosters), and commitment (pass). Nothing sold touches puzzle fairness. Projected revenue mix: launch 65% ads / 35% IAP, shifting to **55% ads / 45% IAP by month 6** as the Garage economy matures. Blended ARPDAU target: $0.09–$0.12 at soft launch, $0.12–$0.16 by month 6.

### Rewarded Video (player-initiated, the backbone: 2–4 views/DAU)
| Placement | Offer | Psychology | Guardrail |
|---|---|---|---|
| Save-Me | +3 moves in Metered/event modes (or 15 Medallions) | Sunk-cost rescue at peak motivation — the knot is *almost* untangled | Only in opt-in constrained modes; max 1/level; never in the unlimited base game |
| Tow Hook Daily | 1 free Tow Hook | Endowment: a banked power feels like property | 1/day cap; identical item to the paid version |
| Depot Doubler | 2× City Income rate for 4 h | Efficiency instinct — pays the return trip twice | Max 2 active windows/day; never required to hit economy targets |
| Trunk Double | Double a just-revealed Mystery Trunk | Reward Prediction: desire formed *before* the offer; doubling a known prize feels fair, not gambled | Offer appears after reveal only; 1 tap decline, no repeat nag |
| Impound Second Pick | Open one extra trunk at the weekly Impound Lot | Curiosity closure on the two roads not taken | 1/week; only after the free pick |
All rewarded slots are opt-in, clearly priced in time (":30 ad"), and never interrupt play. No placement exists for the base loop's progression.

### Interstitials (2–4 impressions/DAU)
Rules, exact: **never before level 12**; **only after level wins** (never after losses, never mid-solve, never during events or timelapses); **90-second cooldown** minimum between impressions (remote-config, may lengthen for high-LTV cohorts); hard cap 12/day; skippable per network standard; any IAP purchase grants a 24-hour interstitial holiday; No-Ads removes them permanently. Psychology: post-win placement rides the dopamine tail where tolerance is highest; the loss-side ban protects the frustration→relief cycle that our retention depends on.

### Banner Policy: none
Banners would sit in the one-thumb zone, clip the lot on small devices, drag CPMs down-market, and read as cheap against the toy-diorama art. The premium feel *is* a monetization asset — it is what makes $4.99 skins plausible.

### Offer Wall: declined at launch
Offer walls monetize a small segment while importing support tickets, attribution disputes, and a discount-hunting mindset that corrodes a cosmetics economy. Our 25–45 audience skews low-tolerance for sketchy surfaces. Revisit only if month-6 ad ARPDAU underperforms band by >20%, and then only behind a settings-page entry point.

### IAP Catalog
| Item | Price | Contents / Notes |
|---|---|---|
| Starter Pack — "Commissioner's Kit" | $2.99 | 300 Medallions, 2 Tow Hooks, 2 Dispatchers, exclusive First Day paint, 24 h ad holiday. Surfaces after the first end-of-district coin pinch (L18–25). No countdown. |
| No-Ads | $5.99 | Removes interstitials permanently (rewarded stays, it is player property); one-time 50-Medallion thank-you |
| City Pass | $4.99 / 4-week season | Paid track: exclusive Ride + 4-piece livery set + ~600 Medallions of value + finale landmark variant. Retro-buy grants all earned tiers; Miles come from normal play |
| Medallion ladder | $1.99 / $4.99 / $9.99 / $19.99 / $49.99 | 200 / 550 / 1,200 / 2,600 / 7,000 Medallions. No first-purchase multipliers, no fake strikethrough pricing |
| Livery set bundles | $3.99–$7.99 | Full 4-piece sets (Checker Cab Co., Sunday Classics, Silent Volt EV) + matching horn |
| Landmark bundles | $4.99–$9.99 | Cosmetic city packs: plaza variants, tram car paint, night-market lantern colors — pure Restorer-archetype identity |
Rejected: subscriptions at launch (a "Depot Club" — 8 h income cap + daily booster — is a month-4+ test, shipped only if it can be honestly better value than No-Ads + Pass combined); loot boxes for money (Mystery Trunks are play-earned only, and their odds are published in-game).

### Why Cosmetics Work in This Genre (the core bet)
1. Vehicles are 100% of screen attention, 100% of session time — skins are seen more here than in almost any genre.
2. **Your Ride** guarantees the equipped skin appears in every level and stars in the final-exit choreography — the peak moment wears your identity.
3. Horns are *audible* cosmetics: your horn punctuates your solves and the win melody. Sound identity is rare and premium.
4. The Motorcade parade and shared Exit Replays (Section 11) make skins socially visible — cosmetic conversion's known multiplier.
5. Skins carry zero power, so buying one never taints the competence fantasy the whole game protects. Players pay to *look* clever, having already proven they are.

### Anti-Dark-Pattern Commitments
- No fake discounts, strikethrough anchor prices, or "97% off" theater.
- No pay-to-progress walls disguised as difficulty: every jam solvable unaided, solver-verified, forever.
- No countdown timers on any real-money purchase; limited items state their return window.
- No energy, no forced waits, no punishment mechanics that confiscate owned value.
- Interstitials never punish failure or interrupt thought; loss screens are ad-free.
- Trunk odds published in-game; trunks never purchasable with money.
- Spend-pacing awareness: >$150/month accounts get soft friction (confirmation + cool-down suggestion); platform minor-age signals suppress limited-offer surfacing entirely.
- Uninstall-bait copy ("your city will decay") is banned in notifications and ads alike; the city never degrades.


## 9. LiveOps Roadmap

### Weekly Cadence
- **Daily:** Rush Hour (9:00 local) — one authored hard jam, one attempt, live global pass-rate ("Today: 11% cleared"). Clear pays 150 Coins + 5 Medallions + a dated stamp. Yesterday's jam retires into Cold Cases.
- **Monday:** City Council Goals reset; Overtime Shift weekly pattern tag announced.
- **Tuesday:** **Night Shift** (18:00–24:00): lots lit only by headlight cones that follow vehicle facing — the same reads, newly tense; 1.5× Miles.
- **Friday:** **Food Truck Friday**: special lots seeded with food trucks; each truck cleared parks at the nearest restored district and drips +6 Coins/h through Sunday (visible, sizzling, staffed).
- **Weekend:** **Ambulance Run** — chain-rescue ladder: runs of escalating jams, every ambulance rescued inside its 30-second window extends the chain multiplier; 3 free runs/day, extra runs cost Transit Tickets (never money). Leagues of 50; Sunday 20:00 payout (10–60 Medallions + top-3 siren horn variants).

### Monthly Cadence
- **Gridlock Gauntlet** (first weekend +3 days): 12 escalating jams, one continuous attempt path with 3 checkpoint chests; finisher frame cosmetic.
- **Motorcade** (mid-month community event): a global meter counts every player's vehicle exits toward a city-wide target (launch value 40M). On completion, every contributor (≥50 exits) receives the event livery, and the game broadcasts a parade through the restored districts — sampling real participants' equipped Rides with their city names on tiny flags.
- **Season roll:** City Pass seasons run 4 weeks, each themed to a landmark arc (Season 1 "Tram Revival," Season 2 "Harbor Lights," Season 3 "Night Market Weeks").

### Holiday Events (annual beats, all mechanically native)
| Event | Window | Twist |
|---|---|---|
| Love Bug Weekend | Feb 13–15 | Paired cars must exit consecutively to bonus; heart-horn livery set |
| Spring Street Fair | Mid-April, 5 days | Fair stalls as temporary static blockers that pay Coins when their lane clears |
| Beach Run | Early July, 9 days | Coastal lots, surf-rack liveries, ice-cream trucks as bonus exits |
| Haunted Rush | Oct 24–31 | Fog-of-war lots (Night Shift rules + drifting fog), ghost-gray livery with a theremin horn |
| Winter Lights Parade | Dec 12–26 | Snowbank blockers that a plow vehicle (event booster) clears; the parade route lights district by district |
| Countdown Convoy | Dec 29–Jan 1 | 10-jam midnight ladder; finishing before local midnight fires city-wide fireworks over the map |

### Content Pipeline & Cost
Steady state needs: 30 curated jams/week (1 level designer + JamForge), 1 event configuration/week (LiveOps designer via CMS — no client releases), 1 livery set/month (1 artist at 50%), 4 Rush Hour jams/week authored by hand (the daily must feel signed). Total live team: 2.5 FTE content + 1 producer/analyst. All events are remote-config templates: schedule, rewards, and modifiers are data.

### Example 12-Week LiveOps Calendar
| Week | Featured / Season | Midweek | Weekend | Community |
|---|---|---|---|---|
| 1 | Season 1 "Tram Revival" opens | Night Shift | Ambulance Run | — |
| 2 | Featured set: Checker Cab Co. | Night Shift + Food Truck Fri | Ambulance Run | Motorcade meter opens |
| 3 | Overtime tag: Double Decoy | Night Shift | Gridlock Gauntlet #1 | Motorcade parade + livery |
| 4 | Season 1 finale (tram rolls) | Night Shift | Ambulance Run | — |
| 5 | Season 2 "Harbor Lights" opens | Night Shift | Ambulance Run | — |
| 6 | Featured set: Silent Volt EV | Night Shift + Food Truck Fri | Ambulance Run | Motorcade #2 opens |
| 7 | Overtime tag: Carousel Week | Night Shift | Gridlock Gauntlet #2 | Motorcade parade |
| 8 | Season 2 finale (lighthouse) | Night Shift | Ambulance Run | — |
| 9 | Season 3 "Night Market Weeks" | Night Shift | Ambulance Run | — |
| 10 | Featured set: Sunday Classics | Night Shift + Food Truck Fri | Ambulance Run | Motorcade #3 opens |
| 11 | Overtime tag: Border Crossing | Night Shift | Gridlock Gauntlet #3 | Motorcade parade |
| 12 | Season 3 finale + Cold Case week | Night Shift | Ambulance Run | Community pass-rate retro |

### Future Expansion Hooks
Event templates are built to accept new modifiers (weather, night, fog) and new vehicle types without code; the Motorcade broadcast system is the seed for spectate features; Cold Cases seed a subscription-free "puzzle archive" surface that can host licensed puzzle-pack collaborations later.

## 10. Meta Game

### What It Is — City Rebuild
The out-of-level layer is the restoration of Meridian: 12 districts at launch, each a chapter of jams *and* a construction site. Clearing jams earns Coins; Coins fund district projects (7 per district: repave the crosswalks, reopen the bakery, fix the streetlights, restore the tram stop…). When a district's projects complete, its **timelapse** plays: streets flow, shops open, lights come on, pedestrians return — the game's largest emotional beat. The district map is simultaneously the chapter select, the trophy case (landmarks: Fountain, Tram Line, Night Market, Lighthouse, Observatory…), and an income property: restored districts drip City Income (Section 5), the idle-lite layer that makes returning feel paid.

### How Core-Loop Currency Feeds It
One clean pipe: jams → Coins → projects → timelapse → income → (return trip) → jams. Blueprints (1 per district completion, plus event finales) gate landmarks — the long-arc trophies. Miles from exits feed the seasonal pass whose finales are landmark variants, so even the season economy resolves into the city. Nothing in the meta requires a second resource loop to understand; the brief's audience wants order, not bookkeeping.

### Collection / Completion Structure
Three nested completions: projects within a district (7/7 punch list), districts within the city (12/12 at launch, map fog receding), landmarks within the trophy case (8 at launch, each with a plinth plaque recording completion date). Beautification repeatables (trees, benches, planters) give Expert players an infinite cosmetic sink with visible placement — the city literally accumulates their surplus.

### Why It Multiplies Retention for This Audience
The meta is the core fantasy at macro scale: a level un-jams a lot; the meta un-jams a *city*. For a 25–45 competence-motivated audience, restoration is proof-of-work they can look at — the map is a résumé. It also carries the three return mechanics that levels alone cannot: the income cap (habit metronome), the almost-finished district (Zeigarnik + Goal Gradient at day scale), and the landmark horizon (Curiosity Gap at week scale). Design target: players who fund ≥1 project on day 1 should show D7 ≥ 1.5× the D7 of those who fund none (tracked from soft launch; if the gap is smaller, the meta's first hour gets rework, not more pop-ups).

### How It Stays Optional
The **Next Jam** button is always one tap from anywhere; chapters unlock by clearing jams, never by funding projects. Untanglers can ignore the map entirely — Coins accumulate, and a one-tap **Fund All** on the district page converts surplus into progress in three seconds when curiosity finally strikes. Timelapses are skippable after 2 seconds. The meta never sends the player to fetch anything mid-session, and no jam is ever locked behind a landmark.

## 11. Social Features

Phasing principle: this audience compares outcomes asynchronously; it does not chat. Launch ships lightweight comparison; community scale ships after retention proves out.

### Launch (v1.0)
- **Rush Hour global pass-rate:** the daily jam shows the live worldwide clear percentage before the attempt and your result against it after ("You cleared it. 13% have."). Scoped leaderboard: none — a single honest number beats a ladder of strangers.
- **Friends (platform + friend code):** friends' Rush Hour results appear as small stamps on the daily card (cleared / not yet / didn't). No feed, no noise.
- **Exit Replay sharing:** every showcase clear and Rush Hour clear auto-renders a 10-second clip — the final choreography with the player's skins and horn, pass-rate card, and a district backdrop — one tap to save/share. This is the organic-growth engine: the clip is self-explanatory, features player identity (skins/horns), and ends on the game's best moment.
- **Ambulance Run leagues:** asynchronous ladders of 50 similar-skill players, weekly, with promotion/demotion. Names + Rides only; no contact surface.

### Post-Launch (months 2–5)
- **Ghost solves:** after clearing a jam, watch a friend's (or the global median's) replay of the same jam — mastery comparison without head-to-head pressure.
- **Depot Crews (phase 2):** teams of 20 pooling exits toward crew Motorcade targets and a shared garage showroom; join is opt-in and chat is emoji-signal only (preset horn-honks), sidestepping moderation load while keeping belonging.
- **Community competitions:** Motorcade (Section 9) is the flagship; seasonal "City vs. City" pass-rate friendlies (aggregate by country/metro opt-in) follow if Motorcade participation exceeds 35% of WAU.

### What We Deliberately Skip
Real-time multiplayer (session model conflicts with commute play), open chat (moderation cost, audience disinterest), and follower graphs (this is a puzzle game, not a network). Social exists to make competence visible and the city feel inhabited — nothing more.

## 12. Visual Direction

### Art Style
Stylized low-poly toy diorama: the city reads as a hand-built architectural model brought to life — chunky beveled vehicles, simplified facades, miniature trees like dyed sponge. Touchstones in words: a wooden toy street set photographed in warm afternoon sun; a seaside boardwalk travel poster's saturation; a museum model city where every tiny window glows. Sunny high-saturation palette on clean forms; zero grime, zero realism debt. The lot grid is always readable: asphalt cells are subtly tiled, lane markings crisp, exits marked with striped curb cuts and a soft arrow glow.

### Vehicles (and the eyes decision)
Vehicles are chunky, toylike, and personable — **no cartoon eyes**. Decision and rationale: pareidolia already gives cars faces (headlights read as eyes, grilles as mouths); we animate *that* — headlight blinks, grille "grins" via bumper light strips, suspension squash on bumps, an eager forward lean when a path clears. Eyes would skew the product toddler-adjacent for a 25–45 audience and would fight the Garage fantasy, where skins are beautiful miniature taxis, classics, and EVs a grown-up wants to own. Personality lives in animation and horn voice, not anatomy.

### Camera & Lighting
Portrait, fixed perspective camera at 55° pitch with an 8° yaw offset (the "slight isometric tilt" — enough parallax to feel dimensional, never enough to hide a cell). Finale pull-back rises 30% and widens to frame the street network as traffic flows. One warm key light (late-morning sun, ~35° elevation) with soft long shadows that stretch across the lot — shadows are part of the toy-diorama charm and double as depth cues; baked AO grounds every vehicle. Night Shift and Haunted Rush swap to headlight cones with cool ambient, same readability rules.

### Animation Principles
Anticipation → action → settle on every slide: a 60 ms lean before movement, eased acceleration, a two-bounce suspension settle. Bumps: squash 8%, wobble 300 ms, honk, single haptic tick — comedic, never violent. Exits: acceleration curve with a tiny rear dip, speed lines for 200 ms, curb-cut dust puff. The last car gets 0.4 s slow-mo, then the choreography: exited vehicles stream through surrounding streets in a synchronized flow for 2.5 s.

### Particles & Juice Policy
Restraint during the solve (max 2 concurrent particle systems; thinking space is sacred), spectacle at resolution: confetti ticks on the 3-2-1 countdown, exit dust, district timelapse fireworks. Every effect ≤ 1.2 s; nothing loops during input. Screen shake: never (the lot is a reading surface); we communicate impact through squash and sound instead.

### Feedback Hierarchy (what every tap communicates in <100 ms)
1. Touch-down on a vehicle: highlight + 2% scale lift + soft click (<50 ms).
2. Drag: the vehicle tracks the thumb 1:1 along its axis; a dotted path preview shows reachable cells; blocked cells tint coral.
3. Release: snap to cell with a settle bounce; if the street is reachable, the vehicle *commits* and exits (no second tap).
4. Bump: honk + wobble + haptic within 100 ms, blocker flashes once — the player always knows *which* car said no.
5. Illegal drag (off-axis): the vehicle refuses with a 4° head-shake rotation; no sound (not an error, just physics).

### Engineered Satisfying Moments
- The last-car glide + lot exhale + horn melody (every level).
- The 5-4-3-2-1 accelerating countdown celebration.
- District timelapse: dark → one streetlight → shops → crowds → traffic flowing (8 s, skippable at 2 s).
- Mystery Trunk pop and the Impound Lot hover-listen.
- Food trucks sizzling into place on Friday; the Motorcade parade featuring your Ride.
- The tram's first run across three restored districts (Season 1 finale).

### Color Palette (hex families)
- Coral family (action/accent): #FF6F61 base, #FF8A76 light, #E85546 deep.
- Sky family (environment/UI): #58C7F3 base, #8FDCFA light, #2FA8DC deep.
- Mint family (success/progress): #62D9B2 base, #8FE9CC light, #3BB893 deep.
- Sand/cream (surfaces): #F6E7C8, #FFF6E3.
- Asphalt (play surface): #3E4A5A base, #55647A light; lane paint #F9F4E8.
- Lemon accent (rewards): #FFD166.
Contrast rule: vehicles never share a family with the asphalt; every vehicle silhouette must pass a 3:1 contrast check against its cell.

### UI Style & UX Principles
UI borrows road-sign language: rounded rectangles, thick friendly sans, pictographic icons (a tow hook, a traffic signal for streaks, a meter for Metered Lots). Buttons live in the bottom 60% of the screen (one-thumb law). Principles: one primary action per screen; numbers always accompanied by their icon; no modal stacks deeper than one; celebration never blocks input for more than 1.2 s; every economy surface shows "where do I earn this" on long-press.


## 13. Audio Design

### Music Strategy — City Radio
Each district unlocks a station: Old Town AM (brushed swing-lite), Riverside FM (bossa), Market Quarter Funk Hour, Harborfront Slow Wave. In-level music is a low-intensity bed in the district's key that adds a layer as the cars-remaining counter falls (full band by "3 left") — the Goal Gradient, scored. Map and Garage use the radio at full warmth. Players can pin a favorite station; new stations are quiet meta rewards for the Restorer archetype.

### Ambient Layer
A living-city bed per district: distant traffic swell, gulls and rope-clank at Harborfront, market chatter and sizzle in Market Quarter, tram bells near the Junction. Restored districts sound *busier* than gridlocked ones — restoration is audible. Ambient sits 12 dB under SFX and never contains honks (honks are reserved as gameplay information).

### ASMR Layer (the core verb, made tactile)
The slide is the product: a velvety tire-on-asphalt roll whose pitch and grain follow drag velocity 1:1, a soft gravel settle at snap, a parking-brake ratchet on cell lock, a leather-creak lean on anticipation. Bumps are character comedy: each vehicle class has a horn voice (sedan chirp, taxi double-honk, box truck baritone, EV synth-toot, ambulance a polite whoop when idle). Exits: engine note swells, doppler past the curb cut. Haptics mirror the audio (light tick on snap, single medium on bump, success pattern on clear) so silent commuters keep the full tactile loop.

### Reward Sounds (variable-reward tiering)
Coins: soft clinks that chord as amounts rise. Mystery Trunk: rattle (anticipation) → pop → contents sting, with rarity raising harmonic brightness — common is a single chime, boosters a two-note clank, livery shards a triad shimmer, the 2% jackpot a full horn-section fanfare. Impound Lot trunks emit distinct muffled hints on hover (clink / clank / hum) — audio as information and desire. City Pass tier-up: a ticket hole-punch. District timelapse: the score's only full orchestral swell, 8 seconds, earned.

### Failure & Win Sounds
There is no buzzer anywhere in the game. Bumps honk in-character; an expired ambulance window is a soft exhale and a kind two-note "next time"; an event loss ends on a resolved (not diminished) chord. Wins: exits themselves are the melody — each exit plays the next note of the district horn-theme, so a chained solve literally performs the tune, and the last car resolves it; the mix ducks 40% during last-car slow-mo, then releases with the choreography.

### Emotional Progression Across a Session (Peak-End in audio)
Open: warm Depot sting on income collect (arrival). Middle: beds layer up and down with the tension waves of the level sequence. Peak: the biggest sound in any session is a timelapse or a Rush Hour clear fanfare, deliberately rationed. End: the "tomorrow at the Depot" teaser card carries a gentle streetlight hum and a single distant friendly honk — the city saying goodnight. Sessions end quiet and complete, never on a sting.

### Mix Policy
Three buses (Music / Ambience / SFX) with independent toggles; every piece of gameplay information lives on the SFX bus, so music-off players lose zero feedback. Loudness normalized to -16 LUFS integrated, true peak -1 dB; honk density capped (max 3 concurrent) with priority to the blocker the player just hit; frequency pocket reserved at 2–4 kHz for feedback sounds so they read over commute noise.

## 14. UX Design

### Menu Map & Navigation Model
```
                      CITY MAP (home)
        districts = chapters | landmarks | fog
       ┌──────────────┼───────────────────┐
     DEPOT           PLAY                GARAGE
  income collect   next jam (1 tap)    Rides | Liveries
  Morning Commute  events hub:         Horns | Detail Shop
  streak signal    Rush Hour, runs
       └────────── bottom tab bar ──────────┘
  overlays: Dispatch Board (bottom sheet), City Pass (top pill),
  Settings (top-left, out of thumb's way on purpose)
```
One-thumb law: all interactive elements in the bottom 60% of the screen; the top is for reading (counters, pass pill, pass-rate). Back is always the same bottom-left position; no screen is more than 2 taps from a jam. The **Next Jam** button is persistent on Map, Depot, and win screens.

### Tutorial Flow (screen-by-screen)
1. Cold boot → L1 lot fades in (no menu). Hand cursor + dotted path on the one obvious sedan. Player drags; it exits. (0:00–0:15)
2. Second vehicle highlighted; hand appears only after 4 s idle (skip logic: any correct unprompted move suppresses all remaining prompts). (0:15–0:30)
3. L1 clears → mini choreography + coins. Label: "Lot cleared." (0:30–0:45)
4. L2: authored so the natural first drag bumps. Honk + wobble + label "No harm done." The bump is *taught as safe*. (0:45–1:30)
5. L3: knot depth 3, no prompts. The first real read. Clear → full celebration. (1:30–2:30)
6. L4 win screen introduces the cars-remaining counter retrospectively ("You cleared 6 cars in 41 s").
7. L5 win → City Map reveal: Old Town 60% restored, first project affordable in one tap. (≈3:30)
8. First district timelapse (day 1–2) → notification permission ask, then Garage reveal at L10.
Time-to-first-win target: <60 s from cold boot. Tutorial completion target: ≥93% (Section 16 funnel).

### Accessibility
- Colorblind safety by construction: vehicle identity is never color-only — class silhouettes differ, facing is shown by windshield + light strip, one-way arrows are shape-coded, oil slicks have texture + sheen. A high-contrast lane-marking toggle and 3 colorblind palette remaps ship at launch.
- Haptics toggle (3 levels: full / key-moments / off), font scaling to 130% without layout breaks, reduced-motion mode (replaces slow-mo and pull-backs with cross-fades; disables confetti), left/right-hand UI mirroring, and a "calm honks" audio option (-6 dB, softened attack) for sound-sensitive players.

### Short-Session Support (<3 minutes must feel complete)
The minimum satisfying unit is: collect income (5 s) → one jam (60–150 s) → project tick or Dispatch check (15 s) → exit teaser. Every system saves instantly and mid-anything; the OS interrupt (call, stop arriving) never costs progress — the half-solved lot is exactly as left, engines idling.

### Long-Session Support (no fatigue walls)
Nothing hard-stops a long session: no energy, no daily play caps. Fatigue is managed by design instead: band waves insert breathers, stretch jams never chain back-to-back, and after 25 minutes continuous play the next chapter transition suggests (never forces) the Garage or map as a palate cleanse. Interstitial cooldown lengthens 1.5× after the 6th impression of a session — long sessions get *less* ad pressure, not more.

### Offline Support (exact behaviors)
| System | Offline Behavior | Sync Rule |
|---|---|---|
| Jams (next 20) | Fully playable; pre-cached with assets | Progress journal uploads on reconnect |
| City Income | Accrues to cap; collectible | Server validates against elapsed time |
| Projects / map | Fundable and viewable | Delta journal replay |
| Mystery Trunks | Open normally | Rewards granted client-side, reconciled server-side |
| Rush Hour / events / leagues | Unavailable; card shows "Back online to race" state | Attempt tokens never consumed offline |
| Store / IAP / rewarded ads | Unavailable; no dead buttons (surfaces hide) | — |
Cloud save: anonymous auth by default, optional platform sign-in; conflict resolution = server-authoritative wallet ledger + max(level progress) + union(cosmetics); the client never silently loses a purchase or a district (Section 15).

## 15. Technical Scope

### Engine & Rationale
Unity 6 LTS with URP. Rationale: portrait 3D-lite diorama with baked lighting is URP's sweet spot; DOTS-free deterministic grid sim keeps the core simple; the ad-mediation, attribution, and LiveOps SDK ecosystem is mature; the team can hire for it. Alternatives considered: Godot 4 (attractive licensing, weaker ad/LiveOps ecosystem for hybrid-casual), Cocos (strong APK size, weaker 3D tooling for our art target). Decision: Unity, revisit never — engine churn kills hybrid-casual timelines.

### Client Architecture
Three layers, strictly separated: (1) **Deterministic sim** — the lot as an integer grid; vehicles are axis-aligned segments with facing; moves are pure functions (state, drag) → state; the same sim runs in the solver, the bots, and the client, so validation is free. (2) **Presentation** — view layer subscribes to sim events; all juice (squash, honks, choreography) is presentation-only and skippable. (3) **Meta/services** — economy, save, LiveOps config, ads, IAP behind interfaces with editor fakes (the whole game runs in-editor offline).

### Data Structure Sketch (key models)
- `LevelDef {level_id, grid_w, grid_h, cells[] (asphalt/blocked/exit/oil/arrow_dir/roundabout/gate), vehicles[] {type, cells[], facing, tags[vip|ambulance|trunk]}, par_slides, band, pattern_tags[], modifier_load}`
- `PlayerState {profile, wallet {coins, medallions, keys, tickets, blueprints, miles}, progress {chapter, level_index, gold_plates[]}, city {district_states[], projects_funded[], landmarks[]}, garage {rides[], liveries[], horns[], equipped}, streaks {green_light, clean_run, snow_day_available}, journal_head}`
- `EconomyLedger` — append-only server ledger of grants/spends; client wallet is a cached projection.
- `EventConfig {event_id, template (rush|ladder|community|gauntlet), schedule, reward_table_id, modifiers[]}` — pure data, CMS-authored.

### Cloud Save & Conflict Resolution
Anonymous device account at first launch; optional Apple/Google sign-in at first cross-device moment (never during onboarding). Saves are an append-only delta journal folded server-side. Conflicts (two devices, offline play): wallet = server ledger replay (both journals applied; nothing earned is lost), progress = max(level_index) with per-chapter merge, cosmetics/collections = union, streaks = max. The player-facing rule we engineer to: *you can never lose a purchase, a district, or a plate to a sync*.

### Analytics, Remote Config & LiveOps Tooling
Analytics: client events → Firebase Analytics + BigQuery export (raw), Adjust for attribution/SKAN, a product-analytics layer (Amplitude) for funnels/cohorts. Remote config: Firebase RC for tunables with guardrail bands baked into a config linter (a value outside ±20% of design band requires a second approver). LiveOps tooling: **Signalbox**, our lightweight CMS — event scheduler (calendar UI over EventConfig), reward-table editor, level-sequence editor with hot swap, segment targeting (new/lapsed/payer bands), and staged rollout (1% → 10% → 100%) with auto-halt on guardrail breach (crash rate, D1 proxy, ads/DAU).

### Performance Targets
- Min spec: Android 8.0, 2 GB RAM, Snapdragon 450/Adreno 506 class; iOS 15, iPhone 8.
- Size: ≤ 90 MB initial Android download (AAB, on-demand district asset packs), ≤ 150 MB iOS.
- Load: ≤ 6 s cold boot to touchable lot on min spec; ≤ 2.5 s warm.
- Frame rate: 60 fps on 2019+ mid-tier, dynamic resolution + 30 fps floor on min spec; map idles at 30 fps to save battery.
- Battery/thermal: thermal listener sheds particles → shadows → fps in that order; target ≤ 8% battery per 30-minute session on mid-tier.
- Stability: crash-free sessions ≥ 99.5%, ANR < 0.3%.

### Team Size Estimate
Core build team 12: game director/designer, level designer, LiveOps designer, 3 client engineers, 1 backend engineer, 2 3D/2D artists, 1 tech artist, 1 UI/UX, 1 producer. Shared/fractional: QA (2), data analyst (1), UA manager (1), composer/sound (contract). Post-launch steady state: 14–16 including live content (Section 9's 2.5 FTE).

## 16. Analytics Plan

### Event Taxonomy (snake_case; core set)
| Event | Key Parameters |
|---|---|
| session_start | source (organic/push/deeplink), districts_complete, day_number |
| level_start | level_id, band, pattern_tags, attempt_number, mode (standard/metered/event) |
| vehicle_exit | level_id, vehicle_type, exit_index, ms_since_start |
| bump | level_id, vehicle_type, bump_index, cars_remaining |
| level_clear | level_id, duration_ms, slides, par_slides, bumps, clean_exit, boosters_used[] |
| level_quit | level_id, duration_ms, cars_remaining, bumps |
| hint_used | level_id, cars_remaining, trigger (manual/pulse) |
| trunk_open | source (level/impound), reward_type, rarity, doubled |
| income_collect | amount, hours_accrued, capped, doubler_active |
| project_funded | district_id, project_id, cost, wallet_after |
| district_complete | district_id, day_number, sessions_to_complete |
| event_attempt | event_id, template, result, score, tickets_spent |
| ad_impression | format (rv/int), placement, session_impression_index |
| rv_offer | placement, shown/accepted |
| iap_purchase | sku, price_usd, first_purchase, day_number |
| skin_equip | skin_id, set_id, source |
| push_open | campaign_id, game_state_ref |

### Funnels
- **Onboarding:** install → first_open (>99%) → L1 clear (≥97%) → tutorial complete L3 (≥93%) → L8 same session (≥70%) → D1 return (44–50%).
- **Level funnel:** per level_id — starts, clear rate, quit rate, median duration, bump P50/P90, hint rate; rendered as the difficulty dashboard with Section 6 alert thresholds.
- **Monetization funnel:** pinch_event (end-of-district deficit) → store_view → sku_view → purchase; plus rewarded funnel rv_offer shown → accepted by placement (targets: Trunk Double ≥ 50%, Save-Me ≥ 45%, Depot Doubler ≥ 30%).

### KPI Targets (hybrid-casual puzzle benchmarks)
| KPI | Target Band |
|---|---|
| Tutorial completion | ≥ 93% |
| D1 / D7 / D30 retention | 44–50% / 17–21% / 7–10% |
| Avg session length | 8–12 min |
| Sessions/day | 3–5 |
| Ads per DAU | 5–8 (2–4 interstitial, 2–4 rewarded) |
| Rewarded engagement | ≥ 30% of DAU views ≥1 RV |
| Level quit rate (standard) | < 1.5% median band, alert > 6% |
| Metered/event hard-fail | 8–25% by band (Section 6) |
| Rush Hour participation | ≥ 55% of DAU (unlocked) |
| Payer conversion (of MAU) | 2.5–4% |
| ARPDAU | $0.09–0.12 soft launch → $0.12–0.16 M6 |
| Crash-free sessions | ≥ 99.5% |

### Difficulty Drop-Off Monitoring
Weekly automated report: per-level cohort survival overlaid on band targets; any level breaching quit > 6%, hint > 15%, or P90 duration > 3× median is auto-ticketed, hotfixable via remote sequence swap within 48 h. Additionally, a "read failure" metric — levels where P50 bump count > 6 — flags jams whose knots are opaque rather than deep (the distinction Section 2 protects).

### Cohorts & LTV Methodology (brief)
Weekly install cohorts segmented by store, channel, and country tier. Retention curve fit (power-law through D1/D7/D30, validated against D60 actuals monthly). LTV = Σ over 360 days of ARPDAU_projected × retention_projected, split ads vs. IAP (ads from impression-level revenue where available, IAP from ledger). UA payback target: 100% blended ROAS by D180 (gates in Section 20). Meta-engagement split tracked from soft launch: D7 of project-funders vs. non-funders (Section 10's ≥1.5× target) steers where onboarding effort goes.


## 17. A/B Testing Ideas

Format: hypothesis → primary metric → guardrails (what must not degrade). All tests run ≥ 2 weeks on ≥ 20k installs/arm unless noted; one economy-touching test live at a time.

1. **Interstitial start level (12 vs. 16).** If we delay the first interstitial to L16, D7 rises 1–2 pts because early trust compounds among competence-motivated players. Primary: D7. Guardrails: ads/DAU ≥ 4.5, D30 ad LTV within 8% of control.
2. **Interstitial cooldown (90 s vs. 150 s).** Lengthening the cooldown lifts session length and D14 because post-win dopamine tails stay unbroken more often. Primary: D14, session length. Guardrail: total ad revenue/DAU within 10%.
3. **Endowed map depth (Old Town 60% vs. 40% pre-restored).** Deeper endowment lifts day-2 return because the first timelapse lands on day 1 for more players (Endowed Progress). Primary: D1→D3 bridge. Guardrails: district-2 start rate, session-1 length.
4. **Mystery Trunk frequency (1-in-6 vs. 1-in-9).** Higher frequency raises sessions/day via variable-reward anticipation. Primary: sessions/day. Guardrails: Coin inflation (sink coverage ≥ 105%), Trunk Double RV take rate.
5. **Countdown celebration escalation (on vs. flat).** Accelerating 5-4-3-2-1 celebration lifts levels/session because Goal Gradient momentum carries into "next jam." Primary: levels/session. Guardrail: avg session length (must not fall — spectacle can't pad time).
6. **Dispatcher pulse threshold (6 bumps vs. 10).** Earlier hint offer cuts stretch-jam quit rate because help arrives inside frustration, not after it. Primary: hard-band quit rate. Guardrails: hint dependency (<12% of clears), Clean Run participation.
7. **Metered Lots introduction (L45 vs. L38).** Earlier constraint mode lifts save-me RV revenue but risks D14 among players still consolidating the read. Primary: RV revenue/DAU. Guardrails: D14, L38–50 churn curve.
8. **Starter pack trigger (pinch event vs. fixed L20).** Surfacing the Commissioner's Kit at the first coin pinch converts 20–30% better because relevance beats schedule (the need is felt, not announced). Primary: starter conversion. Guardrails: D7 of non-buyers (no resentment effect), refund rate.
9. **City Pass price ($4.99 vs. $6.99).** The higher point may hold conversion within 15% while lifting pass revenue, because pass value is anchored to the exclusive Ride, not the Medallion math. Primary: pass revenue/MAU. Guardrails: overall payer conversion, pass-track completion rate (engagement must not sag). Same price shown to all users in a market — no personalized pricing.
10. **Your Ride selection timing (L10 vs. L5).** Earlier identity choice lifts D7 among Collectors because ownership starts before the first session ends. Primary: D7, skin-equip rate. Guardrails: tutorial completion ≥ 93%, time-to-L8.
11. **Rush Hour pass-rate display (before vs. after attempt).** Showing "11% cleared" *before* raises participation via social challenge; risk is pre-attempt anxiety. Primary: participation ≥ 55% DAU. Guardrails: Rush Hour quit-mid-attempt rate, next-day participation.
12. **Income cap (4 h vs. 6 h).** The shorter cap holds sessions/day at 3–5 because collect windows anchor the habit loop; 6 h may trade a session for goodwill. Primary: sessions/day. Guardrails: D7, "capped hours wasted" complaint proxy (settings visits + support tags).
13. **Push copy (state-based vs. generic)** — holdout vs. the Section 7 verbatim set. State-based lifts open rate 2× because it references a truth the player left behind (Zeigarnik). Primary: push open rate. Guardrails: opt-out rate < 8%/quarter, uninstall rate.

## 18. Expansion Ideas

**Next 3 months (post-global):**
1. **Borough 13–14 (Metropolitan Expansion):** two new districts/month with one new pattern each — the content treadmill formalized.
2. **Cold Case Leagues:** weekly par-slides competition on a curated archive jam; mastery surface at zero content cost.
3. **Depot Crews:** the Section 11 team layer, gated behind Motorcade participation proving community appetite.
4. **School Bus (5-cell) + Street Sweeper booster:** the bus is the biggest movable wall yet; the sweeper clears one oil slick permanently — vocabulary refresh for Advanced bands.
5. **Photo Mode:** stage your Rides in restored districts; feeds the share loop between showcases.

**Months 4–6:**
6. **Weather system:** rain puddles (mild slick), autumn leaves (hide one cell until adjacent movement) — seasonal remixes of existing reads, not new rules.
7. **Interchange boards:** two linked roundabouts — the Carousel pattern squared, for Expert bands and Gauntlet finals.
8. **City vs. City friendlies:** opt-in metro-aggregate pass-rate contests (Section 11's gate: Motorcade ≥ 35% WAU).
9. **Landmark vote:** the community picks each month's buildable landmark from three concepts — co-authorship of the skyline.
10. **Playable-ad pipeline:** auto-export real levels (bands Easy/Medium) as HTML5 playables — UA creative that is literally the product.

**Months 7–12:**
11. **Jam Editor (curated UGC):** players build lots in-client; the solver validates band + solvability; weekly featured community jams with creator credit. Curation-first, no open firehose.
12. **Alto Mar (second city):** a coastal sister city with its own district arc, radio stations, and ferry-gate mechanic — the sequel shipped as an update.
13. **Citizen vignettes:** 15-second silent story beats as districts restore (the baker's first customer, the tram driver's return) — narrative texture for the Restorer archetype.
14. **Depot Club (subscription, only if honest):** $7.99/mo for 8 h income cap + daily booster + club paint drops; ships only if modeling shows it beats No-Ads + Pass value transparently (Section 8's bar).
15. **World Tour circuit:** quarterly themed event series (Monsoon Market, Alpine Pass, Desert Drive-In) rotating modifiers as a touring "season" with a stamp passport.

## 19. Risks

| Risk | Why It Could Kill the Game | Early-Warning Metric | Prevention / Mitigation |
|---|---|---|---|
| Player frustration (opaque knots) | If deep reads feel like *hidden information*, competence flips to insult and churn spikes at the hard band | "Read failure" flag: P50 bumps > 6 on a level; hard-band quit > 4% | Solver-enforced visible dependency chains; Decoy cap (1/level); Dispatcher pulse; 48 h level hotfix path |
| Ad fatigue | Interstitial pressure taxes the exact trust the no-punishment covenant builds; D14 erodes silently | Session length down 10% among ad-exposed vs. No-Ads cohort; interstitial close-speed rising | Hard caps + lengthening in-session cooldown; post-win-only placement; No-Ads priced accessibly; ad-load A/Bs with D14 guardrails |
| Difficulty spikes at vocabulary stacks (L60+) | Multi-lot + roundabout + Metered stacking can breach flow and stall the mid-game | Level funnel cliff: any level with clear-rate < 80% of band norm | Modifier-load cap (max 2 until L75); banded validation bots; remote sequence swaps; breather insertion tooling |
| Content exhaustion | Engaged players outrun curated content; Overtime alone can feel unsigned | Levels/DAU vs. curation throughput; Expert DAU share > 20% | JamForge 4× overgeneration; Cold Cases + Gold Plates as retro content; borough cadence from month 1 |
| Economy imbalance (income inflation) | All-12-district income (276/h) can drown sinks, making rewards weightless and RVs pointless | Sink coverage < 95%; Depot Doubler take rate falling; Beautification uptake flat | Income cap; district-indexed project costs; infinite cosmetic sinks; remote-config levers with ±20% guardrail bands |
| UA saturation / CPI inflation in the parking niche | The sub-genre's creatives are commoditized; CPI can outrun a cosmetics-led LTV | Blended CPI > $1.20 for 3 consecutive weeks; creative CTR decay > 30% | Playable-ad pipeline from real levels; timelapse/meta creatives as differentiator; ROAS-gated scaling (Section 20) |
| Insight fatigue / sensory habituation | The honk→relief cycle can wear smooth; month-2 players stop *feeling* the win | Declining last-car replay shares; session length drift down at D45+ cohorts | Escalating vocabulary cadence; district-keyed win melodies (variety by place); Night Shift/weather remixes; celebration escalation reserved for streaks |
| Meta irrelevance for Untanglers | If 30%+ ignore the map, the income habit loop and Restorer monetization never engage them | Project-funder share of DAU < 55%; funder-vs-non-funder D7 gap < 1.5× | Fund All one-tap; timelapse as chapter reward (not chore); Untangler-native surfaces (Gold Plates, Cold Cases) carry their retention instead |
| Fast-follow clones | Mechanic is copyable in weeks; a bigger UA budget could take the niche | Store search share; competitor creative volume on ad intelligence tools | Moat = identity (Garage, horns, Motorcade, city fiction) + LiveOps velocity + level-quality bar; ship the emotional layer clones skip |
| Attribution/privacy shifts (SKAN/Privacy Sandbox) | Measurement fog inflates effective CPI and mis-prices channels | Modeled-vs-ledger revenue divergence > 15% | Conversion-value schema tuned to D1 proxies (L8 reach, funder flag); incrementality tests quarterly; organic share via Exit Replay loop |

## 20. Production Roadmap

| Phase | Duration | Team | Goals | Exit Criteria |
|---|---|---|---|---|
| Pre-production | 6 wks | 5 | Pillars locked; deterministic sim + solver v0; art target frame; 20 gray-box jams | Insight loop demonstrably fun in gray-box (7/10 testers report the "aha"); JamForge generates valid rated jams |
| Prototype | 8 wks | 6 | 60 levels; bump/exit juice v1; CPI probes with 3 creative angles | CPI probe ≤ $0.75 (US Android); playtest same-day return ≥ 55%; median L1–L20 solve times in band |
| Vertical Slice | 8 wks | 9 | 2 districts at full polish; City Rebuild v1; income loop; choreography + timelapse final | 2k-install smoke test: tutorial ≥ 90%, session ≥ 7 min; internal quality bar sign-off against Section 12 |
| Alpha | 10 wks | 12 | Feature complete: all mechanics through multi-lot, events framework, Garage, ads/IAP, Signalbox v1; 200 levels | All features on; crash-free ≥ 99%; bot-validated difficulty across bands; economy sim shows sink coverage 105–120% |
| Beta | 8 wks | 13 | 320 levels; localization (EN/DE/FR/ES/PT/JP/KR/ZH-T); store compliance; cloud-save torture tests | Content complete; min-spec performance targets met; save-conflict suite 100% pass; events run 2 full simulated weeks |
| Soft Launch | 14 wks | 15 | 2 wks technical (PH, ID) then KPI markets (NZ, SE, NL, CA); 3 iteration cycles max | KPI gates below |
| Global Launch | 4 wks ramp | 16 | Featuring push; UA scale per ROAS gates; LiveOps calendar live from day 1 | Store featuring secured or plan B creative reserve; live dashboard green 14 consecutive days |
| Post-Launch LiveOps | Ongoing | 14–16 | Section 9 cadence; borough/month; quarterly World Tour beat | Monthly: retention bands held; sink coverage in band; content buffer ≥ 6 wks |

### Soft-Launch KPI Gates (kill / iterate / scale)
| Metric | Kill (after 3 iteration cycles) | Iterate | Scale |
|---|---|---|---|
| D1 | < 36% | 36–43% | ≥ 44% |
| D7 | < 11% | 11–16% | ≥ 17% |
| Tutorial completion | < 85% | 85–92% | ≥ 93% |
| CPI (US Android blended) | > $1.60 sustained | $0.90–1.60 | ≤ $0.90 |
| D7 ROAS | < 6% | 6–11% | ≥ 12% |
| Projected D180 ROAS | < 70% | 70–105% | ≥ 110% |
| Ads/DAU (unlocked cohorts) | — | < 5 | 5–8 with D7 in band |
Scale requires every column-3 condition simultaneously for 2 consecutive weekly cohorts; kill is a committee decision only after three full iterate cycles have shipped and measured.

### Totals
Install-to-global: ~58 weeks (≈ 13.5 months). Team: 5 → 12 core build → 15–16 live. First-year post-launch budget assumes the Section 9 content pipeline (2.5 FTE content) plus UA scaling strictly behind the ROAS gates above. The bet, stated once more in closing: protect the insight, celebrate the order, pay the return trip — and the city keeps its Commissioners for years.

