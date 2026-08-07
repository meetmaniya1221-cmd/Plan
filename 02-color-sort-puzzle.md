# Chroma Calm — Game Design Document

*A liquid color-sorting puzzle built as an evening ritual: pour luminous inks between glass tubes until every vessel runs pure — no timers, no lives, no noise, just order returning one pour at a time.*

| Field | Value |
| --- | --- |
| Working Title | Chroma Calm |
| Genre | Casual zen sorting puzzle (liquid / tube-sort evolution) |
| Platform | iOS / Android |
| Orientation | Portrait, one-thumb |
| Business Model | Free-to-play — gentle booster IAP, light ads, "Pure Calm" No-Ads $4.99, Zen Pass $4.99 |
| Target Avg. Session | 10–15 minutes |
| Document Version | 1.0 |
| Date | August 2026 |

---

## 1. Game Overview

### Core Idea
Chroma Calm is the anti-anxiety puzzle. The player tends a quiet glass atelier where layered inks have been mixed into disorder; their only verb is the pour. Tap a tube, tap a destination, and the top contiguous band of color arcs across, settles, and finds its own level. When every tube runs a single pure color, the level resolves with a soft cork pop and a rising chime. The fantasy is not "win" — it is *restore*. Color, the most emotionally loaded raw material on a phone screen, goes from chaos to order under the player's thumb, and the feeling is closer to folding warm laundry or raking a sand garden than to beating a level.

Mechanically, Chroma Calm is a deliberate evolution of the proven tube-sort formula. A pour moves the top same-color band onto a matching color or into an empty tube; the goal is total purity. On top of that stable core we layer twists that deepen planning without adding pressure: hidden layers that reveal only when exposed, sealed corks that open after N pours, dual-neck tubes that accept from two mouths, gradient inks sorted by shade, rare prism wildcards that merge neighboring colors, and crystal tubes with a limited pour budget. Two parallel modes serve two moods: **Journey** (authored levels, palette-themed sets) and **Zen** (endless, adaptive, no fail state, permanently ad-free).

Why now: tube-sort is a top-grossing casual mechanic with hundreds of millions of installs, yet the category leaders monetize with interstitial pressure that directly contradicts the reason people open these games — to decompress. Meanwhile, meditation and sleep apps have proven that this exact demographic pays real money for calm. The white space is obvious and durable: a tube-sort with meditation-app production values, meditation-app manners, and a collection meta worth photographing. Chroma Calm's business model is built on trust compounding into retention, and retention into a No-Ads and season-pass economy the genre's ad-stuffed incumbents structurally cannot copy without destroying their own revenue.

### Target Audience
- **Demographics:** 25–50 years old, ~65% female, skewing 30–45; commuters, parents after bedtime routines, desk workers on breaks. English-first launch; the game is nearly wordless, so localization drag is minimal.
- **Motivation profile:** relaxation and anxiety relief first, competence second, self-expression third. Bedtime (21:00–23:30) and break-time (12:00–14:00) are the natural play windows. Extremely low tolerance for aggressive ads, fail punishment, or timers.
- **Player archetypes:** *The Unwinder* (≈55% — plays to down-regulate before sleep; wants rhythm, hates interruptions), *The Orderkeeper* (≈25% — plays for the click of a perfect sort; loves stats like par pours), *The Curator* (≈12% — plays for the Color Atelier; screenshots everything), *The Quiet Master* (≈8% — seeks depth; lives in Perfect Pour ladders).
- **Comparable audiences (not comparable products):** subscribers of meditation/sleep apps, adult-coloring-book app users, jigsaw and cross-stitch app players, and current tube-sort players who review-bomb competitors over ad load — a documented, reachable pool of switchers.

### Why People Will Love It
1. **The pour feels real.** Weight, viscosity, refraction, and a settle animation make each pour a tiny sensory reward — the core verb is pleasurable before any reward system touches it (intrinsic motivation).
2. **A pure tube is a completed gestalt.** Order restoration delivers the same closure as snapping the last puzzle piece — every 10–20 seconds (completion bias at micro-cadence).
3. **Nothing threatens you.** No lives, no timers, no streak that dies, no move counter in the corner breathing down your neck. Safety is the retention strategy (minimized loss aversion).
4. **Undo is generous, so thinking is safe.** Three free undos per level regenerate the willingness to experiment — flow is never interrupted by fear of a misclick.
5. **The last pour is choreographed.** Slow-motion settle, glass shimmer, cork pop, resolved melody — the session's peak lands at the end, so the memory of playing is better than average (Peak-End Rule).
6. **Every level feeds something permanent.** Completed palette sets become pigments; pigments fill bottles in a personal gallery worth sharing (collection psychology, endowed progress).
7. **It respects the evening.** Interstitials never fire in Zen, never late at night, never after a loss. The game behaves like a wellness product, and this audience notices and pays for it.
8. **Choice of mood, always.** Journey when you want direction; Zen when you want drift. Autonomy on every open (Self-Determination Theory).

### Core Gameplay Loop (30–90 seconds)
```
SCAN the board (3–8 s)
   → PLAN 2–3 pours ahead (5–12 s; hidden layers add gentle mystery)
      → POUR: tap source, tap target (0.6 s liquid arc, glug + ring)
         → RESULT: band settles; board state visibly cleaner or new info revealed
            → TUBE PURIFIED? ──yes──> "The Settling": shimmer, cork pop,
            │                          chime climbs one pentatonic note
            └──no──> reassess (undo is free x3, one tap)
LEVEL COMPLETE (all tubes pure) → "Final Bloom": last pour in slow motion,
melody resolves → +Drops, set progress ticks (e.g., 7/12), pigment preview
→ next level card, one tap → next SCAN (interstitial only per Section 8 rules)
```
Beat-by-beat: the loop opens with observation (calm), moves to a small act of planning (competence), pays with a tactile pour (sensory pleasure), and closes with either information (a hidden layer revealed) or completion (a purified tube). One level = 4–12 pours early, 15–35 pours late. The loop deliberately has no failure beat; its only negative state — "stuck," no legal pours — reads as *the ink settles; try again*, one tap, board resets, three-times-stuck triggers a free Shuffle offer. Sessions are strings of 4–10 loops ended by the player, not by an energy wall.

## 2. Psychology Analysis
Every entry below is mapped to a concrete screen, mechanic, or moment in Chroma Calm, and stated twice: what the player feels, and what metric it moves. The through-line: this game engages by *lowering* arousal, which inverts several genre defaults — most importantly loss aversion, which we deliberately minimize instead of exploit.

### Variable Rewards
Pour outcomes are deterministic — fairness is sacred in a calm game — so variability lives in *information and garnish*, not in success odds. Hidden layers (from level 24) make every exposing pour a small reveal: which color surfaces? Prism wildcards appear in roughly 1 of 14 levels (remote-config tunable, launch value 7%), never purchasable, always a small gift of flexibility. On level complete, the Drops payout has a 10% chance to arrive as a "Full Vial" (double, announced by a deeper chime — no slot-machine visuals, no near-miss theater). In the Atelier, opening a finished set's pigment case reveals one bonus "shade variant" pigment 20% of the time. Player-feel: gentle surprise without stakes. Business: variable garnish sustains dopamine tone across hundreds of levels and lifts D7 without ever making the player feel gambled with.

### Zeigarnik Effect
Open loops pull people back, and Chroma Calm's loops are visual, not textual. The Journey map shows each 12-level palette set as a row of vessel silhouettes filling with that set's ink — a set at 9/12 is three empty silhouettes that itch. The Atelier shows ghost outlines for unearned pigments and unfilled bottles. A mid-level exit auto-saves exact liquid state, so the half-sorted board itself is an open loop the resume screen shows honestly ("Your tubes are waiting — 2 pure, 3 to go"). Player-feel: unfinished beauty, not unfinished homework. Business: primary driver of same-day session 2 (target sessions/day 2–4) and of notification open rates, because every push references a real open loop.

### Goal Gradient Effect
Effort accelerates near a goal, and the game is built to make "near" visible at three scales. In-level: a tube at 3/4 purity brightens subtly and its glass hums at touch — the next pour toward it feels magnetic. Set-level: the 12-level set footer ticks faster in animation at 10/12 and 11/12, and level 12 is always the "Signature Level" finale with choreographed final pour. Season-level: the Zen Pass track compresses visual spacing between the last three tiers. Player-feel: momentum without pressure. Business: set completion rate target ≥78% once a set is started at 8+; churn concentrated at set boundaries drops because the next set begins with primed progress (below).

### Endowed Progress
Every new palette set opens with levels 1–2 designed as 40–60 second confidence levels, so the set bar reads 2/12 within two minutes — progress feels granted, not earned from zero. The Atelier opens at level 8 with a gifted starter bottle already filled with the tutorial's "First Ink" palette: the gallery is never empty at first visit. New Zen Pass seasons start every account at tier 1 of 40 with the first tier's reward pre-unlocked. Player-feel: "I've already begun." Business: meta adoption target ≥70% of D3 players place at least one bottle; endowed set progress measurably lifts next-set start rate (target ≥92%).

### Loss Aversion — deliberately minimized, and why that is the strategy
Most casual games weaponize loss aversion: lives, decaying streaks, expiring boosters. Chroma Calm's audience plays to *escape* exactly that feeling, so we invert the lever. No lives or energy — a stuck board costs one tap to retry. The Evening Ritual streak never resets to zero: one automatic Grace Day per week covers a miss, and longer lapses shrink the streak by 25% instead of killing it, with milestone tiers (7/21/60 days) permanently floored. Boosters never expire. Crystal tubes (level 140+) are the only "loss" mechanic — exceeding the pour budget merely restarts that level. The restraint *is* the retention strategy: anxious players churn from punishment games at the first bad night; safe games become nightly furniture. We trade a few percentage points of short-term ad impressions for trust, and trust shows up as this genre-segment's best D30 (target 7–10%) and an unusually high willingness to pay $4.99 to make ads vanish. The one place loss aversion legitimately appears: owned pigments and bottles are permanent property — players protect and grow a collection they cannot lose, which motivates return without ever threatening confiscation.

### Curiosity Gap
Hidden layers are literal curiosity: occluded bands render as frosted glass until exposed, and the pour that reveals them is the most-watched frame in the game. Sealed corks pose "what's in there?" for N pours. Upcoming palette sets appear on the map as gray-glass silhouettes with evocative names ("Deep Ocean — its inks arrive unseen in 3 levels"). The monthly Glassblower's Visit teases next month's silhouette under a cloth on the Atelier shelf. Player-feel: soft mystery, never withheld-stats frustration. Business: next-set start rate and event-tab open rate (target ≥40% weekly) ride on these gaps.

### Completion Bias
The game is a ladder of nested completables tuned so one is always within reach: a tube (10–20 s), a level (1–3 min), a 12-level set (2–4 days), a pigment case (per set), an Atelier shelf row of 6 bottles (per 1–2 weeks), a 96-slot Pigment Library (months). Short sessions can always close *something* — even a 3-minute lunch session completes 1–2 levels. Player-feel: every sitting ends "finished," which is the emotional signature of the whole product. Business: average session settles at 10–15 minutes because ending on a completed unit is always available; abandonment mid-level stays under 4%.

### Flow State
Flow requires clear goals, immediate feedback, and challenge matched to skill — with zero external interruption. In-level, nothing interrupts: no popups, no mid-level ads ever, undo responds in under 300 ms, and the next level is one tap away. Difficulty banding (Section 6) holds first-try completion between 78–99% by band, and Zen mode runs an adaptive script that nudges generated difficulty ±1 step every 3 levels based on solve pace and undo usage, so challenge tracks skill automatically at 22:30 when the player is half-asleep. Audio underlays a steady ambient bed that the pour sounds sit inside, giving rhythm to the tap cadence. Player-feel: 15 minutes pass unnoticed. Business: session length is the KPI expression of flow; every design review asks "does this addition interrupt a pour rhythm?" before shipping.

### Peak-End Rule
Sessions are remembered by their peak and their end, so both are engineered. Peak: "The Settling" — every purified tube's shimmer-pop-chime. End: the "Final Bloom" — when the board is one pour from complete, the game enters Last Light: ambient dims 15%, the final pour plays at 1.4× slow motion with caustic bloom, and the chime ladder resolves its pentatonic melody on the last note (one note per tube completed in the level — the final tube completes the tune). Closing the app after a win plays a 1.5-second vignette of the player's Atelier gathering light. Store-review prompts fire only in the afterglow of a Final Bloom, capped at once per 30 days. Player-feel: the session's last memory is resolution. Business: D1 (42–48% target) is a memory-encoding problem, and this is the encoding mechanism; review prompt placement targets a ≥4.7 store rating.

### Collection Psychology
The Pigment Library launches with 96 pigments across 16 palette series; the Bottle Catalog with 24 silhouettes. Completing a palette set awards its 6 pigments permanently; bottles are bought with Drops or rare Glass Keys. Empty slots render as ghost outlines — visible, never expiring, never shamed. Sets completed become *materials for creation*, not trophies in a case: pigments get poured into bottles the player designs, which converts collecting into expression (a stronger, more durable motive for this audience than completionism alone). Player-feel: "my shelf, my taste." Business: the Atelier is the D30 engine and the share engine; collectors are also the Zen Pass's natural buyers (exclusive seasonal palettes).

### Competence, Autonomy & Mastery (Self-Determination Theory)
**Competence without time pressure:** difficulty comes from planning depth (1-ply reads at level 1, 4-ply reads by level 150), never from speed. Post-win, a quiet "par pours" line (e.g., "Solved in 14 — par 12") makes skill visible without grading the player mid-play. The optional Perfect Pour ladder (no undos allowed) exists so mastery players can prove precision. **Autonomy:** from level 12, every app open offers Journey or Zen with equal visual weight; every third set completed offers a choice of which palette series to open next (2 options); the Atelier has no "correct" arrangements. **Relatedness (light-touch):** the Ink Garden global mural lets solitary players feel quietly accompanied. Player-feel: "this game trusts me." Business: autonomy is why sessions/day reaches 2–4 without a single appointment mechanic; competence display drives the 8% Quiet Master segment's exceptional D90.

### FOMO — softened into gentle seasonality
Classic FOMO is anxiety, and anxiety is off-brand. Chroma Calm uses *seasonality with honesty*: the weekly Sunset Series palette retires Sunday 23:59 local, but the UI says "returns in the Archive next season" — and it truly does, twice yearly during Archive Weeks. No real-money offer ever shows a countdown under 24 hours. Zen Pass exclusive palettes return in the Archive one year later at Drops prices (stated at purchase). Player-feel: "I'd like to catch this" instead of "I'll lose this." Business: weekly event participation target 25–35% of WAU with no post-event churn spike — measured, because a churn spike after events would mean we shipped anxiety.

### Habit Formation (cue → routine → reward)
The designed habit is the wind-down ritual. **Cue:** an opt-in Wind-Down Reminder at a player-chosen time (default suggestion 21:30, only offered after the player has organically played two evening sessions — the game notices, then asks). Environmental cue: phone-in-bed. **Routine:** ~10 minutes — 4–6 Journey levels or a Zen drift. Quiet Hours (21:00–23:00 local) adds +50% Drops and double Zen Pass Calm Points, making the evening the objectively best time to play without punishing any other time. **Reward:** Final Bloom, visible Atelier growth, and the physiological reward of down-regulation before sleep. The Evening Ritual streak (with Grace Days) makes the loop visible at 7/21/60-day milestones. Player-feel: "this is part of my night." Business: this loop *is* the KPI plan — the late-evening DAU peak, sessions/day 2–4, and D30 all hang from one well-formed habit; habit-formed users (10+ evening sessions in 14 days) are projected 3× LTV.

### Reward Prediction (anticipation vs. delivery)
Dopamine peaks at anticipation, not receipt — and the pour arc is a 0.6-second anticipation engine: the player knows the outcome the moment they tap, but the liquid still has to travel, settle, and level. Hidden layers add true prediction error (which color surfaces?). The chime ladder makes the *next* note predictable while its timing depends on the player's plan, so the player is effectively composing the resolution of a melody they can hear coming. Delivery is deliberately under-stated (soft pop, small numbers) so anticipation stays the star. Player-feel: each pour is a held breath, gently released. Business: this is why the core verb survives 1,000 repetitions — juiciness lives in expectation, which habituates far slower than explosion FX; guards the long tail that makes zen-casual LTV curves flat.

### Intrinsic vs Extrinsic Motivation — and crowding-out protection
Sorting is intrinsically pleasurable; the design's job is to *stay out of its way*. Rewards are framed as residue of play, not its purpose: Drops accrue in a quiet counter with no coin-rain FX; no "3× REWARD!" screens; boosters are never auto-suggested after wins. Missions are variety-framed ("finish a set," "complete a level with zero undos," "design a bottle") rather than labor-framed ("play 5 levels") — we pay for *ways* of playing, never for playing itself. Zen mode shows no currency UI at all by default (toggle in settings), preserving one entirely uninstrumented space; Zen still quietly earns Calm Points so choosing serenity never feels economically punished. Overjustification is a real risk for a game whose core loop is self-rewarding — a heavy-handed reward layer would convert love into wages. Player-feel: "I play because I want to; the game happens to be generous." Business: protected intrinsic motivation is the only credible explanation a zen title can offer for a D90+ tail, and ours is designed for one.

### The Ethical Line
Chroma Calm commits to engagement built on satisfaction, never compulsion, and writes the guardrails down: no lives or energy; no fail punishment beyond a one-tap retry; no interstitials in Zen mode, ever; no ads before level 20, after a stuck board, or after 21:00 local (Evening Hush); no countdown timers on real-money purchases; no fake discounts or artificial scarcity — limited items state their return path at the moment of offer; no loot boxes or paid randomness anywhere; a Rest Reminder after 40 continuous minutes past 23:00 ("The ink will keep. Sleep well?" — dismissible, on by default, off in settings); spend awareness — a calm monthly summary of purchases available in settings, and a gentle confirmation on a second $19.99 purchase within 24 hours. These are product features, not legal disclaimers: for this audience, restraint converts directly into retention, ratings, and word of mouth. We measure success partly by what does *not* happen — no post-event churn spikes, no ad-complaint reviews, no 2 a.m. usage growth.

## 3. Complete Gameplay Loop
The full lifecycle, stage by stage. Each stage names its retention job and its emotional beat.

### Stage 0 — Install (store page → first open)
Store page promise: one looping 15-second video — a single pour, a Settling, a Final Bloom — over the line "The calm sort." No feature bullets shouting. Cold open to interactive board in ≤6 seconds (no splash chain, no forced login). **Time-to-first-pour: ≤25 seconds from tap-to-open. Time-to-fun (first Settling): ≤45 seconds.** Retention job: prove the sensory promise before anything else loads. Emotional beat: "oh — that felt nice."

### Stage 1 — Tutorial (levels 1–3, wordless)
Three levels, no text walls: a pulsing arc shows the first pour; level 2 introduces the empty tube; level 3 requires one 2-step plan. Skip affordance appears after the first pour (for reinstallers). Completion target ≥95% (Section 16). First Final Bloom lands at level 1's end — the melody-resolve moment arrives inside minute one. Retention job: zero comprehension debt; the mechanic teaches itself. Emotional beat: competence without instruction.

### Stage 2 — First Win Arc (levels 1–8, day 1)
Levels 1–8 run 45–90 seconds each, first-try completion 97–99%. Level 8 opens the Color Atelier with a gifted, pre-filled starter bottle and a 20-second guided "pour your first pigment" moment. First session ends (median) at 8–12 minutes with a set at 6–8/12 — an intentionally open loop. Retention job: attach the core loop to a permanent, growing possession before the first session ends. Emotional beat: "I made something."

### Stage 3 — Second Session (same day)
Pulls, in order of strength: the 8/12 set (Zeigarnik), the ghost outline of the set's pigment case (curiosity), and — for evening installs — the first Quiet Hours banner ("Evenings are gentler here: +50% Drops until 23:00"). No push notification on day 1 before opt-in; the pull is entirely in-product. Zen mode unlocks at level 12, typically mid-session-two, adding the autonomy hook. Retention job: convert one session into a day-1 pattern of two (sessions/day target 2–4 begins here). Emotional beat: choosing to return, not being summoned.

### Stage 4 — Daily Habit (days 3–14, stabilized routine)
The stabilized day, minute-by-minute (median engaged player):
- **12:40** — lunch break: 6–8 minutes, 3–4 Journey levels, claims Morning Palette daily reward (Section 7), clears 1–2 daily missions.
- **18:00–21:00** — optional micro-session (2–3 min): one level while waiting; auto-save makes even 60 seconds worthwhile.
- **21:45** — the ritual: 10–18 minutes. Wind-Down Reminder (if opted in) or self-cue. Quiet Hours bonus active. 4–6 Journey levels or Zen drift; one Atelier visit per completed set; session ends on a Final Bloom.
Retention job: cement cue→routine→reward; D7 (16–20%) is decided here. Emotional beat: reliability — the game as evening furniture.

### Stage 5 — Long-Term Progression (weeks 2–8)
The mechanic ladder keeps planning fresh (hidden layers L24, corks L41, dual-neck L65, gradients L90 — Section 4), each introduced by a 3-level teaching pocket, then mixed. Palette series rotate aesthetics every 12 levels; every third set offers a choice of next series. The first Zen Pass season lands here; Sunset Series becomes a weekly rhythm; the Atelier crosses one full shelf (6 bottles) around week 3. Retention job: convert habit into identity ("I'm someone who does this") and open the first spend moments (Pure Calm, starter bundle). Emotional beat: deepening without steepening.

### Stage 6 — Late Game (months 2+)
Journey continues (600 levels at launch, +48/week), but the center of gravity shifts to self-directed goals: Perfect Pour ranks (Steady Hand I–X), gradient mastery sets, Pigment Library completion (96 slots), Archive Week hunting for missed palettes, and Atelier curation across 5+ shelves. Monthly Glassblower's Visit and Aurora Nights provide fresh peaks. Retention job: replace the content treadmill with expression and mastery loops that don't exhaust. Emotional beat: ownership.

### Stage 7 — Endless Play (systems that never exhaust)
Zen mode is procedurally infinite with adaptive difficulty; Sunset Series delivers a new limited palette weekly forever; the Ink Garden mural reseeds seasonally; Master Batches (procedurally assembled hard sets from proven seeds, level 500+) extend Journey indefinitely at marginal cost; the Atelier's design space (24+ shapes × 96+ pigments × lighting) is combinatorial. Retention job: a permanent home for the 7–10% who reach D30. Emotional beat: practice, in the craft sense.

## 4. Progression System

### Phase Definitions
| Phase | Levels | Player state | What unlocks |
| --- | --- | --- | --- |
| Beginner | 1–24 | Learning the pour; 1–2-ply plans; sessions 8–12 min | Atelier (L8), Zen mode (L12), daily missions (L10), Morning Palette login (day 2) |
| Intermediate | 25–89 | Reading boards; enjoys first twists; habit forming | Hidden layers (L24), Sunset Series (L30), sealed corks (L41), Glassblower's Visit (L50), Perfect Pour (L60), dual-neck (L65) |
| Advanced | 90–179 | 3-ply planning; mastery motives surface | Gradient inks (L90), prism wildcards (L110), crystal tubes (L140), Archive access (L120) |
| Expert | 180+ | Self-directed; curates, ranks, completes | Master Batches (L500+), Steady Hand ranks VI–X, rare Glass Key silhouettes |

### Unlock Schedule
| Feature | Gate | Why gated there |
| --- | --- | --- |
| Color Atelier | Level 8 | After competence is proven, before session 1 ends — endowed progress needs a home day one |
| Zen mode | Level 12 | Early enough to honor autonomy; late enough that Journey's structure is understood first |
| Daily missions | Level 10 | Habit scaffolding only after the core loop is self-evidently fun |
| Interstitial ads | Level 20 | Trust before monetization; by L20 the player has felt the game's manners (Section 8) |
| Hidden layers | Level 24 | First twist after ~2 days; planning depth rises exactly when base mastery plateaus |
| Sunset Series (weekly event) | Level 30 | Event pressure, however gentle, waits until the ritual exists |
| Sealed corks | Level 41 | Second twist; spaces the "new rule" beats ~15–20 levels apart |
| Perfect Pour ladder | Level 60 | No-undo play is an expert taste; offering it early would read as pressure |
| Dual-neck tubes | Level 65 | Spatial routing added once color logic is automatic |
| Gradient inks | Level 90 | Shade-sorting needs trained color perception; also refreshes visual variety at week 4–6 |
| Prism wildcards | Level 110 | A gift mechanic lands best when boards are hard enough to appreciate it |
| Crystal tubes | Level 140 | The only constraint mechanic, gated deep, always paired with generous banding |

### Difficulty Scaling Rules
Board size scales 4 colors/2 empties (L1) → 12 colors/2 empties (L200+); hidden-band density caps at 40% of cells; solver-verified minimum-pour count grows from 6 to 40. Hard rule: first-try completion never below 72% on any non-event level (auto-flag at 68%, Section 16). New mechanics always debut in a 3-level teaching pocket at 95%+ completion, then rest for 2 sets, then mix. Every 12-level set follows the tension wave in Section 6 — difficulty is a rhythm, not a ramp.

### Reward Pacing (cadence of big moments)
Micro (10–20 s): Settling chime. Small (1–3 min): Final Bloom + Drops. Medium (2–4 days): set completion → pigment case opening (the meta's variable-reward moment). Large (weekly): Sunset Series palette + Weekly Vial. Season (6 weeks): Zen Pass finale palette + Atelier shelf milestone. The rule: no dead zone longer than 3 days without a medium-or-larger moment on an engaged player's calendar.

### The Skill Curve — what is actually being trained
The trained skill is *pour economy*: reading a board's dependency structure and sequencing pours to expose information and free empties in the fewest moves. Sub-skills arrive in order — color matching (L1), empty-tube management (L3+), multi-step lookahead (L25+), information sequencing under hidden layers (L24+), routing (dual-neck, L65+), shade ordering (L90+), budget planning (crystal, L140+). Mastery is made visible without pressure: post-win par-pour readout, per-set "clean clears" count, Steady Hand rank badges on the profile card, and Perfect Pour percentile bands ("top 12% this season") — all shown after play, never during it.

## 5. Economy Design
Design stance: a two-currency economy with zero energy gate, sized so an engaged free player always affords the next meaningful Atelier purchase within 2–4 days, while convenience (boosters) carries the IAP load. All values remote-config tunable; launch values below. Internally consistent with Sections 7–9.

### Currency Overview
| Currency | Form | Primary earn | Primary sink | Free daily earn (engaged) | Daily sink pressure |
| --- | --- | --- | --- | --- | --- |
| Pigment Drops (soft) | ink droplets | Level clears, missions, login, events | Atelier bottles/shelves, Shuffle & Extra Tube boosters | 550–750 | 700–900 |
| Prisms (hard) | crystal shards | Weekly missions, Sunset tiers, achievements, IAP | Premium silhouettes, X-Ray, booster restock, Zen Pass tier skips (cap 5) | 4–6 | 8–12 (aspirational) |
| Glass Keys | forged keys | Sunset rung 7, Perfect Pour tiers, Glassblower finale | Rare silhouettes (2–3 Keys) | ~1/week | ~1.2/week wanted |
| Calm Points (season) | soft glow | Any level (Journey ×1, Zen ×0.6), missions, Quiet Hours ×2 | Zen Pass tiers (40/season) | 90–140 | Track needs ~110/day for tier 40 |
| Petals (event) | mural petals | 1 per level during Ink Garden windows | Auto-donated to the global mural | 8–14 | Community sink (not held) |

### Soft Currency — Pigment Drops
**Earn:** base clear 30 Drops scaling +2 per 10 levels to a 60 cap; clean clear (zero undos) +15; first-try +10; Full Vial proc (10%) doubles; Quiet Hours +50%; daily missions 120 total; Morning Palette login (table below); events per Section 7. Engaged median: ~650/day. **Sinks:** bottle silhouettes 600–2,500; shelf expansions 1,200 (each of 4); display lighting moods 400; Shuffle booster 200; Extra Tube booster 150. **Pinch points (designed, gentle):** first at ~L35 (bottle #4 at 900 vs. ~600 balance — one evening's honest play closes the gap), second at each shelf expansion. Pinches motivate the rewarded Double-Drops placement (cap 4/day) — never block core play.

### Hard Currency — Prisms
**Earn (free):** weekly missions 10; Sunset Series tiers 5–15/week; achievements ~5/week amortized; Zen Pass free track 40/season. Free total ≈ 25–35/week — enough for one X-Ray plus saving toward a 120-Prism premium flacon in ~4 weeks. **Sinks:** X-Ray 12, Extra Tube 9, Undo+3 pack 6, Shuffle 8, premium silhouettes 120–180, Glassblower guest silhouette 220 (or 2 Glass Keys), Zen Pass tier skip 15 (cap 5/season). **IAP ladder in Section 8.** Balancing rule: no gameplay item is Prism-exclusive; every booster also drops from events/missions (5–7 free boosters/week to an engaged free player).

### Energy — deliberately absent
No energy system, as strategy, not omission. (1) The audience's job-to-be-done is unwinding; a wall that says "stop relaxing" is self-defeating and churn-positive — genre data shows session-capped zen players simply leave rather than pay to continue. (2) Our revenue centers on Pure Calm ($4.99) and Zen Pass — both are *trust purchases* that an energy gate would poison. (3) Long soak sessions (10–15 min, evening peak) are exactly what ads/DAU 3–5 and season-pass progression need; energy would amputate our best sessions. (4) Content cost tolerates it: procedural Zen and generator-assisted Journey make marginal content cheap, so unlimited play doesn't burn authored content dangerously fast. The absence is marketed on the store page: "No lives. No energy. No timers."

### Boosters
| Booster | Effect | Drops price | Prisms price | Free sources | Inventory cap |
| --- | --- | --- | --- | --- | --- |
| Extra Tube | +1 temporary empty tube this level | 150 | 9 | Missions, login D3, rewarded ad (2/day) | 9 |
| Undo +3 | Adds 3 undos beyond the free 3 | — | 6 | Login D6, Sunset tiers | 9 |
| Shuffle | Re-deals unsorted layers (solvable guarantee) | 200 | 8 | Pity drop after 3 stuck retries | 9 |
| X-Ray | Reveals all hidden layers this level | — | 12 | Weekly mission, rewarded sample (1/day) | 9 |
Caps prevent hoard-then-cruise behavior; the pity Shuffle converts the frustration tail into goodwill.

### Tickets — deliberately absent
No entry tickets or event gates anywhere. Sunset Series, Ink Garden, and Perfect Pour are open to every eligible player without admission cost. Rationale: gates create pre-play anxiety ("am I wasting my ticket?") that contradicts the calm contract, and this audience's event participation is driven by mood, not scheduled farming. Event monetization rides on optional retries and cosmetic upsell instead (Section 8).

### Keys — Glass Keys
Scarce prestige currency for the Curator/Master segments. Earned: final rung (7) of a weekly Sunset ladder = 1; Perfect Pour rank-ups = 1 each; Glassblower's Visit finale = 1. Sunk: rare silhouettes (2–3 Keys) that visibly differ on the shelf (cut-crystal facets, double-walled glass). Free engaged players earn ~1/week; the wish-list sink runs slightly ahead (~1.2/week), keeping Keys precious but never purchasable — Glass Keys are deliberately **not sold** for money, making top-shelf prestige a pure play signal (protects intrinsic motivation and gives whales something money can't shortcut, which this audience respects).

### Special Currency — Petals (Ink Garden)
During Ink Garden windows, every completed level anywhere (Zen included) mints 1 Petal, auto-donated to the global mural. Petals are contribution, not wallet: no balance to manage, no pressure to spend. Personal milestone gifts at 25/100/300 Petals per season (Drops, a booster, one mural-exclusive pigment). Sink is communal by design — the point is belonging, not accounting.

### Season Currency — Calm Points (Zen Pass)
Earned from any completed level (Journey 3 CP, Zen 2 CP), daily missions (15 CP each), weekly missions (40 CP), Quiet Hours ×2 multiplier. Tier cadence: 40 tiers over 6 weeks needs ~110 CP/day — reachable at 25–35 min/day, comfortably inside the target session pattern; a lapsed week is recoverable via a +50% CP returning-player weekend (automatic). CP resets each season; unspent CP over tier 40 converts to Drops at 1:2 (anti-hoarding, no waste-guilt).

### Daily & Weekly Reward Tables
**Morning Palette (daily login, resets weekly):**
| Day | Reward |
| --- | --- |
| 1 | 60 Drops |
| 2 | 90 Drops |
| 3 | 1 Extra Tube |
| 4 | 120 Drops + 15 Calm Points |
| 5 | 8 Prisms |
| 6 | 1 Undo +3 pack |
| 7 | Weekly Vial: 200 Drops + choice of any 1 booster |
**Weekly rhythm (engaged free player, typical):** missions 10 Prisms + 250 Drops; Sunset Series tiers 1–7: 300 Drops, 10 Prisms, 1 X-Ray, 1 Glass Key at rung 7; Quiet Hours uplift ≈ +350 Drops/week; Ink Garden milestones (when live) ≈ 150 Drops + 1 booster. Weekly free totals: ≈ 4,600 Drops, 25–35 Prisms, 5–7 boosters — sized against a weekly wish-list of one bottle (900–1,500 Drops), booster replacement, and slow premium-flacon saving.

### Balancing Rules & Levers
- **Payer vs. non-payer progression:** Journey progress parity is 1:1 by design (no power sold). Convenience delta ≤15% time-to-clear on hard bands (boosters), verified monthly from telemetry.
- **Booster economy for free users:** ≥5 free boosters/week; booster use rate target 0.6–1.0 per 10 levels in Advanced bands. If free use exceeds 1.4/10, banding is too hard — fix difficulty, don't sell the gap (explicit anti-dark-pattern rule).
- **Anti-inflation:** Drops sinks escalate with wealth (silhouette tiers 600→2,500; shelf 2+ costs step up 20%); seasonal Atelier catalog additions absorb late-game surplus; Full Vial proc excluded from missions to keep mission value stable.
- **Anti-hoarding:** booster caps at 9; CP overflow converts (never voids); Drops have no cap but the catalog's top shelf (2,500-class bottles + lighting moods) keeps aspiration ahead of the median wallet by design (wallet ratio target: median balance ≈ 60–80% of next-wish price).
- **Pinch-point audit:** monthly review of the three designed pinches (L35 bottle, shelf expansions, X-Ray demand in hidden-layer chapters); any pinch showing >8% day-over-day churn correlation is softened via remote config within 48 hours.

## 6. Level Design Philosophy

### Difficulty as a Tide, Not a Ramp
Chroma Calm's curve is a series of 12-level waves (one wave = one palette set), each shaped for tension and release rather than monotonic climb. Within a set: levels 1–2 are confidence openers (first-try completion 97–99%), 3–6 build one idea (90–95%), 7 is a breather with a visual treat (96%+), 8–9 apply pressure (82–88%), 10–11 peak the wave (75–82%), and 12 is the Signature Level — a showcase built around a choreographed final-pour sequence, tuned back up to ~88% so sets end on triumph, not attrition. Across sets, the whole tide rises slowly: the same wave shape, one band higher every 3–4 sets.

### Banding & Target Fail Rates
| Band | Levels (typical) | First-try completion | Stuck-retry rate | Notes |
| --- | --- | --- | --- | --- |
| Easy | Set positions 1–2, 7 | 96–99% | <2% | Confidence + breathers; Quiet Hours favorites |
| Medium | Positions 3–6, 12 | 85–95% | 3–8% | Teaching and mixing; Signature finale lives here |
| Hard | Positions 8–11 | 75–85% | 10–18% | The wave's peak; pity Shuffle after 3 stuck states |
| Skill-check | Position 9, every 3rd set | 72–78% | 15–22% | Gatekeeper pattern proving the current mechanic is learned |
Hard floor: no non-event level below 72% first-try completion (auto-flagged at 68%, Section 16). "Fail" in Chroma Calm means a stuck board or crystal-budget miss — retries are free and instant, so these rates measure friction, not punishment.

### Pattern Vocabulary — introduction → mastery → mixing
Named patterns, their debut levels, and their cadence (debut in a 3-level teaching pocket at 95%+ completion → 2 sets of spaced practice → enters the mixing pool):
- **Stack Inversion** (L5): a full tube must be relocated in reverse order via empties — teaches empty-tube economy.
- **Buried Pair** (L15): the two halves of one color sit at the bottoms of different tubes — teaches excavation sequencing.
- **Color Twins** (L21): two tubes converge on the same color; only one can finish first — teaches commitment order.
- **Cascade** (L24, with hidden layers): one reveal chains into 2–3 forced reads — teaches information sequencing.
- **Cork Clock** (L41): a sealed cork opens after N pours; plans must spend pours productively while waiting — teaches tempo.
- **Split Neck Routing** (L65): dual-neck tubes create two entry paths — teaches spatial routing.
- **Shade Ladder** (L90): gradient inks must land light→dark — teaches ordinal placement.
- **Prism Splice** (L110): a wildcard merges two adjacent colors — teaches opportunistic re-planning.
- **Glass Budget** (L140): crystal tubes cap total pours in/out — teaches move frugality (the Perfect Pour feeder skill).
Mixing begins in earnest at L48 (two patterns per board) and reaches three-pattern boards by L150 — never more than three, ever; boards must stay readable at 22:30.

### Breathers, Skill-Checks, Showcases
Breathers (position 7) always carry a visual gift — a new ambient background variant or a preview pour of the set's finale palette. Skill-checks (position 9, every third set) are honest single-idea exams. Showcases (position 12) are hand-authored: symmetric boards, palette-story payoffs (the Deep Ocean finale resolves from murk to clear water), and a final pour designed to complete 2–3 tubes in one motion for a chained chime run — the clip players screen-record.

### Content Production at Scale
Pipeline: (1) parametric generator proposes boards from a seed recipe (colors, tube count, twist mix, hidden density); (2) solver bot (A* over pour graphs) verifies solvability, computes min-pour path, branching factor, trap density (states from which no solution remains), and hidden-information entropy; (3) a difficulty score (0–100 regression model, retrained monthly on live cohort data) assigns banding; (4) human curation — level designers hand-tune all Signature Levels and ~15% of hard-band boards, and art assigns palette narratives per set. Throughput: 48 shipped levels/week from 2 level designers + shared tools engineer, with a 10-week runway buffer at all times. Validation: every batch is bot-solved 1,000× with humanlike heuristics to predict stuck rates; weekly telemetry recalibrates the difficulty model; any live level breaching band tolerances is hot-patched via remote config (color count -1 or +1 empty) within 48 hours.

## 7. Retention System
Retention architecture in one line: a gentle daily rhythm (login + missions), a weekly heartbeat (Sunset Series), a 6-week season (Zen Pass), an always-warm communal layer (Ink Garden), and a forgiveness-first streak — all feeding the permanent Atelier.

### Daily Login — "Morning Palette"
The 7-day table from Section 5 (60/90 Drops → boosters → 8 Prisms → Weekly Vial with a booster of choice). Presented as a paint tray filling with the week's colors — claiming is one tap on the home screen, never a modal ambush. Missing a day pauses the tray; it never resets (the week completes on 7 claims, not 7 calendar days). Business: cheap daily cue that pairs with the mission system; player-feel: a small courtesy, not a leash.

### Weekly Arc
Monday: missions refresh + Sunset Series opens (new limited palette ladder). Wednesday: mid-week mission bonus (+40 CP) nudges the habit's weakest day. Friday–Sunday: Sunset final rungs + weekend Ink Garden surge windows. Sunday 23:59: Sunset palette retires (with stated Archive return). The week has a shape without any day being mandatory.

### Streaks — "Evening Ritual" (forgiveness-first)
Counts any day with one completed level. One Grace Day auto-applies per rolling 7 days; beyond that the streak shrinks 25% (never to zero) and milestone tiers already earned (7/21/60 days) are permanent floors. Milestone rewards: 7 days = exclusive "Dusk" ambient background; 21 days = "Ritualist" pigment (a soft twilight gradient); 60 days = the Hourglass Flacon silhouette. Rewards are atmosphere and Atelier material, not power — the streak celebrates the habit, it never taxes a lapse. Business: streak mechanics normally trade on loss aversion; ours trades on identity ("I'm 21 days into my ritual"), which this audience keeps longer and resents never.

### Missions
**Daily (3, refresh 06:00 local):** variety-framed — e.g., "Purify 8 tubes," "Complete a level with zero undos," "Spend 5 minutes in Zen." 40 Drops + 15 CP each; all three = +1 booster. **Weekly (5):** "Complete a palette set," "Finish 3 Sunset rungs," "Design or restyle a bottle," "Earn 2 clean clears in Hard band," "Contribute 20 Petals (when Ink Garden is live)." 10 Prisms + 40 CP total. Missions never say "play N levels" (labor framing) — every mission names a *way* of playing (protects intrinsic motivation, Section 2).

### Achievements
Quiet, profile-card badges: Hundred Pure Tubes → Ten Thousand (tiered); First Gradient; Steady Hand I–X (Perfect Pour ranks); Curator I–V (bottles displayed); Archivist (10 Archive palettes); Night Gardener (300 Petals in one season). Amortized payout ~5 Prisms/week for engaged players. No achievement requires spending.

### Collections & Albums
Three permanent albums drive long-arc return: the **Pigment Library** (96 launch slots across 16 palette series; ghost outlines, zero expiry), the **Bottle Catalog** (24 launch silhouettes; rare Key-gated pieces visibly distinct), and the **Archive** (retired Sunset and Zen Pass palettes, browsable like a museum drawer with their return windows honestly listed). Album completion states feed share cards (Section 11).

### Events Cadence
| Event | Cadence | Window | Core loop | Rewards |
| --- | --- | --- | --- | --- |
| Sunset Series | Weekly (from L30) | Mon–Sun | 7-rung ladder of levels in a limited palette | 300 Drops, 10 Prisms, X-Ray, rung 7 = Glass Key + the palette's pigments |
| Ink Garden | 2-week windows, ~monthly | Global | Every completed level adds a Petal to a community mural | Personal milestones at 25/100/300 Petals; global milestones gift all contributors; finished mural becomes a free ambient background |
| Perfect Pour | 6-week seasons (from L60) | Opt-in ladder | Curated boards, no undos, par-pour scoring | Steady Hand ranks, Glass Keys, percentile band ("top 12%") — no head-to-head pressure |
| Aurora Nights | Monthly, week 2 (from L90) | Thu–Sun | Gradient-ink specials under aurora skies | Aurora pigment trio, 15 Prisms, ambient "Northern Hush" |
| The Glassblower's Visit | Monthly, last weekend (from L50) | Fri–Sun | 9 guest levels themed on a visiting artisan's craft | Guest silhouette (220 Prisms or 2 Keys after event; free finale discount 50% during), 1 Glass Key |
| Quiet Hours | Daily | 21:00–23:00 local | +50% Drops, ×2 Calm Points | The habit anchor — not an "event," a standing courtesy |

### Season Pass — "Zen Pass" ($4.99, 6-week seasons)
40 tiers, free + paid tracks. Calm Points from any mode (Zen counts — serenity is never economically punished). Free track: ~1,800 Drops, 40 Prisms, 6 boosters, 1 pigment. Paid track: 3 exclusive seasonal palettes (18 pigments), 1 season flacon, 5 X-Rays, 400 bonus Drops at tier 40, and the season's ambient soundscape. Catch-up: automatic +50% CP weekend for players ≥7 days lapsed; tier skips purchasable at 15 Prisms, hard cap 5/season (a courtesy, not a treadmill). Exclusives return to the Archive after 12 months at Drops prices — stated on the purchase screen. Buying the pass retroactively grants all tiers already reached (never resets progress).

### Limited-Time Rewards Policy
Everything limited states its return path at the moment of offer (Archive Weeks twice yearly; pass exclusives after 12 months). Nothing limited is power. This is the FOMO-softening contract from Section 2, enforced as UI copy standard.

### Comeback Flows
- **Lapsed 3 days:** silent grace — Grace Day applied, no guilt copy. Next open: "The tubes kept your place." +1 booster.
- **Lapsed 7 days:** "Your atelier gathered light" — 3 boosters, 150 Drops, a recap card of set progress, and the current Sunset palette previewed. Streak shrink (25%) applied with milestone floors shown intact.
- **Lapsed 30 days:** Fresh Palette re-onboarding — difficulty softened one band for 10 levels, a free premium-adjacent bottle (one-time), Zen Pass CP catch-up weekend auto-armed, and a one-screen "what's new" gallery. No "we missed you" guilt; the tone is a home that stayed warm.

### Push Notifications — policy and copy
Policy: off until the player has organically played 2 evening sessions, then a single opt-in ask tied to the Wind-Down Reminder. Hard cap 1/day (2 on Sunset finale Sundays if opted into events), default quiet hours 23:30–09:00 (the user-set Wind-Down time may sit inside 21:00–23:00), every send deep-links to the referenced state, and any 14-day stretch with zero opens auto-mutes the channel with an in-game note. Verbatim copy set:
1. "Your Morning Fog set is one tube from complete. A quiet minute is waiting." *(set at 11/12 — Zeigarnik, sent midday)*
2. "The lights are low. Ten minutes of sorting before sleep?" *(user-scheduled Wind-Down Reminder only)*
3. "This week's Sunset palette folds away Sunday night. One calm climb left." *(Sunset rung ≥4 reached, sent Saturday morning)*
4. "The Ink Garden grew 40,000 petals today. Yours could be among tomorrow's." *(active Ink Garden contributor, sent early evening)*
5. "Your atelier is just as you left it. The Peony Flacon still holds your Sunset ink." *(7-day lapse, references the player's actual last-designed bottle)*
6. "A new artisan visits this weekend — her glass is unlike anything on your shelf." *(Glassblower's Visit eve, L50+ players)*
Every line references a true, specific game state; none uses urgency words ("hurry," "last chance," "don't lose").

### Re-engagement Beyond Push
Weekly digest email (opt-in, one image: your atelier this week + the coming Sunset palette); platform widgets — an iOS/Android home-screen widget showing a slowly filling bottle as daily missions complete (ambient presence without notification cost); seasonal App Store featuring pushes timed to Aurora Nights art drops.

## 8. Monetization Plan
Stance: monetize the calm, never the anxiety. Revenue concentrates in trust purchases (Pure Calm, Zen Pass), convenience boosters, and a deliberately light ad layer with hard manners. Every item below lists the psychology of the purchase and the guardrail that keeps it fair. Projected mix at launch: **ads 45% / IAP 55%**, drifting to **40/60 by month 6** as Pure Calm and Zen Pass attach rates mature. ARPDAU band $0.07–$0.11; payer conversion target 3.5–5% (high for genre — carried by the $4.99 trust products); ads/DAU 3–5 by design, the lowest tolerable load in the category.

### Rewarded Ads (always opt-in, capped)
| Placement | Offer | Cap | Psychology | Guardrail |
| --- | --- | --- | --- | --- |
| Double Drops | 2× level payout after a win | 4/day | Ride the Final Bloom high; reward feels earned twice | Never auto-plays; declining leaves no residue; excluded during Quiet Hours (bonus already active) |
| Extra Tube lifeline | +1 empty tube mid-level | 2/day | Rescue at the exact moment of need — relief, not pressure | Offered only on 2nd stuck retry, never on first friction; free pity Shuffle still arrives at 3rd |
| X-Ray sample | 1 free X-Ray for this level | 1/day | Try-before-buy for the most premium booster | Only in hidden-layer chapters; never shown to Pure Calm owners unless they opt into rewarded in settings |
| Sunset retry | Redo a ladder rung immediately | 1/event-day | Protects weekend event momentum | Rung retries are otherwise free next day — the ad buys immediacy, not access |
| Patron's Vial | Daily shop freebie (booster) behind one ad | 1/day | Ritualized generosity; shop visit habit | Also claimable ad-free every 3rd day; contents never nerfed to force the ad |
Rewarded volume expectation: 1.5–2.5/DAU. eCPM assumptions (US launch): rewarded $28, interstitial $16.

### Interstitial Rules (the entire policy, verbatim for engineering)
- Fire only after a **Journey win**, and only after every **4th** win (remote-config tunable 3–6, launch 4).
- Minimum **180-second cooldown** between any two interstitials.
- **Never:** in Zen mode (permanent contract, marketed); before level 20; after a stuck board or any retry; mid-level under any circumstance; during the first session of day 1; after 21:00 local (**Evening Hush**); during Final Bloom or Atelier flows; to Pure Calm owners.
- Frequency ceiling: 3/session, 6/day regardless of wins.
- Expected volume: 1.5–2.5/DAU — combined ads/DAU lands in the 3–5 target band.
Psychology: by firing only inside the win afterglow and never inside friction, ads read as a tolerable toll, not a punishment — and their absence in sacred spaces (Zen, evenings) is itself the ad for Pure Calm. Guardrail: any A/B raising frequency must hold D7 and store rating neutral or better (Section 17).

### Banner Ads — none
Banners would sit inside the glassmorphism frame like a sticker on a wine glass: they destroy the premium-calm read that the entire business model depends on, for pennies of eCPM. Declined permanently; this is also store-page copy ("no banners, ever").

### Offer Wall — none
Offer walls monetize confusion and generate support tickets from exactly our least tolerant audience. The trust cost dwarfs the revenue for a wellness-positioned title. Declined; revisit only if the genre's norms shift materially (annual review, expectation: still no).

### "Pure Calm" — No-Ads, $4.99 (the flagship)
Removes all interstitials permanently (rewarded remain available but default-hidden behind a settings opt-in, stated clearly pre-purchase). Psychology: this audience buys *silence* the way they buy a meditation subscription — it is the single most brand-aligned SKU, converting trust into revenue in one tap; positioned in the shop as "Pure Calm — the game, quieter." Expected to be the **first purchase for 55–65% of payers**; attach target 2.5–3.5% of installs by D30. Guardrail: the ad load must remain genuinely light so Pure Calm is bought from love, not exasperation — if ad-complaint reviews exceed 2% of weekly reviews, ad frequency is tuned down before price or placement of Pure Calm is ever touched.

### "Zen Pass" — season pass, $4.99 / 6-week season
Contents and cadence in Section 7. Psychology: collectors buying identity materials (exclusive palettes, season flacon) plus the quiet satisfaction of a completed track; retroactive tier grant means it is never bought under pressure. Guardrails: no power, CP earnable from Zen mode itself, exclusives return to the Archive in 12 months at stated Drops prices, tier skips hard-capped at 5.

### Prism Ladder (hard currency packs)
| Pack | Price | Prisms | Bonus vs. base |
| --- | --- | --- | --- |
| Pocket Vial | $1.99 | 80 | — |
| Studio Case | $4.99 | 230 | +15% |
| Atelier Chest | $9.99 | 520 | +30% |
| Curator's Trunk | $19.99 | 1,150 | +44% |
The ladder deliberately stops at $19.99 — dignity pricing for a calm brand; there is no $49.99/$99.99 whale tier and no intention to add one. Psychology: small, guilt-free amounts matching the audience's self-care spending pattern. Guardrail: a gentle confirmation on a second $19.99 purchase within 24 hours; monthly spend summary available in settings.

### Bundles (dignity-priced, $1.99–$9.99)
- **First Pigment Case** — $2.99, one-time starter at level 25: 120 Prisms + 3 boosters + the Inkwell silhouette. Psychology: commitment ceremony right as the habit forms; the Inkwell later appears in the Archive at 140 Prisms (stated at offer — no false exclusivity). Guardrail: shown max 3 times, never with a countdown.
- **Hidden Depths Pack** — $3.99, offered once entering hidden-layer chapters: 5 X-Rays + 60 Prisms. Psychology: tool for the newly curious, at the moment curiosity peaks. Guardrail: X-Rays remain earnable free weekly; pack never re-offered after decline ×2.
- **Undo Atelier** — $1.99: 12 Undo charges + 2 Shuffles. Psychology: safety padding for careful players. Guardrail: free undo baseline (3/level) is inviolable — no test may reduce it to sell this pack.
- **Collector's Case** — $9.99, monthly rotation: 350 Prisms + 1 rare silhouette + 5 boosters. Psychology: the Curator's periodic treat. Guardrail: rotation calendar published in-game; every rotated item's Archive return is dated.

### VIP / Subscription — none at launch
An "Atelier Patron" subscription ($1.99/mo: daily booster, patron picture-frame for shared cards) is designed but shelved: it risks cannibalizing Pure Calm and Zen Pass and adding subscription-guilt to a guilt-free brand. Decision gate at month 6 on data: if Zen Pass attach ≥8% of MAU and Pure Calm ≥3% of installs, Patron ships to a 5% holdout test; otherwise it stays shelved.

### Limited Offers — honesty rules
Weekly "Sunday Shelf" rotation (one bundle, one silhouette discount ≤30%). Real durations (7 days), no countdown displayed under 24 hours remaining, no strikethrough "was" prices — value is shown as itemized contents, never fake anchoring. Lapsed-payer offers mirror the standard catalog (no predatory win-back discounts that punish loyalty).

### Anti-Dark-Pattern Commitments (binding)
1. No energy system, lives, or pay-to-continue — difficulty is never a disguised paywall (booster-need audit rule, Section 5).
2. No countdown timers on any real-money purchase; no fake discounts or invented anchor prices.
3. No loot boxes, gacha, or paid randomness of any kind, anywhere.
4. Limited items always state their return path at the moment of offer.
5. Interstitial "never" list (above) is a product contract, marketed and kept.
6. Free undo baseline and pity Shuffle are inviolable by experiments.
7. Spend pacing: confirmation friction on rapid repeat top-tier purchases; self-serve monthly spend summary; store-compliant parental controls respected without workarounds.
8. No notification ever manufactures urgency; caps and quiet hours per Section 7.
9. Zen mode is permanently ad-free and permanently free — the sanctuary is not for sale and not for rent.
10. Kill-switch ethics: any experiment that lifts revenue but drops D30 or store rating beyond guardrails is reverted, not "iterated."

### Projected Revenue Mix (month 6 steady state)
IAP 60% (Pure Calm 22%, Zen Pass 18%, bundles 12%, Prism packs 8%) / Ads 40% (rewarded 25%, interstitial 15%). The mix is unusually IAP-heavy for tube-sort — that is the strategy: ads are capped by manners, so LTV growth must come from trust SKUs, which also compound retention instead of eroding it.

## 9. LiveOps Roadmap

### Weekly Cadence
Monday 06:00 local: Sunset Series opens + missions refresh. Wednesday: mid-week CP bonus. Friday: weekend surge — Sunset rungs 5–7 open, Ink Garden petal windows (when live) get ×2 hours 19:00–23:00. Sunday 23:59: Sunset retires with Archive note. Sunday Shelf rotates. Content cost per week: 7 Sunset ladder levels + 1 limited palette (6 pigments) + 48 Journey levels from the pipeline.

### Monthly Cadence
Week 1: new palette-series drop into Journey (2 sets). Week 2: Aurora Nights (Thu–Sun, gradient specials). Week 3: Ink Garden window opens (runs 2 weeks). Week 4 (last weekend): The Glassblower's Visit (9 guest levels + guest silhouette). Every second month: Zen Pass season rollover (6-week seasons) with a themed soundscape and 3 exclusive palettes.

### Holiday & Seasonal Events (year mapped to the game's theme)
- **First Light** (Jan 1–7): dawn-palette ladder; the year's first Final Bloom mints a "First Light" pigment. Quiet new-year tone, zero resolution-pressure copy.
- **Lunar Bloom** (Lunar New Year): red-gold-plum ink series; lantern-glass silhouettes; Ink Garden mural forms a plum branch.
- **Bloom of May** (late April–May): watercolor florals; the Atelier gains window-light spring mode; petal-pink gradient sets.
- **Midsummer Glass** (June solstice): long-dusk palettes; Zen gains a "white night" ambient; Glassblower brings sun-catcher pieces.
- **Autumn Letters** (September): ink-and-parchment series; stationery-inspired silhouettes (inkwells, seal jars); Perfect Pour season themed on penmanship ("a steady hand").
- **Winter Stillness** (December): snow-glass, deep navy and silver; Rest Reminder gains a gentler holiday voice; the year's Archive Week #2 runs here (catch-up gift, not FOMO harvest).

### Community Events
Ink Garden is the backbone (four murals/year — plum branch, tide pool, wheat field, night garden; each finished mural ships to every contributor as an ambient background). Twice-yearly **Archive Weeks** reopen retired palettes for Drops. Annual **Atelier Open House** (month 10): players submit one Atelier Card; a curated gallery of 100 appears in-game (opt-in, first-name only, moderated) — the community's taste becomes content.

### Content Pipeline (who makes what)
Per week at steady state: 48 Journey levels (2 level designers + tools), 7 Sunset levels (0.5 designer), 1 limited palette = 6 pigments (0.5 artist), UI/event dressing (0.5 artist), 1 soundscape variant/month (audio contractor), event configuration (1 LiveOps producer via the Inkwell Console, Section 15). Total steady-state LiveOps team: ~4.5 FTE. Runway rule: 10 weeks of Journey levels and 6 weeks of Sunset palettes banked at all times.

### Example 12-Week LiveOps Calendar (post-global launch, weeks 1–12)
| Week | Sunset palette | Monthly beat | Season | Community | Notes |
| --- | --- | --- | --- | --- | --- |
| 1 | Ember Dusk | New series: "Deep Ocean" (2 sets) | Zen Pass S1 wk1 | — | Launch afterglow; conservative ad caps |
| 2 | Harbor Blue | Aurora Nights #1 | S1 wk2 | — | First Aurora pigment trio |
| 3 | Moss & Fog | Ink Garden: Tide Pool opens | S1 wk3 | Petal windows Fri–Sun | Widget promo |
| 4 | Old Rose | Glassblower's Visit #1 | S1 wk4 | Tide Pool wk2 | Guest silhouette: Sea Glass Carafe |
| 5 | Paper Birch | New series: "Morning Fog" | S1 wk5 | Mural finale + gift | Mid-season CP catch-up weekend |
| 6 | Ink & Gold | Aurora Nights #2 | S1 finale | — | Season flacon fanfare; S2 preview |
| 7 | Tidal Green | New series: "Kiln Fire" | Zen Pass S2 wk1 | — | S2 theme: stoneware neutrals |
| 8 | Dusk Lilac | Ink Garden: Wheat Field opens | S2 wk2 | Petal windows | — |
| 9 | Copper Rain | Glassblower's Visit #2 | S2 wk3 | Wheat Field wk2 | Guest: Double-Walled Tumbler |
| 10 | Night Jasmine | New series: "Letterpress" | S2 wk4 | Mural finale + gift | Autumn Letters prep (if calendar aligns) |
| 11 | Sea Smoke | Aurora Nights #3 | S2 wk5 | — | Archive Week #1 announce |
| 12 | First Frost | Archive Week #1 | S2 finale | Open House submissions open | Retired palettes return at Drops prices |

### Future Expansion Hooks
The calendar structure leaves sockets for: collaborative artist palettes (Section 18), a second communal build (the "Glasshouse" — long-term community construction), and regional palette drops (launch-market color traditions, e.g., a Nordic winter-light series) — each pluggable as a "monthly beat" without new systems.

## 10. Meta Game
**The Color Atelier** — the out-of-level progression layer: a personal gallery of glass. It is the reason a pour in level 214 still matters.

### What It Is
A softly lit room of shelves the player furnishes with glass vessels — bottles, bud vases, carafes, perfume flacons — each designed by the player: pick a silhouette, pour in earned pigments (1–3 per vessel, with blend and fill-height control), choose a lighting mood, place it on the shelf. The room grows from one shelf (6 slots) to five (30 slots) plus a windowsill. No numbers float over anything; the Atelier has no score. It is a place, and it is *theirs*.

### How Core-Loop Currency Feeds It
Completing a palette-themed Journey set (e.g., Deep Ocean, Morning Fog, Kiln Fire) opens its **pigment case**: those 6 inks become permanent pigments — the only source of pigments besides events and the Zen Pass. Drops (earned per level) buy silhouettes (600–2,500) and shelf expansions (1,200). Glass Keys (event mastery) unlock rare silhouettes. Prisms shortcut premium silhouettes only. The flow is strictly play → material → creation; nothing in the Atelier is created without something having been played.

### Collection & Completion Structure
Three visible ladders: the Pigment Library (96 launch slots, 16 series — ghost outlines, no expiry), the Bottle Catalog (24 launch silhouettes + monthly Glassblower guests), and Shelf Milestones (first full shelf of 6 → gifted lighting mood; full room → the Grand Vitrine, a display case silhouette that exists only as this milestone's gift). Zeigarnik does the daily work (that one empty slot in the Sunset series row); completion bias does the weekly work (finish the set to open the case); collection psychology does the seasonal work (Archive hunting).

### Why It Multiplies Retention for This Audience
(1) It converts disposable wins into permanent property — the anti-anxiety inversion of loss aversion: nothing is ever at risk, everything accumulates. (2) It adds a second, non-skill identity loop: The Curator plays *for* the shelf, and 25–50-year-old players over-index on decoration/curation metas versus competition metas. (3) It is the bedtime-appropriate goal: designing a bottle at 22:40 is soothing in a way one more hard level is not — the meta absorbs end-of-session energy that would otherwise end in a loss-tinged quit. (4) It generates the share loop (Section 11): Atelier Cards are beautiful, personal, and calm — organic UA that matches the brand. Target: ≥70% of D3 players place one bottle; Atelier-active players projected +6–9 pts D30 versus matched non-adopters.

### How It Stays Optional
The Atelier never gates Journey or Zen; no mission requires it (the weekly "design or restyle" mission is one of five, and four complete the set). It sits one tap from home behind a shelf icon with no badge nagging. Players who ignore it lose zero power, zero progression speed, zero content — an expected ~30% will engage lightly or never, and the design treats that as a valid play style, not a funnel failure.

## 11. Social Features
Philosophy: this audience wants company, not competition. Social is co-presence and gift-giving; competitive surfaces are opt-in and percentile-based, never head-to-head.

### Launch (v1.0)
- **Ink Garden** (communal): the global mural counter on the home screen ("your petals this season: 84") — belonging without interaction cost.
- **Atelier Card sharing** — the organic-growth engine. One tap exports a 4:5 image: the player's shelf (or a single vessel "Vignette") on the twilight background, with a small engraved caption and a subtle wordmark. No stats, no CTA clutter — it looks like a still-life photo, which is exactly why it gets posted. Share sources: Atelier, set-completion pigment case, mural finales. Target: ≥4% of WAU export a card; each card is a soft install ad in exactly the right feeds.
- **Quiet Company**: a single line on the Zen entry screen — "3,214 people are sorting right now." Ambient relatedness, zero obligation.
- **Perfect Pour ladder** (opt-in, L60+): percentile bands only ("Steady Hand — top 12% this season"), anonymized handles, no player-vs-player screens.

### Post-Launch (phase 2, months 3–6)
- **Friends' Galleries**: visit friends' Ateliers (invite-link based, no friend-graph mining); leave one "appreciation" (a small light that warms the shelf — no comments, no moderation surface).
- **Send a Vial**: 1 free daily gift (an Undo charge or 30 Drops) to a friend; reciprocal but capped — a courtesy loop, not an engagement tax.
- **Echo Pours**: after both players have solved a level, either can watch the other's solution replay as a ghost — mastery sharing with zero spoiler risk and zero pressure.
- **Community competitions**: Ink Garden global milestones (every 5M petals → all-contributor gift), Atelier Open House curation (Section 9).

### Explicitly Not Planned
Guilds/teams (coordination pressure contradicts solo-wind-down play), real-time versus, chat of any kind (moderation burden + calm risk). Revisit only if post-launch surveys show organic demand above 25%.

## 12. Visual Direction

### Art Style
Glassmorphism meets watercolor. Three touchstones, described: (1) a frosted-glass slab hovering over a deep twilight gradient, edges catching light — that is the UI; (2) wet watercolor pigment blooming into cotton paper — that is every ink's fill and every completion flourish; (3) a perfume counter photographed at dusk, backlit bottles glowing — that is the Atelier. Zero visual clutter: one board, one ambient background, no floating meters during play.

### Camera, Lighting, Motion
Fixed portrait camera; optional gyro parallax ±2° (off in reduced-motion). Lighting: one soft key light plus per-tube subsurface glow; liquid renders with refraction and slow caustic shimmer that intensifies briefly at the Settling. Animation principles: nothing snaps — every element eases 250–400 ms; the pour arc is a constant 0.6 s (0.85 s in Last Light slow-motion); idle liquid breathes with a 4 s micro-swell so the board never feels frozen.

### Particles & Juice Policy
Restraint as a rule: watercolor bloom on tube completion (≤40 particles), a single cork-pop puff, drifting motes in the Atelier. Banned: confetti storms, screen shake, coin fountains, full-screen flashes. Juice budget is spent on *material realism* (liquid, glass, light) instead of celebration spam — the pour is the firework.

### Feedback Hierarchy (every tap answers within 100 ms)
1. Tube select: rim glow + 8 px lift + 10 ms soft haptic.
2. Legal targets: faint mouth shimmer on valid tubes (colorblind-safe: also a small tick mark).
3. Pour commit: arc begins ≤80 ms after the second tap.
4. Illegal move: gentle sway + dull felt thud — no red, no buzz.
5. Undo: liquid visibly flows backward (200 ms) — an undo you can *see* builds trust in experimenting.

### Engineered Satisfying Moments
- **The Settling** (signature): final band lands, liquid levels, glass shimmer ring, cork eases in with a soft pop, pentatonic chime climbs one note.
- **Final Bloom**: Last Light dim → 1.4× slow-mo final pour → melody resolves on the last tube → watercolor bloom washes the board.
- **Chained Settling**: showcase finales complete 2–3 tubes in one pour — chime notes run together into a phrase.
- **Pigment Case opening**: the set's six inks bloom across the screen like drops in water, then settle into the Library.
- **Atelier fill**: pouring pigment into a designed bottle uses the same beloved pour physics — the meta inherits the core verb's pleasure.

### Color Palette (hex families)
Backgrounds: Twilight Navy #141C2E / #1B2440, Warm Parchment (alt theme) #F4ECDC / #EADFC8. Glass & UI: frost white #FFFFFF at 8–16% alpha, line silver #AEB6C4, accent gold #D9B36C. Ink families (examples): Sunset #F2A65A / #E4572E / #8C3F5D; Deep Ocean #1F6F8B / #2E86AB / #99D5C9; Morning Fog #C9CDD6 / #9AA3B2 / #6E7787; Kiln Fire #B23A48 / #D97D54 / #F2C57C. Rule: any two inks co-appearing on a board must pass ΔE > 27 and the colorblind-pattern check (Section 14).

### UI Style & UX Principles
Typography: a light grotesque (thin weights, generous tracking), sizes ≥16 pt body; airy spacing (8 pt grid, 24 pt gutters); frosted-glass cards with 20 px radius; no drop shadows except the glass blur itself. Principles: one primary action per screen; nothing modal during play; numbers whisper (small, gray) while color speaks; dark-mode-first with a true parchment light theme (not an inversion); every celebratory moment is skippable with a tap — respect for the player's time is itself an aesthetic.

## 13. Audio Design

### Music Strategy
Generative ambient bed: piano-and-pad phrases in pentatonic-friendly keys (A minor pent / C major), assembled from 2–4 bar cells so the music never loops audibly. Three scene arrangements: Journey (present, softly rhythmic), Zen (near-static drones, -6 dB), Atelier (music-box intimacy). After 21:00 local, the **Hush Mix** engages automatically: -4 dB, slower cell rotation, high frequencies shelved — the game literally lowers its voice at night.

### Ambient Layer
Optional room tones under the music: soft rain, distant fireplace, night crickets, or none (default). Chosen in settings, remembered per mode — many Unwinders will play Zen with rain only, music off; the mix is designed to survive that.

### ASMR Layer — the pour
The core verb gets instrument-grade sound: each pour is glass ring (pitch follows destination fill level — fuller tube, higher ring) + liquid glug (rate follows viscosity) + a final surface-settle "sip." Corks creak softly when sealed tubes open; crystal tubes ring brighter; gradient inks pour with a silkier, thinner texture. Result: players can *hear* the board state — a quiet accessibility win and the reason headphone play feels premium.

### Reward Sound Tiering (variable within a fixed grammar)
Tier 1 — pour completion: the settle "sip" (every 5–10 s). Tier 2 — the Settling: one pentatonic chime note, climbing per purified tube in the level. Tier 3 — Final Bloom: the melody resolves; 1-in-6 chance of a small grace-note ornament (variable reward, audio-only, never gates anything). Tier 4 — set completion: a brief "choir of glass" (bowed-glass swell) as the pigment case opens. Tier 5 — rare moments (Glass Key, mural finale): a single deep singing-bowl strike. Louder never means "spend more" — tier intensity maps to *rarity of the moment*, not price.

### Failure & Win Sounds
Stuck board: a low felt-piano note and an exhale of air — acknowledgment, not judgment; the retry tap answers with a fresh, brighter voicing of the same note (musical forgiveness). Illegal move: dull felt thud. Win sounds are the chime grammar above; there is no "you failed" sting anywhere in the game.

### Session Emotional Arc (audio shaping Peak-End)
Open: warm major-third greeting chord as the home screen settles. Middle: the generative bed holds a neutral, spacious tone; chimes provide the peaks. End: the last Final Bloom's resolved melody is allowed to ring 2.5 s undisturbed (no UI sounds may interrupt it — enforced in the mixer), and app-close after a win plays a 1.5 s fading vignette tone. The last thing a player ever hears is resolution — Peak-End, engineered in the mix bus.

### Mix Policy
Four independent sliders: Music, Ambient, SFX, Haptics. Music-off players lose zero information: every audio cue has a visual and haptic twin (Settling = shimmer + double-tap haptic; Final Bloom = bloom + long soft haptic). Silent-switch and background-audio (podcast) play are first-class: the game auto-ducks nothing and never hijacks the audio session; haptic grammar carries the feedback load. Loudness targets: -23 LUFS integrated, true peak -3 dB — quiet by broadcast standards, on purpose.

## 14. UX Design

### Menu Map & Navigation Model
```
HOME (Journey map, current set front and center)
 ├─ Play (one tap → current level)
 ├─ Zen (equal-weight door from level 12)
 ├─ Atelier (shelf icon)
 ├─ Events (Sunset / Aurora / Ink Garden / Perfect Pour tabs)
 ├─ Shop (single scroll; Pure Calm pinned top)
 └─ Settings (audio, haptics, themes, accessibility, spend summary, data)
```
Bottom sheet navigation, five anchors, all within one-thumb reach; no hamburger menus, no nested drawers deeper than one level. Every screen returns home in one tap. Badging policy: a single quiet dot, never numbers, never red.

### One-Thumb & Reachability
All interactive elements ≥64 px; the board occupies the lower 70% of the screen with tubes in max 4 columns; the top 30% is ambient art and the whisper-quiet counters. Left-hand mirror layout available in settings. No gesture is required beyond tap (drag-to-pour exists as an optional delight, never a requirement).

### Tutorial Flow (screen-by-screen)
| Screen | What happens | Teaching method | Exit |
| --- | --- | --- | --- |
| 1. First board (L1) | 3 tubes, 2 colors; a soft arc pulses from red to red | Show-don't-tell; zero text | First pour ≤25 s from cold open |
| 2. Same level | Player completes 2 more pours; first Settling fires | The chime teaches "pure tube = good" | Final Bloom ≤60 s |
| 3. L2 | Empty tube introduced; arc hint appears only after 8 s idle | Hint-on-hesitation, not preemptively | — |
| 4. L3 | One 2-step plan required; undo affordance shown once | Safe failure: undo demo is interactive | Tutorial complete flag |
| 5. L8 | Atelier opens; guided first pigment pour (20 s) | The meta inherits the pour verb | First bottle placed |
Skip logic: a "skip" pill appears after the first pour (reinstallers detected via cloud save get it immediately, plus a "restore progress?" sheet). Time-to-first-win target ≤90 s; tutorial completion ≥95% (Section 16 funnel).

### Accessibility
- **Colorblind support:** three alternate ink palettes (deuteranopia/protanopia/tritanopia-tested) plus per-color pattern overlays (dots/stripes/waves/rings) toggleable independently; legal-target shimmer always paired with a tick mark.
- **Haptics:** full grammar with a global toggle and intensity slider.
- **Text:** system font scaling honored to 130%; all copy ≥16 pt at default.
- **Reduced motion:** disables parallax, slow-mo, and bloom; pours become 200 ms cross-fades; the game remains fully playable and still pleasant.
- **Audio-independent:** every cue has visual+haptic twins (Section 13); no timed inputs anywhere in the product.

### Short-Session Support (<3 minutes is a complete visit)
A satisfying unit = one level + one claimed reward: achievable in 90–150 s. Mid-level auto-save preserves exact liquid state (process death included); the resume screen re-presents the board with a 1 s "where you were" shimmer on the last-touched tube. Morning Palette claim and daily missions are visible without entering a level — a 60 s check-in still ends with something completed.

### Long-Session Support (no fatigue walls)
No energy means no artificial stop; instead, comfort engineering: palette warmth drifts subtly cooler over 30+ minute sessions (reduces eye strain), the Hush Mix engages after 21:00, and the Rest Reminder (Section 2's ethical line) appears after 40 continuous minutes past 23:00. Sets alternate visual families so hour-long sessions never see the same background twice in a row.

### Offline Support (exact behaviors)
Fully playable offline: all downloaded Journey sets (the next 3 sets pre-fetch on Wi-Fi), Zen (generator is on-device), the Atelier, and all earned currency/progress (written to local store, queued for sync). Offline deltas sync on reconnect; conflict resolution: union-merge collections and currency-positive deltas, highest-level-wins for Journey position, latest-timestamp for Atelier layouts, with a single review sheet only if two devices diverge materially (Section 15). Unavailable offline: events, shop purchases, Sunset ladders, share export upload (cards queue locally). Ads: none offline — and offline play is never penalized or back-charged; for many Unwinders, airplane-mode-in-bed is the primary mode, and it is a first-class citizen.

## 15. Technical Scope

### Engine & Rationale
**Unity 2022 LTS, URP.** Rationale: the liquid look is a custom 2D SDF/metaball shader with refraction and caustics — URP's Shader Graph plus a small HLSL core delivers it on mid-range Android within thermal budget; Unity's addressables handle palette-pack delivery; the casual-puzzle hiring pool and proven live-ops plugin ecosystem (attribution, mediation, RC) de-risk the timeline. Alternatives considered: Godot 4 (viable renderer, weaker mobile live-ops tooling and ad-mediation maturity — revisit for tools, not client), native SpriteKit/Jetpack (double codebase, rejected), Flutter (shader ceiling too low for the liquid, rejected).

### Client Architecture
Three strict layers: **Core Sim** (pure C#, zero UnityEngine references — board state, pour legality, solver, RNG with per-level seeds; unit-tested, deterministic, replayable from pour logs), **Presentation** (rendering, audio, haptics, tweens — consumes sim events), **Services** (save, analytics, RC, ads, IAP, clock). Determinism enables: bot validation at scale, Echo Pours replays, bug repro from a 200-byte pour log, and cheap migration if the renderer ever changes.

### Data Structure Sketch (key models)
- `PlayerProfile { player_id, created_at, level_reached, streak {count, grace_available, milestones[]}, settings, pure_calm: bool, zen_pass {season_id, tier, cp} }`
- `LevelState { level_id, seed, tubes[] { bands[] {color_id, hidden, shade}, cork {seals_for}, kind: normal|dual|crystal {pours_left} }, pour_log[], undos_left }`
- `Inventory { drops, prisms, glass_keys, boosters {extra_tube, undo3, shuffle, xray} }`
- `Atelier { pigments[], silhouettes[], shelves[] { slots[] { silhouette_id, pigment_ids[], fill, lighting } } }`
- `EventState { sunset {week_id, rung}, ink_garden {petals_season}, perfect_pour {rank, percentile}, calendars[] }`
Levels ship as JSON (seed + recipe + authored overrides), ~1.5 KB each; palettes as scriptable data + texture ramps.

### Cloud Save & Conflict Resolution
Anonymous account at first launch; optional Apple/Google sign-in for cross-device. Save = versioned snapshot + op-log; sync on app foreground/background and every 5 min while online. Conflicts: op-log merge (collections/currency union, level max, layouts by timestamp); a manual choice sheet appears only when two devices both progressed ≥3 levels apart — expected <0.5% of syncs. Local saves are never discarded without a merged successor.

### Analytics, Attribution, Remote Config
Firebase Analytics + BigQuery export as the spine; Amplitude for product analytics dashboards; Adjust for attribution/SKAN 4 modeling. Remote Config (Firebase RC) backs every tunable named in this document — ad frequency, band tolerances, Drops rates, Quiet Hours window, event flags — with a typed registry file in-repo so design, data, and engineering share one source of truth. Feature flags gate every new mechanic for staged rollout (5% → 25% → 100%).

### LiveOps Tooling — the "Inkwell Console"
Internal web CMS: palette scheduler (Sunset queue with preview renders), level-batch upload with automatic bot-validation reports, event calendar with conflict linting, notification composer with quiet-hours and copy-policy lint (blocks urgency words), offer/rotation manager with honesty checks (return-path field is mandatory), and a live KPI wall. One LiveOps producer operates the year with this console.

### Performance Targets
| Target | Value |
| --- | --- |
| Min spec | Android 8.0, 2 GB RAM, Adreno 506-class (e.g., 2017 mid-tier) |
| Frame rate | 60 fps on mid-tier, locked 30 fps fallback on min spec (auto-detected) |
| Install size | ≤ 90 MB initial download; ≤ 160 MB fully cached (palette packs on demand) |
| Cold load | ≤ 5 s to home, ≤ 8 s to first pour on min spec |
| Battery/thermal | ≤ 6% battery per 30 min screen-on at default brightness; shader LOD auto-downshift on thermal warning (caustics off first — calm must not warm the hand) |
| Crash-free sessions | ≥ 99.6% |

### Team Size Estimate
Core build team 13: 1 producer, 1 game director/designer, 2 level designers, 3 client engineers, 1 tools/backend engineer, 2 artists (UI/VFX + 2D), 1 tech artist (shaders), 1 audio (part-contract), 1 data analyst, 1 QA (+ outsourced device matrix). Steady-state post-launch: ~9 including the 4.5 LiveOps FTE from Section 9.

## 16. Analytics Plan

### Event Taxonomy (snake_case; core set)
| Event | Key parameters |
| --- | --- |
| `session_start` / `session_end` | mode_entered, duration_s, local_hour, offline: bool |
| `level_start` | level_id, set_id, attempt_n, band |
| `pour_committed` | level_id, pour_index, source_idx, target_idx, revealed_hidden: bool |
| `tube_purified` | level_id, tube_idx, chime_step |
| `undo_used` | level_id, pour_index, undos_left |
| `level_complete` | level_id, duration_s, pours, par_pours, undos, boosters_used[], clean_clear: bool |
| `level_stuck` | level_id, attempt_n, pours_at_stuck, shuffle_offered: bool |
| `zen_heartbeat` | minutes_cum, adaptive_step |
| `set_complete` | set_id, days_to_complete, pigment_case_bonus: bool |
| `atelier_action` | action: place|restyle|expand, silhouette_id, pigment_ids[] |
| `share_exported` | card_type: shelf|vignette|mural, source_screen |
| `event_progress` | event_id, rung_or_milestone, petals_delta |
| `streak_state` | count, grace_used: bool, shrink_applied: bool |
| `ad_impression` | placement, format, session_ad_index, declined: bool (rewarded offers log declines) |
| `iap_purchase` | sku, usd, first_purchase: bool, store |
| `notification_event` | kind: sent|opened|opt_in|muted, template_id |
| `rest_reminder_shown` | minutes_continuous, accepted: bool |

### Funnels
- **Install → habit:** store open → first pour (target 97%) → first Final Bloom (95%) → tutorial complete (**≥95%**) → level 8 + Atelier visit (80%) → D1 return (**42–48%**) → 2 evening sessions in first 5 days (35%) → wind-down opt-in (22% of installs).
- **Level funnel (per band):** start → complete first-try per Section 6 bands; start → abandon mid-level <4%; stuck → retry ≥93% (the health metric for "failure feels safe").
- **Monetization funnel:** shop open (30% of WAU) → Pure Calm detail view (12% of WAU) → purchase; rewarded offer shown → accepted (55–70% by placement); first purchase median day 9–14.

### KPI Table (targets, zen-casual norms)
| KPI | Target band | Notes |
| --- | --- | --- |
| Tutorial completion | ≥ 95% | Wordless design; <93% pages the design lead |
| D1 / D7 / D30 | 42–48% / 16–20% / 7–10% | The habit thesis, quantified |
| Avg session length | 10–15 min | Evening sessions expected 14–20 min |
| Sessions/day (DAU) | 2–4 | Late-evening peak 21:00–23:30 local |
| Ads/DAU | 3–5 | Lowest in the studio portfolio, by design |
| Level fail (stuck) rates | Per Section 6 bands | Auto-flag outside tolerance |
| Payer conversion (D30 cum.) | 3.5–5% | Pure Calm-led |
| ARPDAU | $0.07–$0.11 | Mix per Section 8 |
| Store rating | ≥ 4.7 | Review prompt only post-Final-Bloom |
| Crash-free sessions | ≥ 99.6% | Section 15 |
| Atelier adoption (D3) | ≥ 70% place a bottle | Meta health |
| Share export rate | ≥ 4% of WAU | Organic engine health |

### Difficulty Drop-Off Monitoring
Nightly job flags any level with: first-try completion <68% (hard floor 72% target), mid-level abandon >6%, undo z-score >2 vs. band, or stuck-without-retry >7%. Flagged levels enter a review queue; remote-config softening (−1 color or +1 empty variant) ships within 48 h; the difficulty model retrains monthly on accumulated pour logs. A weekly "friction heatmap" (levels × bands) goes to design.

### Cohorts & LTV Methodology (brief)
Weekly install cohorts, segmented by archetype proxy (evening-share of sessions, Atelier engagement, event participation) and acquisition source. pLTV: retention-curve fit (power-law with D1/D7/D30 anchors) × ARPDAU layering by segment, validated against realized D90 monthly; payback modeled at D180 given gentle-monetization curve shape (flatter, longer than genre median). Guardrail reporting: every experiment and event readout includes D30-trend and rating-trend columns by default.

## 17. A/B Testing Ideas
All experiments run ≥2 weeks on ≥50k installs/arm (or stated), with guardrails that must not degrade (any breach reverts the arm — Section 8, commitment 10).

1. **Interstitial cadence:** If we fire after every 5th win instead of 4th, ads/DAU falls ~0.4 but D7 rises ≥1.5 pts because interruption cost compounds in evening sessions. Guardrails: ARPDAU −5% max, Pure Calm attach must not fall.
2. **Evening Hush window:** If Evening Hush starts at 20:00 instead of 21:00, evening session length +8% (deeper flow) outweighs lost impressions. Guardrails: ads ARPDAU −7% max, D1 neutral.
3. **Quiet Hours bonus size:** If +50% Drops becomes +75%, evening DAU share +3 pts via stronger habit anchoring (reward salience), without daytime cannibalization. Guardrails: economy inflation (wallet ratio) within Section 5 bounds; sessions/day not down.
4. **Undo baseline 3 vs. 5:** If free undos rise to 5, hard-band completion +4 pts and booster revenue −8%, but D30 +1 pt (safety → trust). Guardrails: Undo Atelier bundle sales −15% max; decision weighs LTV not week-1 revenue.
5. **Hidden layers at L24 vs. L30:** If the first twist arrives at 24, week-1 interest (D3 +1.5 pts) beats the added early friction because novelty timing matches the boredom curve. Guardrails: L24–30 stuck rate <8%, tutorial-cohort D7 neutral.
6. **Pigment case ceremony length:** If the set-completion ceremony is 6 s instead of 3 s, set-to-set continuation +2 pts (bigger medium-cadence peak, Peak-End). Guardrails: skip-tap rate <30% (else it is fatigue, not delight).
7. **Starter bundle gate L25 vs. L35:** If First Pigment Case offers at 35, conversion rate/offer +20% (deeper commitment) but total payers −6% — testing for LTV-optimal placement. Guardrails: D14 retention neutral; no increase in shop-complaint reviews.
8. **Chime ladder off (holdout):** If 5% of players get flat (non-climbing) chimes, session length drops ~6% — proving audio progression carries flow value and protecting it from future "simplification." Guardrails: none needed; 2-week cap, then restore.
9. **Zen unlock L12 vs. L8:** If Zen opens at 8, D1 +1.5 pts for evening installs (autonomy sooner) without Journey abandonment, because Journey's set loop is already hooked by L8. Guardrails: Journey L8–20 progression rate −3% max.
10. **Wind-down opt-in copy:** If the reminder ask leads with benefit framing ("keep your evening ritual") vs. feature framing ("get a daily reminder"), opt-in +5 pts (identity > utility). Guardrails: notification mute rate not up; opt-out rate stable.
11. **Pure Calm price $4.99 vs. $6.99:** If priced $6.99, per-unit revenue +40% but attach −25–35% — expectation: $4.99 wins on LTV *and* on ad-load politics (owners see no interstitials → better reviews). Guardrails: store rating trend neutral or better in both arms; no dark-pattern compensations allowed in either arm.
12. **Set size 12 vs. 10:** If sets are 10 levels, pigment-case cadence quickens 20%, lifting meta engagement (+ Atelier actions/WAU) at some cost to per-set depth. Guardrails: Signature Level completion ≥85%; content pipeline cost within +10%.
13. **Sunset ladder 7 vs. 5 rungs (events):** If the weekly ladder is 5 rungs, ladder completion +12 pts and Glass Key attainment broadens, lifting weekly participation toward the 35% ceiling — attainable arcs beat aspirational ones for Unwinders. Guardrails: event-week session uplift not down; rung rewards rebalanced inside the existing weekly Prism budget (Section 5).
14. **Tutorial hint delay 8 s vs. 5 s:** If the idle hint arrives at 5 s, tutorial completion +0.5–1 pt in the 45+ segment (hesitation relieved sooner) without denting competence feel, since the hint still only fires on hesitation. Guardrails: tutorial skip-rate stable; D1 neutral or better.

## 18. Expansion Ideas
**Next 3 months (post-global):**
1. **Archive Weeks v1** — retired Sunset palettes purchasable with Drops; already socketed in the calendar.
2. **Gradient Master sets** — a 6-set Journey wing for shade-sorting devotees, feeding a "Colorist" badge line.
3. **Home-screen widget v2** — the daily bottle fills as missions complete; tap-through deep link.
4. **Tablet layout** — the Atelier especially benefits; larger boards for accessibility, same one-thumb phone core untouched.
**3–6 months:**
5. **Friends' Galleries + Send a Vial** (Section 11 phase 2) — co-presence social at calm temperature.
6. **Echo Pours** — ghost-replay solution sharing after mutual completion.
7. **Soundscape packs** — free rotating ambients (rain on glass, night train, library); one premium pack in Zen Pass.
8. **Live wallpaper / lock-screen export** — an Atelier vessel as a slowly breathing wallpaper; pure brand surface.
9. **Ink Garden murals v2** — regional murals (each timezone band tends its own garden; all bloom into one).
10. **Atelier Patron test** — the shelved $1.99/mo subscription, gated on the month-6 criteria in Section 8.
**6–12 months:**
11. **Stained Glass mode** — a weekend mode where completed levels assemble panes into a rose window; a second meta surface reusing pour skills.
12. **Artist collaborations** — guest palette series with (licensed) watercolorists and glass studios; each ships as a Glassblower's Visit chapter with a documentary-style intro card.
13. **The Letters** — an optional, wordless-adjacent narrative: each palette series ends with a short illustrated postcard from the atelier's former keeper; ambient story for the Curator segment.
14. **Desktop/large-screen Zen port** — the Zen mode as an ambient desk companion (Mac/iPad Stage Manager), extending the brand beyond phone sessions.
15. **UGC palette editor** — players compose palettes from owned pigments for private use; moderated public sharing only if curation cost proves manageable.

## 19. Risks
| Risk | Why it could kill the game | Early-warning metric | Prevention / mitigation |
| --- | --- | --- | --- |
| Clone-market saturation & UA cost | Tube-sort CPIs inflate as incumbents defend; gentle monetization means thinner margins per install | CPI >$1.10 sustained; D180 payback model >1.2 | Differentiated creative (the pour, the Atelier card) tested pre-launch; organic share engine (≥4% WAU export); lean into wellness-adjacent channels where incumbents can't credibly follow |
| Sensory habituation to the pour | The signature juice dulls with repetition; sessions shorten invisibly | Session length −10% cohort-over-cohort at same level depth; chime-holdout test deltas shrinking | Palette-family rotation per set; audio grace-note variability; quarterly "material refresh" (new glass types, viscosities); Aurora/Glassblower novelty beats |
| Gentle monetization underperforms | Low ad load + no energy may cap ARPDAU below UA reality | ARPDAU <$0.06 at soft-launch week 6; Pure Calm attach <1.5% | The model's counterweights: Pure Calm attach, Zen Pass renewal ≥55%, bundle cadence; if still short, raise rewarded *offer quality* (never interstitial pressure) and expand cosmetic catalog before touching manners |
| Difficulty spikes from generated content | One bad batch of hard-band levels breaks the "safe" promise at scale | Any level <68% first-try; stuck-without-retry >7%; hard-band churn correlation | Solver-bot gate on every batch; 48 h remote-config softening path; monthly model retrain; human review of all skill-check levels |
| Content exhaustion (Journey outruns pipeline) | Top-decile players hit the frontier and churn | Frontier players (within 10 levels of newest) >3% of DAU | 10-week banked runway; Master Batches (procedural sets) absorb the frontier; Zen and Perfect Pour as designed overflow |
| Economy imbalance / Drops inflation | Late-game wallets outgrow sinks; Atelier purchases stop feeling earned | Median wallet >120% of next-wish price; sink participation falling | Escalating catalog tiers, seasonal additions, CP-overflow conversion tuning; quarterly economy review with wallet-ratio dashboard |
| Ad fatigue even at low load | This audience's tolerance is uniquely low; even 2/day can sour reviews | Ad-complaint share of reviews >2%; session length dip after interstitial days | Evening Hush, Zen sanctuary, decline-tracking on rewarded (visible in `ad_impression.declined`); Pure Calm as pressure valve; frequency down-tune is always the first response |
| Bedtime notification backfire | The wind-down cue misread as nagging harms the exact ritual it serves | Wind-down opt-out >20%/quarter; mute rate rising | Opt-in only after organic evening play; user-chosen time; auto-mute after 14 unopened days; copy lint blocks urgency language |
| Wellness-claim scrutiny | Overclaiming "anxiety relief" invites platform/regulatory pushback | Store rejection notes; press framing | Marketing style guide: describe feelings and design facts ("no timers, no lives"), never therapeutic claims; no medical language anywhere |
| Zen cannibalizes Journey | If Zen is strictly nicer, Journey (the monetization spine) starves | Journey share of sessions <45% and falling | Zen earns CP at 0.6×, pigments only from Journey sets; Zen entry screen previews the current set's palette; both modes designed as moods, not tiers |

## 20. Production Roadmap

### Phases
| Phase | Duration | Team | Goals | Exit criteria |
| --- | --- | --- | --- | --- |
| Pre-production | 6 wk | 5 | Liquid-feel prototype brief, economy model v1, art bible (glassmorphism + watercolor), solver spec | Pour prototype judged "screenshot-worthy" by 8/10 external testers; GDD signed |
| Prototype | 6 wk | 7 | Core sim + pour feel + 30 levels + Settling/Final Bloom choreography | 40-person playtest: median voluntary session ≥8 min; "how did it feel?" ≥4.3/5 calm score |
| Vertical slice | 8 wk | 10 | 100 levels, Atelier v1, chime ladder, tutorial, Morning Palette, save/sync | Slice D1 ≥38% in a 2k-install technical test; tutorial ≥93%; crash-free ≥99% |
| Alpha | 10 wk | 13 | All twist mechanics, Zen mode, events framework (Sunset), economy live, ads/IAP integrated, Inkwell Console v1 | Feature-complete; 300 levels; internal economy sim balanced; performance targets on min spec |
| Beta / closed test | 8 wk | 13 | 600 levels, Zen Pass S0, Ink Garden pilot, analytics complete, LiveOps dry run | 20k-install closed beta: D1 ≥40%, D7 ≥13%, ads/DAU 3–5 confirmed, rating proxy ≥4.5 |
| Soft launch | 10–12 wk | 13 | 2–3 mid-CPI English markets + 1 low-CPI market; 3 iteration cycles; UA creative testing | KPI gates below |
| Global launch | 2 wk ramp | 13 + marketing | Featuring push, wellness-adjacent PR ("the anti-anxiety puzzle"), launch calendar wk 1–12 (Section 9) | Stability ≥99.6%; UA scaling within payback model |
| Post-launch LiveOps | ongoing | ~9 | Section 9 cadence; quarterly expansion beats (Section 18) | Quarterly OKRs vs. KPI table |

### Soft-Launch KPI Gates (kill / iterate / scale)
| Gate | Kill (after 3 full iterations) | Iterate | Scale |
| --- | --- | --- | --- |
| D1 | <36% | 36–43% | ≥44% |
| D7 | <11% | 11–15% | ≥16% |
| D30 | <5% | 5–6.9% | ≥7% |
| Tutorial completion | <90% | 90–94% | ≥95% |
| CPI (broad casual, US-proxy) | >$1.40 | $0.85–$1.40 | ≤$0.85 |
| D30 ROAS | <12% | 12–24% | ≥25% with D180 payback model ≤1.0 |
| Ad-complaint review share | >4% | 2–4% | <2% |
Kill is a portfolio decision, not a reflex: the gentle-monetization curve back-loads revenue, so ROAS gates are read against the D180 payback model, not genre-standard D7 payback. Iteration order when in the middle band: difficulty flags → Final Bloom/ceremony tuning → Atelier adoption → offer placement — manners are never the first lever touched.

### Timeline & Team Summary
Pre-production to global launch: **~50 weeks**. Team peaks at 13 during alpha–launch (Section 15 composition), settles to ~9 in live operation. First expansion beat (Archive Weeks v1) lands within 6 weeks of global. The bet, stated once more in closing: in a category that monetizes agitation, Chroma Calm compounds trust — and trust, measured in D30 and $4.99 purchases of silence, is the durable asset.
