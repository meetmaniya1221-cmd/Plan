# Merge Meadows — Game Design Document

*Drag two of anything together and something lovelier appears: a merge-2 meadow board where every chain you grow restores another corner of Grandmother June's forgotten estate.*

| Field | Value |
| --- | --- |
| Working Title | Merge Meadows |
| Genre | Merge-2 board puzzle with narrative estate meta (deep-casual) |
| Platform | iOS / Android |
| Orientation | Portrait, one-thumb |
| Business Model | Free-to-play; IAP-led with rewarded video only (no interstitials) |
| Target Avg. Session | 10 minutes, 4–6 sessions per day |
| Document Version | 1.0 |
| Date | August 2026 |

## 1. Game Overview

### Core Idea
Merge Meadows is a portrait, one-thumb merge-2 board game about tending a wild meadow back to life. The player inherits the overgrown estate of their late Grandmother June — botanist, letter-writer, and quiet legend of the valley. The board is her old garden table: generators (a Garden Basket, a battered Toolbox, the Old Oak itself) spawn low-tier items, and dragging two identical items together merges them into the next tier of their chain — Seed becomes Sprout, Sprout becomes Bud, and nine tiers later an Ancient Rose Tree stands where a Seed once sat. Every merge output has somewhere to go: meadow visitors place orders ("2 Lanterns, 1 Honey Jar"), and estate restoration tasks consume Materials, Tools, and Decor items to heal the grounds region by region.

The strategic core is space, not speed. The board holds 63 cells and every spawn takes one. A merge is simultaneously progress and tidying — two cells become one, and the board breathes. Complications press on that space: bubbled items that drift away if not popped within 3 moves, cobwebbed items locked until a merge happens beside them, crates squatting on cells until earned open, and generators whose level caps make you merge the generators themselves. There is no fail state and no timer on the main board. Tension comes entirely from a finite tabletop and the gentle question it asks every few seconds: what do you keep, and what do you grow?

Why now: merge-2 is the rare casual genre whose players commit for months, not days — it is IAP-led, interstitial-free, and largely insulated from hyper-casual ad-market volatility. The proven audience (30–55, majority women, story-and-nurture motivated) is served by only a handful of titles, most of them mystery-flavored. Nobody owns the warm, botanical, family-history corner of the genre. Merge Meadows takes the mechanically validated loop and wraps it in the fantasy this audience actually asks for in reviews: growing things, restoring a beloved place, and a story that is kind to them.

### Target Audience
- **Demographics:** 30–55 core, skewing ~70% female; US/UK/CA/AU/DE/FR primary; commutes, lunch breaks, and evening couch sessions; mid-to-high household income; comfortable spending $5–20/month on one beloved game.
- **Motivation profile:** discovery ("what does tier 9 look like?"), nurturing (things grow because I tended them), gentle strategy (board management without pressure), completion (albums, regions, chains), and story (June's letters are the reason many will stay past week 4).
- **Player archetypes:** *The Tender* (plays to grow and tidy; values calm), *The Collector* (plays for the album; silhouettes are personal challenges), *The Storykeeper* (plays for June's letters and region reveals), *The Quiet Strategist* (optimizes generator cycles and board topology; becomes the long-tail expert).
- **Comparable audiences:** players of narrative merge-board titles, decoration-driven match-3-story players, and cozy farming-sim players who want sessions in minutes rather than hours. They already understand energy, orders, and chains; the tutorial teaches the game, not the genre.

### Why People Will Love It
1. **Every merge is a tiny promotion.** Two known things become one better thing — visible, instant, irreversible progress that satisfies the nurturing motive dozens of times per session.
2. **Silhouettes you can't stop thinking about.** The album shows every undiscovered tier as a glowing outline. Curiosity Gap is the engine: players return to close a shape they've already half-imagined.
3. **Tidying feels virtuous.** Clearing a cluttered board is the same action as progressing. The game converts a household instinct (make the messy thing neat) into its core strategy.
4. **A story that respects them.** June's letters are warm, funny, and five sentences long. No melodrama, no villains — a family history that rewards showing up.
5. **The estate remembers.** Every restored region becomes a permanent, revisitable scene. Months of play are visible as a place, not a number.
6. **Sessions that fit real life.** Energy shapes play into 8–12 minute visits, 4–6 times a day — the exact rhythm of this audience's day, with an over-cap grace so the game never punishes a busy morning.
7. **First-time merges are events.** Board dims, the new item blooms with light, the album card flips and snaps into place. Discovery is staged like a gift, not logged like a stat.
8. **No fail screens, ever.** The worst outcome in Merge Meadows is a full board and a shrug. Loss is designed to sting for three moves (a drifting bubble), never for a session.

### Core Gameplay Loop (30–90 seconds)
```
   [Tap generator: 1 energy] ---> item spawns on a free cell
              ^                              |
              |                              v
   [Board breathes: 2 cells      [Drag identical pair together]
    become 1; plan next tap]                 |
              ^                              v
              |                    MERGE -> next tier appears
              |                              |
              |              +---------------+----------------+
              |              |                                |
              |              v                                v
              |     [Known tier: keep,           [FIRST DISCOVERY: board dims,
              |      chain toward orders]         bloom of light, album card
              |              |                    flips + snaps into place]
              |              v                                |
              +---- [Fill visitor order /  <------------------+
                     estate task: coins, XP,
                     story progress, petals]
```
- **0–10 s:** Tap the Garden Basket 3–4 times; Seeds and Clovers pop onto the board with soft, plump landings. Energy ticks down; charges visibly deplete.
- **10–40 s:** Drag pairs together. The pre-merge hover glow confirms a legal merge before release (reward prediction); each merge frees a cell and pitches the merge chime one step higher.
- **40–70 s:** A visitor order completes — the order card stamps "Delivered," coins fountain out, and Mrs. Bramble waves from the meadow's edge. Story meter advances.
- **70–90 s:** Either a discovery moment (celebration ritual) or a deliberate tidy (merge three low pairs to open space), then a glance at the estate task list to aim the next minute of play. The loop re-arms with one tap.

## 2. Psychology Analysis

The design's psychological spine, in the order the systems teach it. Every principle below is expressed through merging, chains, board space, energy, generators, or the estate — and each entry states both the player benefit and the business rationale.

### Variable Rewards
Every generator tap is a pull on a soft slot machine with garden gloves on. The Garden Basket's launch spawn table: 62% Seed (tier 1), 22% Clover (tier 1 of the Food chain), 8% tier-2 item, 5% bubbled bonus item, 2.6% Sprout with a dew shimmer (tier 2 + 5 coins), 0.4% Mystery Egg. The Old Oak (unlocked at level 10) is the "high-variance" generator: 2 energy per tap, mostly Pebbles and Twigs, but 2% Mystery Eggs and 0.5% Golden Acorns (opens to a random tier-4 item). Players feel it as luck with a friendly face — the board never spawns something useless, because even a duplicate Seed is half of a merge. Business: variable spawn tables are why tap #40 feels as alive as tap #1, directly supporting 4–6 sessions/day; egg and rare-drop moments are the screenshots players share. Guardrail: all odds published in-game on each generator's info card (tap-and-hold), and pity logic guarantees a Mystery Egg within 120 Oak taps (remote-config tunable, launch value 120).

### Zeigarnik Effect
Merge Meadows is deliberately a game of open loops: a chain sitting at tier 6 of 9, an order needing 1 more Honey Jar, an estate task at 2 of 3 items, a Mystery Egg incubating (4 h), a region at 80%. The interface surfaces incompleteness gently — the order card shows the missing item with a soft pulse; the album chain page shows "7 of 9 discovered"; the estate map shows the Fountain Court at "12 of 15 tasks." Players leave every session mid-pattern, and unfinished patterns nag pleasantly until resolved. Business: Zeigarnik is the same-day return driver; push notifications only ever reference a real open loop the player created ("Mrs. Bramble is still waiting on 1 Honey Jar"), which keeps opt-out rates under 8% and lifts D1 by giving the second session a stated purpose.

### Goal Gradient Effect
Effort accelerates near completion, so the game makes "near" visible everywhere. Orders show 2/3 items delivered with the third slot glowing; region meters fill left-to-right with the final task drawn larger; chain album pages fill bottom-up so the last silhouette sits at the crown of the page. Order reward previews grow slightly warmer (coin count + a petal bonus) on the final item delivery. Players feel a sprint finish several times per session. Business: goal-gradient framing measurably reduces order abandonment — target: <6% of started orders skipped — and is the main lever that converts "one more minute" into completed sessions rather than drifting ones.

### Endowed Progress
The first board is never zero. New players start with a pre-seeded board: a tier-4 Wildflower already grown, one rare dew-shimmer Bud, the Garden Basket half-charged, and the Rose Garden's first task already 1 of 3 complete ("June planted this one herself, years ago"). The album opens with 3 cards pre-flipped. Players begin 30% up a hill they didn't climb, which research on endowed progress shows roughly doubles completion intent versus a cold start. Player benefit: the meadow feels like it has history and their arrival matters. Business: this is a tutorial-completion and D1 lever — the first session's job is to protect endowed momentum, and it is why our tutorial-completion target of ≥94% is achievable.

### Loss Aversion
The board's 63 cells make loss aversion spatial and constant, but always small. A cluttered board *feels* bad — items jostle, the spawn animation hesitates when fewer than 5 cells are free, ambient birdsong thins — and cleaning it feels virtuous, because the cleanup action *is* the progress action. Sharper, bounded losses: bubbled items pop free if tapped within 3 moves, then drift upward off the board (a 10-second gem rescue, 5 gems, exists but the loss is only ever one item, never board state); Harvest Fair rank decays if unplayed on the final day. We deliberately refuse the genre's harsher losses: energy never disappears at cap (over-cap grace, see Section 5), generators never lose charge progress, and nothing on the main board expires while the player is away. Player benefit: stakes without dread — the meadow is safe to leave. Business: board-space pressure is the #1 driver of both session length and board-expansion/storage monetization; bounded loss keeps frustration-churn low enough to protect the D30 10–13% band.

### Curiosity Gap
The deepest lead in the design. Every chain's undiscovered tiers appear in the album as glowing silhouettes with evocative shapes — the tier-9 Rose chain silhouette is clearly *something* arched and enormous, and "what does tier 9 look like?" becomes a personal question with a guaranteed answer. Discovery is never purchasable: chain-completion packs sell the *pair that merges into* an undiscovered tier, never the tier itself, so the reveal always happens in the player's hands on their board. Locked regions show through morning mist on the estate map; June's next letter shows its wax seal but not its text. Player benefit: the game continuously plants specific, answerable questions — the most respectful form of anticipation. Business: curiosity gap is the retention engine of the merge genre; the count of undiscovered-but-visible silhouettes per player is a tracked health metric (target: 8–14 visible silhouettes at all times from level 5 onward — enough to pull, never so many it overwhelms).

### Completion Bias
Humans finish what is nearly finished; Merge Meadows keeps three "nearly finished" containers on screen at all times: the current order set (3 visible orders), the active region's task list, and the current album page. Daily missions are deliberately 3 items long (never 5) because 3 reads as completable inside one session. The session-end screen (shown when the app is backgrounded and reopened) lists the two closest completables first. Player benefit: closure several times a session — a tidy mind matches the tidy board. Business: completion bias converts mid-session churn into finished orders, and finished orders are where coins, petals, and story progress concentrate — it effectively pays retention out of satisfaction.

### Flow State
The merge loop holds flow because challenge and capability rise together: early boards ask for 2-step thinking (merge pairs), mid-game asks for 4-step planning (which generator to tap, which chains to keep live, where bubbles land), late game asks for genuine inventory topology (capped generators, cross-chain tasks, event boards in parallel). Interruptions are engineered out: no interstitials ever, no forced dialogs during dragging, order completion auto-collects with a 0.4 s celebration rather than a modal. Energy shapes flow into 8–12 minute arcs that end at a natural exhale (energy low, board tidy) instead of a wall. Player benefit: sessions feel like one unbroken breath. Business: uninterrupted flow is the justification for the no-interstitial policy — the tending mood is the product; protecting it is why the genre's IAP LTV exists at all.

### Peak-End Rule
Sessions are remembered by their peak and their end, so both are designed. Peaks: first-time discovery ritual (board dims, bloom of light, album snap) and region completions (camera crane shot, bloom timelapse). Ends: energy depletion triggers the "meadow settles" sequence — remaining merges still allowed, birdsong softens, the board's items sway once, and a summary card shows the session's discoveries and deliveries with June's small handwritten "well tended." A player's last 10 seconds are always calm and affirming, never a paywall. Business: peak-end is why players describe merge sessions as "relaxing" even when the board was tense — that description is the App Store review corpus we are engineering for (target: "relaxing/cozy" appearing in ≥30% of 5-star reviews).

### Collection Psychology
The Meadow Album is the game's trophy room and its map of desire: one page per chain (12 chains at launch, 9–10 tiers each), each tier a card with June's field-note flavor text, discovered cards painted in full color, undiscovered as silhouettes. Set-completion rewards are chunky and stated: completing any chain's page awards 40 gems, a pressed-flower page frame, and a matching decor item placed in the estate. Album completion percentage is the single number long-tail players quote. Player benefit: collection gives structure to months of play and makes knowledge (spawn sources, chain routes) feel like ownership. Business: collection depth is the D90 8%+ argument — album completionists are the highest-LTV cohort, and each new LiveOps chain resets "one more page" for them.

### Competence, Autonomy & Mastery (Self-Determination Theory)
- **Competence:** mastery is real and visible — efficient generator cycling, bubble triage, and board topology measurably raise items-per-energy. The stats page shows a personal "items per 100 energy" curve trending up.
- **Autonomy:** the player chooses everything that matters: which orders to fill (skip is free on a 30-minute cooldown), which chains to push, which region to restore next after the Rose Garden, whether to engage events at all. Energy limits *when*, never *what*.
- **Mastery made visible:** the same order type that took a day at level 8 takes one session at level 25; the game names this ("You've filled 100 orders — the visitors talk about you now") rather than hiding it.
Player benefit: SDT needs are the difference between a habit that nourishes and one that hollows out. Business: perceived autonomy is the strongest known defense against churn in no-fail genres; it is also why our monetization sells acceleration and space, never permission.

### FOMO
Present, bounded, and honest. The Moonlit Meadow weekend board and its Firefly chain are genuinely time-limited — but the event returns every other weekend, and the game says so on the event card ("The fireflies return with the next full moon"). Bloom Pass exclusives (Songbird chain, decor) are exclusive for the season, then enter the Golden Acorn pool two seasons later (stated policy). Nothing on the main board is ever time-limited. Player benefit: anticipation without anxiety — missing a weekend costs a delay, not a permanent hole in the album. Business: soft-FOMO events reliably lift weekend DAU 15–25% in genre benchmarks; honesty about returns protects the trust that IAP conversion depends on.

### Habit Formation (cue → routine → reward)
- **Cue:** energy refills fully ~3.5 h after depletion; a single respectful push fires only within the player's historically active hours ("Your energy is full — the meadow kept your spot warm"). Secondary cues: morning "Morning Dew" (first 10 generator taps of the day are free) and June's unread-letter seal on the app icon badge (opt-in).
- **Routine:** the 10-minute board session — tap generators, merge, deliver 2–3 orders, advance one estate task.
- **Reward:** discoveries, order payoffs, one story beat every 1–2 days, and the session-end "well tended" card.
- **Forgiveness:** energy over-cap grace (awarded energy stacks above the 100 cap and regen simply pauses), streak repair via Pressed Flowers (Section 7), and Morning Dew ensures even a zero-energy return has immediate play. Habit design explicitly avoids guilt: no "your plants wilted" mechanics, ever — June's meadow waits, it does not decay.
Business: this loop is the architecture behind 4–6 sessions/day and the D7 20–25% band; forgiveness is what keeps the habit from converting into resentment-churn at week 3.

### Reward Prediction (anticipation vs. delivery)
Dopamine peaks at the *promise*, so the game choreographs the moment before every payoff. The pre-merge hover glow: dragging an item over its twin makes both pulse warmly and emit a rising two-note hum before release — the brain completes the merge ~300 ms before the fingers do. Generator taps wind up with a 120 ms basket-rustle before the spawn resolves. Mystery Eggs crack in three stages across their 4-hour incubation. Order cards glow when the board *contains* the needed items, letting the player pre-feel the delivery. Player benefit: anticipation is the pleasant half of wanting; the game serves it in half-second sips. Business: the hover glow is measurably load-bearing (it is A/B test #10) — prediction cues raise merges-per-session and are cheap, pure-client wins.

### Intrinsic vs Extrinsic Motivation
The intrinsic core — growing, tidying, discovering, restoring — must never be crowded out by its own reward economy. Design rules: (1) extrinsic rewards attach to *outcomes* (orders, tasks, discoveries), never to raw actions — we do not pay coins per merge, so merging stays self-justifying; (2) story beats are unlocked by play but never gated behind payment — a paying player reads June's letters sooner, never *instead*; (3) the album records knowledge, not spending — every card says "First grown: [date]" and never "Purchased"; (4) decoration outcomes in the estate are fixed-beautiful rather than graded, so no player feels their garden is a B-. Business rationale: crowding-out is the quiet killer of deep-casual LTV — players who play "for the game" outspend players who play "for the rewards" over a 6-month horizon, because they are still here in month 6.

### The Ethical Line
Merge Meadows builds engagement on satisfaction, not compulsion, and commits to specific guardrails: published spawn odds on every generator; no purchasable discoveries (packs sell the pair, never the reveal); energy over-cap grace and Morning Dew so lapses are met with generosity, not penalty; no decay, wilt, or punishment mechanics for absence; push notifications capped at 1/day (2/day during opted-into events), silent 21:00–09:00 local; a spend-pacing notice after the third same-day gem purchase of any kind; all limited-time exclusives return on a stated schedule; no interstitials; and a "Quiet Meadow" toggle that hides all event and offer surfacing for players who want only the board and the story. The test we apply to every feature: *would this still feel good if the player read exactly how it works?* Everything in this document passes it — the odds cards and return-schedule notices exist so players can.

## 3. Complete Gameplay Loop

### Stage 1 — Install (store page → first open)
Store page leads with 12 seconds of pure merge-and-bloom footage ending on a first-discovery ritual; screenshots show the board, the album silhouettes, and one letter from June. Download target ≤140 MB. First open: no login, no permission prompts, no legalese wall — the meadow fades in and the Garden Basket is already glowing. **Time-to-first-merge: <25 seconds from first tap. Time-to-fun (first discovery, the Bud): <60 seconds.** Retention job: convert install → play before doubt arrives.

### Stage 2 — Tutorial (minutes 0–4)
Eight show-don't-tell beats (full screen-by-screen in Section 14): tap basket → drag merge → discovery ritual → deliver first order → meet the estate map → start Rose Garden task 1 (pre-completed to 1/3, endowed) → second order → June's envelope appears. No text longer than 9 words; skippable after beat 4 for genre veterans. Target completion ≥94%. Retention job: teach the loop inside the loop.

### Stage 3 — First Win (minutes 4–8)
The first composite payoff: Rose Garden task 1 completes → a small bloom timelapse heals June's original rose bed → her first letter opens ("If you're reading this, the meadow found you. Good.") → 20 gems gifted "for the greenhouse fund." The player has now touched all four reward channels (merge, order, estate, story). Emotional beat: *she knew I'd come.* Retention job: give the session a story to remember (peak), then let energy taper the session to a calm end (~minute 10–12).

### Stage 4 — Second Session (same day)
Three hooks are deliberately left open at session 1's end: a half-built Lantern chain on the board, Mrs. Bramble's order missing one item, and the energy-refill push (~3.5 h later, only inside active hours). Second session delivers: bubbles introduced at level 6 with a safe, guided pop; first Garden Chest sighting. Retention job: D1 — the entire first-day design exists to produce this session.

### Stage 5 — Daily Habit (days 2–14, the stabilized routine)
- **Morning (8 min):** Morning Dew (first 10 taps free) + full overnight energy; clear the board, bank merges, deliver 2–3 orders, open yesterday's incubated egg.
- **Midday (6 min):** spend refilled energy; daily missions 2/3 done; skip-or-fill order decisions.
- **Afternoon (8 min):** estate task push; one RV energy top-up if a discovery is close.
- **Evening (12–15 min):** the long sit: generator cycling, board topology cleanup, event board if live, third mission, weekly quest progress, letter if earned.
Retention job: D7 — the routine must fit around a life, which is why energy cadence (full refill ≈ 3.5 h) mirrors the natural gaps in this audience's day.

### Stage 6 — Long-Term Progression (weeks 2–8)
Regions 2–4 (Fountain Court, Greenhouse, Orchard) each bring a new generator, new chains, and a letter arc; generator merging (level 20) opens the optimization meta; the 4th order slot (Greenhouse) raises throughput; first Bloom Pass decision lands ~day 10 with the pass 30% complete on free track (endowed). Moonlit Meadow arrives every other weekend as a fresh-discovery vacation from the main board. Retention job: D30 — always one region mid-restoration, one chain mid-discovery, one event mid-cycle.

### Stage 7 — Late Game (months 2+)
Hedge Maze and Manor restorations (weeks 8–16 for engaged players); album completion becomes the primary self-set goal (first full chain page ~week 3, full launch album ~month 5); Harvest Fair ranks become the competitive outlet; gem income shifts toward album/region milestones. Retention job: D90 8%+ — **merge lives or dies on this number**: the genre's economics only work because a small, deeply invested cohort plays for 6–18 months with IAP-led LTV. Every LiveOps decision (Section 9) is judged first by "does this feed the month-3 player?"

### Stage 8 — Endless Play (systems that never exhaust)
Orders generate procedurally against the player's discovered chains forever; one new chain ships per month; events rotate on a stated calendar; the album grows a page per month; post-Manor, restored regions accept seasonal dressing (spring/summer/autumn/winter variants earned through play). Nothing in the core loop has a last level — the meadow simply keeps growing at the pace the player tends it.

## 4. Progression System

### Phase Definitions
| Phase | Player Level | Calendar (typical) | Player State | Key Unlocks |
| --- | --- | --- | --- | --- |
| Beginner | 1–8 | Days 1–3 | Learning merge grammar; board feels roomy | Basket, orders, album, Toolbox, estate map, bubbles, missions, Tote |
| Intermediate | 9–20 | Days 3–14 | Managing space deliberately; first events | Cobwebs, Old Oak + eggs, chests/keys, Bloom Pass, Moonlit Meadow, Harvest Fair, generator merging |
| Advanced | 21–40 | Weeks 2–8 | Optimizing spawn cycles; multi-chain planning | 4th order slot, board expansions (earnable), Orchard + Hedge Maze content, fair leagues |
| Expert | 41+ | Months 2+ | Album completion + event mastery | Manor arc, seasonal region dressing, prestige-tier orders ("June's Commissions") |

### Unlock Schedule
| Feature | Gate | Why Gated There |
| --- | --- | --- |
| Garden Basket + Rose chain | Level 1 | The verb itself; zero friction |
| Visitor orders | Level 2 (~min 3) | Give merges a destination before depth arrives |
| Meadow Album | Level 3 | Silhouettes start pulling once 3 cards are endowed |
| Toolbox generator | Level 4 | Second chain teaches cross-chain board sharing |
| Estate map + Rose Garden | Level 5 (~min 8) | Meta revealed inside session 1 while motivation is hot |
| Bubbled items | Level 6 | First gentle pressure, after competence exists |
| Daily missions | Level 7 | Routine scaffolding for day 2 |
| Wicker Tote (3-slot storage) | Level 8 | Relief valve arrives just as clutter is first felt |
| Cobwebbed items | Level 9 | Spatial puzzle layer; teaches adjacency value |
| Old Oak + Mystery Eggs | Level 10 / Rose Garden done | High-variance generator as a completion reward |
| Garden Chests + Brass Keys | Level 12 | Mid-loop reward container; key scarcity begins |
| Bloom Pass | Level 14 (~day 7–10) | Pass shown only after habit exists; free track pre-filled 30% |
| Moonlit Meadow eligibility | Level 15 | Event board needs main-board fluency |
| Harvest Fair eligibility | Level 18 | Leaderboards only after throughput skill develops |
| Generator merging (level caps) | Level 20 | The optimization meta for week 3+ players |
| 4th order slot | Greenhouse region complete | Meta rewards core-loop capacity — the loop closes |
| Board expansions (South/North Bed) | Greenhouse / Hedge Maze complete (or IAP) | Space is the economy; expansions must be late and earned |

### Difficulty Scaling Rules
- Order demand scales on two axes: item tier (avg requested tier ≈ player level ÷ 5 + 2, capped at 7) and item count (1–2 early, 2–4 mid, 3–5 expert). Never both axes spike in the same order set.
- Complication density is capped by telemetry: bubbles+cobwebs may not exceed 15% of occupied cells; the spawner suppresses complications when free cells <6 (frustration guard, remote-config tunable).
- New complication types never introduce within 2 levels of each other; every introduction is a guided, safe first instance.
- Difficulty is measured as *board pressure* (median free cells at session end) and *order latency* (median minutes to fill), not fail rates — there are none. Target bands in Section 6.

### Reward Pacing (cadence of big moments)
| Moment | Beginner | Intermediate | Advanced/Expert |
| --- | --- | --- | --- |
| New discovery (album card) | every 10–15 min played | every 30–45 min | every 1–3 sessions (events refresh this) |
| June letter / story beat | 1 per day minimum | every 1–2 days | per region milestone + events |
| Region completion | Rose Garden day 2–3 | every 5–8 days | every 2–3 weeks (larger regions) |
| Chain page completed | — | first ~week 3 | every 2–3 weeks with LiveOps chains |
| Generator level-up | — | first at level 20 | weekly optimization payoff |

### The Skill Being Trained
Merge Meadows trains *inventory economics*: spawn-cycle efficiency (when to tap which generator), board topology (keeping merge lanes open, parking bubbles near free cells), triage (what to keep vs. deliver vs. feed to tasks), and patience arbitrage (incubate vs. instant). Mastery is made visible in the Almanac stats page: items per 100 energy (novice ~62, expert ~95), orders/day, and discovery pace — numbers players screenshot, which is exactly the point.

## 5. Economy Design

### Currency Overview
| Currency | Type | Primary Earn | Primary Sinks | Daily Earn (active F2P) | Pinch Point |
| --- | --- | --- | --- | --- | --- |
| Coins | Soft | Orders (80–400 ea), tasks, chests, album | Meadow Market items, Tote slots 4–5, cosmetic frames | ~2,200 | Market rares at 1,800–2,000 vs. wallet |
| Gems | Hard | Missions, album/region milestones, rare drops, fair | Energy refills, egg speed-up, cobweb/crate clears, bubble rescue, keys | 12–18 (play-capped 25) | Energy refills on event weekends |
| Energy | Time | Regen 1 per 2 min (cap 100), login, missions, RV | Generator taps (1; Old Oak 2) | ~380–450 usable incl. regen windows | The 6–9 pm long session |
| Boosters | Utility | Chests, pass, fair, market | Consumed on use | ~1.4 | Sun Shower demand in Advanced phase |
| Fair Tokens | Ticket | Harvest Fair: 2/day free + 1 via RV | Fair order-rush rounds | Event-only | Final-day rank pushes |
| Brass Keys | Key | Daily mission (1), album milestones, 25 gems | Garden Chests (drop every 5th order; hold max 3) | ~1.2 | Chest backlog at 3/3 |
| Moonlight | Special | Moonlit Meadow grant (60) + regen 1/4 min during event | Firefly generator taps | Event-only | Sunday-night chain finishing |
| Petals | Season | Orders (2 ea), missions (60/day), weekly quest (200) | Bloom Pass tiers (100/tier × 40 tiers) | ~150 | Final 5 tiers in week 4 |

### Energy — the Session Shaper
- Cap 100; regen 1 per 2 min (full from zero in 3 h 20 m — matches the audience's natural session gaps). All values remote-config tunable.
- **Over-cap grace:** awarded energy (login, missions, RV, gifts) stacks above cap without loss; regen pauses while over cap. Energy is never destroyed.
- **Morning Dew:** first 10 generator taps each day are free (resets 5 am local). A guaranteed warm start for lapsing players and the daily habit's anchor.
- Refills: +100 energy for gems with declining-guilt pricing — first refill of the day 12 gems, second 24, third 40, flat 40 thereafter with a spend-pacing notice at the third. Rewarded video: +15 energy, 3/day cap.
- Daily energy budget (engaged F2P): ~300 captured regen + 30 login + 45 missions + 45 RV ≈ 420 taps of play — supporting 4–6 sessions of 8–12 minutes.

### Coins — the Working Wallet
Earned in the loop, spent on convenience and breadth: Meadow Market (rotating 6-slot stock, restocks 3×/day: low/mid-tier items 200–900, rare tier-5 pieces 1,800–2,000), Wicker Tote slots 4 (2,500) and 5 (5,000), pressed-flower album frames (1,000, cosmetic). Coins never buy energy or gems. Sink pressure intentionally exceeds earn by ~20% from level 12 onward so the market always tempts.

### Gems — the Respect Currency
Free players earn a real allowance (12–18/day; play-sourced gems capped at 25/day to protect the IAP economy). Sinks are priced as small mercies: bubble rescue 5, egg instant-open 8, cobweb quick-clean 10, crate pry 15, generator full recharge 15, Brass Key 25. The design goal: a free player spends gems weekly and *feels wealthy monthly* (album/region payouts of 25–40), while a payer buys time, never truth (no purchasable discoveries).

### Boosters
| Booster | Effect | Sources | Direct Price |
| --- | --- | --- | --- |
| Ladybug Charm | Highlights all mergeable pairs for 30 s | Chests, pass, missions | 900 coins |
| Sun Shower | Instantly recharges all generators' charge pools | Chests, fair rewards | 15 gems |
| Bee's Blessing | Next 5 generator taps cost no energy | Pass, weekly quest | 12 gems |

### Reward Tables
**Daily login (7-day repeating cycle):**
| Day | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Reward | 300 coins | 20 energy | Ladybug Charm | 5 gems | 30 energy | Brass Key | Garden Chest + 15 gems |

**Weekly quests (reset Monday 5 am local):**
| Quest | Target | Reward |
| --- | --- | --- |
| Deliver orders | 40 | 200 Petals + 20 gems |
| Complete merges | 300 | Sun Shower + 500 coins |
| Discover new tiers | 3 | Brass Key + 10 gems |

**Garden Chest contents (opened with 1 Brass Key):** 100% coins 200–500; 40% one booster; 35% 20 energy; 25% 10 gems; 6% tier-4 item of an active chain (weights published on the chest card).

### Balancing Rules
- **Payer vs. non-payer progression:** target ≤2.2:1 time-to-region-completion ratio between a $20/month payer and an engaged free player (monitored via cohort dashboards; tuned via task item counts, not free-player nerfs).
- Free booster earn ≥1/day rolling average; free gem faucet 12–18/day; RV energy ≤45/day so ads supplement, never replace, regen.
- Every gem sink has a patience alternative (wait, merge adjacent, tier-3 merge, 5th-order rhythm). Money buys minutes, never possibility.
- Event economies are sealed: Moonlight and Fair Tokens neither convert to nor from main-board currencies (leftovers auto-convert to coins at event end, 50 coins each — generosity, not exchange).

### Anti-Inflation and Anti-Hoarding Levers
- Market prices scale with phase band (Beginner stock 200–600; Expert stock 600–2,000) so coin income never outruns desire.
- Play-sourced gems capped 25/day; petal overflow converts at season end (10 coins per petal) rather than banking.
- Chest cap (3 held) prevents key-hoard bursts; order rewards use bands, not multipliers, so LiveOps bonuses can't compound.
- Energy over-cap grants pause regen, capping total daily energy naturally.
- Quarterly economy review gate: if median Expert wallet exceeds 60 days of sink demand, add sinks (new market tier, cosmetic line) — never subtract earned balances.

## 6. Level Design Philosophy

Merge Meadows has no discrete levels; its "level design" is the scripting of order sets, complication density, region task lists, and event boards against the player's growing capability. The unit of design is the **order set** (the rolling 3–4 visible orders plus the active region's tasks) — authored and tuned exactly the way a match-3 studio tunes level packets.

### Difficulty Curve Shape: Waves, Not Ramps
Pressure follows a breathing curve: two easy beats, two medium, one hard, then a deliberate release. A hard estate task (e.g., "Rebuild the fountain rim: 2 Cut Stone, 1 Garden Wall" — deep Materials tiers) is always followed by a Garden Party breather (see below). Across a region, aggregate pressure rises toward the finale task, then the region completion delivers the biggest release in the game (crane shot, bloom timelapse) and the next region opens gently. Macro-wave: each new region's first three tasks are one band easier than the previous region's last three.

### Banding and Targets
Merge has no fail state, so banding is measured in *latency*, *pressure*, and *skip*:
| Band | Definition | Median Time to Fill | Order Skip Rate | Board Pressure (median free cells at session end) |
| --- | --- | --- | --- | --- |
| Easy | 1–2 items, tiers ≤3, one chain | ≤1 session | <3% | ≥12 |
| Medium | 2–3 items, tiers 3–5, ≤2 chains | 1–2 sessions | 4–8% | 7–11 |
| Hard | 3–5 items, tiers 5–7, cross-chain | 2–4 sessions | ≤12% | 4–8 |
Alert thresholds (auto-flag to design): skip >15% on any authored order, p25 free cells <3 for two consecutive sessions, or order latency p90 >3 days.

### Pattern Introduction → Mastery → Mixing
| Pattern | Introduced | Mastery Window | First Mixed |
| --- | --- | --- | --- |
| Pair Farming (tap-merge rhythm) | Level 1 | L1–3 | L4 with two chains live |
| Crate Cracking (tier-3 merge adjacent to crate) | Level 3 | L3–5 | L9 (crate + cobweb cluster) |
| Chain Banking (holding mid-tiers for orders) | Level 4 | L4–8 | L11 two-chain orders |
| Bubble Triage (pop within 3 moves; park near free cells) | Level 6 | L6–9 | L13 bubbles during low-space |
| Web Adjacency (merge beside cobwebs to clean) | Level 9 | L9–12 | L16 webs on crate cells |
| Egg Patience (incubation timing) | Level 10 | L10–14 | L18 eggs + fair weekends |
| Generator Cycling (rotating charge pools) | Level 13 | L13–19 | L20 with level caps |
| Cross-Chain Tasks (Materials + Tools + Decor in one task) | Level 16 | L16–22 | Orchard region onward |
| Cap Breaking (merging generators to raise caps) | Level 20 | L20–28 | Hedge Maze economy |
| Parallel Boards (main + event board budgeting) | Level 15 | first two events | every event thereafter |

### Breathers, Skill-Checks, Showcases
- **Garden Party (breather):** after every region finale and every hard-band cluster, a 24-h order set of easy, high-reward requests ("The visitors brought cake"). Feels like a thank-you; resets board pressure.
- **June's Riddles (skill-check):** optional riddle orders from June's notebook ("Bring me the thing a Seed becomes twice" = a Bud) that quietly verify chain literacy before harder content unlocks; completion ≥70% gates the next region's hard band (else the game inserts an extra easy beat — invisible difficulty assist).
- **Showcases (region finales):** the last task of each region is deliberately grand (one tier-7+ item) so the finale merge and the restoration cinematic land together.

### Content Production at Scale
- **Authored:** region tasks (15–25 per region), story orders, riddles, event configs — 1 content designer + 1 narrative writer produce a region per 6 weeks.
- **Procedural:** everyday visitor orders generate from templates weighted by the player's discovered chains and current board census (the generator reads what the player owns and asks for things 1–2 merges away — Zeigarnik by construction). ~15–20 authored orders/week equivalent, mostly template-driven.
- **Validation:** sim bots play 10,000 sessions per config candidate overnight, reporting latency/pressure/skip distributions; any config breaching band targets returns to the designer with the trace. Weekly playtest panel (12 external players from the target demographic) validates *feel* — bots cannot smell frustration.

## 7. Retention System

### Daily Login Design
The 7-day cycle (table in Section 5) is deliberately modest — login rewards prime the session, they are not the reason to come. Day 7's Garden Chest + 15 gems makes the week's rhythm land on a satisfying beat. A parallel **June's Calendar** (monthly, 28 slots, no makeup pressure: miss a day and the calendar simply extends) tops the cycle with a monthly keepsake: an exclusive album-frame or estate ornament on slot 28.

### Weekly Arc
Monday: weekly quests reset (40 orders / 300 merges / 3 discoveries — sized to ~80% of an engaged week so completion is the norm). Wednesday: Meadow Market features a rare tier-5 item (coin sink spike). Friday–Sunday: event window (Moonlit Meadow biweekly; Harvest Fair monthly). Sunday evening: "Week in the Meadow" recap card — discoveries, orders, region progress, one June line — shareable as an image (Section 11).

### Streaks and Forgiveness
- Login streak counts to 7 and pays +10 energy (day 3), Brass Key (day 5), Garden Chest (day 7), then resets by design — capped streaks create rhythm without anxiety about a 90-day number.
- **Pressed Flowers:** earn 1 per completed week (hold max 3). A missed day is auto-repaired by a Pressed Flower with a gentle note ("We pressed yesterday between the pages for you"). No purchase can buy streak repair — forgiveness is earned, never sold.

### Missions and Quests
Three daily missions (reset 5 am local), always completable inside ~2 sessions, drawn from a rotation seeded by player state:
| Example Mission | Reward |
| --- | --- |
| Deliver 6 visitor orders | 20 Petals + 300 coins |
| Merge 40 times | 15 energy |
| Tap the Old Oak 10 times | Ladybug Charm |
| Pop 5 bubbles | 5 gems |
| Complete 1 estate task | 20 Petals + 5 gems |
Weekly quests (Section 5) carry the Petal spine of the Bloom Pass. Mission design rule: missions describe what the player was going to do anyway, then thank them for it — never chores off the play-path (no "spend 50 gems" missions, ever).

### Achievements — June's Almanac
Badges live in the Almanac beside the stats page; each pays 15 gems and a flavor line. Examples: *First Hundred Merges*; *Night Gardener* (complete a Firefly chain); *Patient Soul* (open 10 Mystery Eggs without speeding one); *Full Table* (fill all order slots in one session); *The Long Way* (reach tier 8 in any chain using only Basket spawns). No achievement references spending. Target: 60 badges at launch, +6 per month.

### Collections and Album
The Meadow Album (Section 2, Collection Psychology) is the retention keel: 12 chains × 9–10 tiers at launch, one new chain per month from LiveOps. Chain-page completion: 40 gems + pressed-flower frame + a matching estate ornament. Album totals feed a **Collector's Road** meta-track (every 10 discoveries = 1 Brass Key; every 25 = 25 gems) so even duplicate-heavy weeks advance something.

### Events Cadence (rhythm summary; full calendar in Section 9)
- Biweekly weekend: **Moonlit Meadow** (parallel board, Firefly chain — fresh discovery arc, zero main-board risk).
- Monthly, 4 days: **Harvest Fair** (order rush + bracketed leaderboard).
- Monthly, 1 day: **Butterfly Ball** (decor-order matinee; light, pretty, no leaderboard).
- Seasonal story events: **June's Birthday** (annual, 3 days), plus seasonal arcs (Section 9).
Cadence rule: never two simultaneous competitive events; story events pause fair scheduling.

### Bloom Pass (season structure)
28 days, 40 tiers, 100 Petals per tier; Petal flow ~150/day for an engaged free player (4,200/season vs. 4,000 needed — full clear is the norm, not the grind).
| Tier | Free Track | Premium ($5.99) |
| --- | --- | --- |
| 1 | 20 energy | Song Perch mini-board (3×4) + Songbird Egg |
| 10 | Garden Chest | Songbird tier-4 + 30 energy |
| 20 | 15 gems | Exclusive gazebo paint (estate decor) |
| 30 | Sun Shower | Songbird tier-6 + 40 gems |
| 40 | 25 gems + frame | Dawn Chorus (tier-8 finale) + animated album page |
The premium track's Songbird chain lives on its own Song Perch mini-board — parallel discovery without main-board cost. Buying mid-season grants all earned premium tiers retroactively. Pass exclusives enter the Golden Acorn pool two seasons later (stated in the pass UI).

### Comeback Flows
- **Lapsed 3 days:** one push (copy below) + gift basket at the gate: 30 energy, Ladybug Charm. Board untouched — the game says so ("We tidied nothing; it's exactly as you left it").
- **Lapsed 7 days:** Returning Gardener basket (60 energy, 10 gems) + optional assisted tidy: June's helpers offer to pot loose tier-1 items into the Tote — player approves item by item. Morning Dew doubled (20 free taps) for 3 days.
- **Lapsed 30 days:** Rekindle flow: a recap letter from June (story-so-far in her voice), 100 energy, 20 gems, and a "Where was I?" board overlay highlighting the nearest completable order and task. No guilt copy anywhere in the flow.

### Push Notifications (value-first, verbatim)
1. *"Your energy is full — the meadow kept your spot warm."* (energy refilled; sent only within the player's historical play hours)
2. *"Mrs. Bramble is still waiting on 1 Honey Jar — it's two merges away on your board."* (open order + board state confirms proximity)
3. *"Your Mystery Egg hatched overnight. Something small is peeping."* (incubation complete)
4. *"One merge stands between you and the Lantern chain's final silhouette."* (album state: tier 8 of 9 held on board)
5. *"A new letter from June is waiting at the Fountain Court."* (story beat unlocked, unread)
6. *"The fireflies are back tonight — the Moonlit Meadow opens at sunset."* (event start; only if the player joined a previous Moonlit Meadow or opted into event notices)
7. *"No hurry — but the roses you grew are still blooming, and there's a basket by the gate."* (3-day comeback)
**Policy:** max 1 push/day (2 during opted-into events); quiet hours 21:00–09:00 local, no exceptions; every push deep-links to the exact referenced state; category-level opt-outs (energy / orders / story / events) in one settings screen; any push category with <2% open rate for a player auto-mutes for them (remote-config tunable).

### Re-engagement Beyond Push
Monthly "Meadow Postcard" email (opt-in at level 20, never before): one screenshot-style render of the player's own estate, one stat, one sentence of June. App icon badge only for unread letters (opt-in). No retargeting ads against lapsed payers — winning back trust with pressure is a contradiction.

## 8. Monetization Plan

**Stance:** IAP-led (target ~70% IAP / ~30% ads at maturity), all advertising player-invited (rewarded only), and every purchase a purchase of *time or space, never truth or permission*. The tending mood is the product; monetization may never interrupt it.

### Rewarded Video (every placement, with its psychology)
| Placement | Offer | Cap | Psychology | Guardrail |
| --- | --- | --- | --- | --- |
| Energy top-up | +15 energy | 3/day | Continuation of intent: appears only at energy ≤10, when stopping feels premature | Never mid-drag; the "rest instead" dismiss is equally prominent; caps keep ads supplemental (≤45 energy/day) |
| Egg impatience | Open a Mystery Egg now | 3/day | Anticipation resolution — pays the curiosity gap early | Free 4-h incubation always shown first; RV never the default button |
| Order encore | Double one order's rewards | 2/day | Earned amplification lands on a completion high (peak-end) | Only offered on orders ≥200 coins; base reward already granted before the prompt |
| Fair spirit | +1 Fair Token | 1/day, fair days only | Competitive intent without pay-to-rank | Tokens from money don't exist; RV is the only extra entry |
Expected ads/DAU: 3–5 (all rewarded). US rewarded eCPM planning band $18–30; ad ARPDAU ~$0.10–0.13 at maturity.

### Interstitials: none, permanently
Deep-casual merge audiences monetize through IAP and invited video; the genre's LTV is built on 4–6 daily visits to a *calm place*. An interstitial after an order delivery would tax the exact moment (peak-end) that makes players return, trading cents of eCPM for points of D7. Competitor practice confirms the math: the IAP-led merge leaders run zero interstitials. This is a standing commitment, printed in the store description ("no forced ads"), and it is also our review-score insurance.

### Banners: none
Screen space is board space in portrait; a banner would compress the play field or the order rail, and this audience's banner yield is negligible against the mood cost. Never.

### Offer Wall: not at launch
Offer walls monetize a small segment while exposing a trust-sensitive 30–55 audience to third-party funnels we don't control (subscriptions, crypto apps, support disputes land on *our* reviews). Declined for launch. Revisit gate at month 9 only if ad ARPDAU underperforms plan two consecutive quarters, and then only with a first-party-vetted, gem-only wall behind an explicit opt-in.

### IAP Catalog
| SKU | Price (USD) | Contents | The Psychology of the Purchase | The Fairness Guardrail |
| --- | --- | --- | --- | --- |
| Starter Garden Bundle | $2.99 | 300 gems + 100 energy + Sun Shower + June's Locket (cosmetic) | A commitment ritual at the moment the game has proven itself (offered after first energy depletion on day 2+); anchor value | One-time; no countdown — persists 14 days; value vs. gem ladder (2.4×) printed on the sheet |
| Gem ladder | $1.99 / $4.99 / $9.99 / $19.99 / $49.99 / $99.99 | 110 / 300 / 650 / 1,400 / 3,750 / 8,000 gems | Declining unit price rewards planning, not impulse | "Per-100-gems" price printed on every SKU; no decoy tiers; no first-slot inflation |
| Energy refills | 12 → 24 → 40 gems | +100 energy | First-of-day cheap refill honors the daily ritual (declining guilt); later refills price in restraint | Spend-pacing notice at 3rd refill/day; RV alternative always visible |
| Chain-Completion Packs | $3.99–$7.99 | The exact listed items forming the *pair below* the player's next undiscovered tier (e.g., "Lantern Finisher": 2× tier-7 Lanterns' components) | Zeigarnik closure + goal gradient: finishing a months-long chain is a legitimate joy | Contents itemized; never contains the undiscovered tier itself (the reveal stays played, never bought); offered only at chain ≥ tier 6; max 1 pack per chain |
| Board expansions (South Bed / North Bed) | $4.99 each | +7 cells | Space is comfort; loss-aversion relief made honest | Both permanently earnable free via region completion — stated in bold on the purchase sheet |
| Bloom Pass | $5.99 / season | Premium track incl. Songbird chain + Song Perch board + decor | Endowed progress (free track pre-fills 30% by day 10); collection completion | Fully clearable at ~150 Petals/day casual pace; retroactive tier grant; exclusives return via Golden Acorn pool after 2 seasons (stated) |
| Quiet Meadow (No-Ads) | $6.99 | All RV placements become instant-claim buttons (same caps) | Sanctuary purchase: the rewards without the videos | Nothing is locked behind it; caps identical so the economy is unchanged; one-time forever |
| Weekend Baskets (rotating offers) | $4.99 / $9.99 | Themed value bundles (energy + gems + 1 booster) | Rhythm shoppers; genuine rotation scarcity | Each basket's return date shown on its card — no false "last chance" |

### Subscription / VIP: deferred, by design
No subscription at launch — the pass already serves the committed cohort, and stacking recurring asks erodes the trust ledger. Month 9 evaluation: "June's Conservatory" ($4.99/mo: daily 10 gems, a conservatory scene that fills with the player's completed chains, Quiet Meadow included) ships only if churn data shows a monetization-underserved loyal cohort, and only with pause-friendly billing copy.

### Anti-Dark-Pattern Commitments
1. No fake discounts — strike-through prices only against a SKU's genuine standing price history.
2. No countdown timers on any first-purchase or one-time offer; rotating offers show their return date.
3. No pay-to-progress walls disguised as difficulty: board pressure is tuned for free players; sim-bot free-path validation runs on every economy change.
4. No purchasable discoveries, ever — packs sell components, the reveal happens in play.
5. Spend-pacing awareness: notice at 3rd same-day gem purchase; monthly in-game spend summary in the receipt drawer.
6. No loot-box hard-currency gacha: Mystery Eggs and chests are earned containers with published odds and are never sold for money.
7. All limited exclusives return on a stated schedule; "exclusive" means *first*, not *never again*.
8. Refund path linked in-game; no win-back offers targeted at players who just refunded.
9. Nothing in the game references, targets, or prices against a player's spend history (no "whale detection" offers).

### Projected Revenue Mix (maturity, month 6 post-global)
IAP ~70% (pass 22%, gems/energy 26%, packs/expansions/bundles 17%, Quiet Meadow + starter 5%) / Rewarded ads ~30%. Blended ARPDAU target $0.40 (band $0.30–0.50); payer conversion 4.5% of MAU by D30 cohort (band 3.5–5.5%); repeat-purchase rate ≥55% of payers within 30 days of first purchase — the fairness architecture above is what makes the *second* purchase happen.

## 9. LiveOps Roadmap

### Weekly Cadence
- **Monday:** weekly quests reset; Meadow Market rotation 1; push-free day by policy (inbox card only).
- **Wednesday:** Market feature slot (rare tier-5 item); mid-week mission variant (one mission swaps to an event-teaser task).
- **Friday 15:00 local:** weekend window opens — Moonlit Meadow (alternating weeks) or a themed order weekend.
- **Sunday:** Week in the Meadow recap card; event boards close 24:00 local with a 2-h grace timer for mid-chain players (a Moonlit chain one merge from completion extends, once).

### Monthly Cadence
One Bloom Pass season (28 days) → 3-day quiet gap (no events; economy breathing room) → next season. Inside each season: two Moonlit Meadow weekends, one 4-day Harvest Fair (third week), one Butterfly Ball matinee (first Sunday), one new album chain, one region-pacing review. Monthly keepsake on June's Calendar slot 28.

### Recurring Named Events
- **Moonlit Meadow** (biweekly, Fri 15:00–Sun 24:00): a parallel 5×6 night board with its own Moonlight energy and the exclusive Firefly chain (Glimmer → Spark → Firefly → Firefly Jar → Lantern Swarm → Moon Beacon, 8 tiers). The genre's strongest pattern deployed on schedule: fresh board, fresh discovery arc, zero risk to the main board. Completion pays main-board rewards + a Moonlit album page.
- **Harvest Fair** (monthly, 4 days): order-rush on the main board — themed goods (Preserves, Bunting, Cider), Fair Tokens gate entry rounds, bracketed leaderboard of 50 similar-progress players. Top 1/3/10/25 win decor + gems; everyone who plays 3 rounds gets the fair's keepsake ornament.
- **Butterfly Ball** (monthly, 1 day): decor-order matinee; double Decor-chain spawn weights for the day; pure charm, no ranks.
- **June's Birthday** (annual, May, 3 days): story event — restore her old gazebo (12 generous tasks). Payoff: an animated memory scene, the permanent gazebo (daily 5-energy gift spot), and the year's most sentimental letter. No leaderboard, no exclusives pressure — attendance is the reward.

### Holiday Events (year mapped to the meadow)
| Event | Window | Format |
| --- | --- | --- |
| New Bloom | Jan 1–7 | Fresh-start order arc; album "year page"; double Morning Dew all week |
| Rose Post | Feb 12–16 | Valentine letters: deliver Rose-chain items to reunite two elderly pen pals (story mini-arc) |
| Seedling Swap | April, 5 days | Community event: trade duplicate discoveries for Rare Seed caches; global swap counter unlocks a valley-wide cosmetic bloom |
| Midsummer Glow | June solstice weekend | Extended Moonlit Meadow with a second concurrent chain (Glowmoth) — the year's biggest event |
| Mushroom Ring | October, 4 days | Foraging twist: fog-of-war cells on a woodland event board; Lantern chain items reveal cells |
| First Frost | Dec 18–28 | Frostbloom chain event + "warm the estate" tasks; snow dressing on all restored regions |

### Community Events
**The Great Pollination** (quarterly): every player's Wildflower-or-higher merges feed a global bloom meter; milestones shower all players with energy and a shared cosmetic (valley mural stages). Designed for this audience: collective, non-competitive, generous.

### Content Pipeline (who makes what, weekly)
| Content | Cadence | Owner |
| --- | --- | --- |
| New album chain (9–10 items, spawn tables, orders) | 1/month | 1 content designer + 1 item artist |
| Region (15–25 tasks + scene + letters) | 1 per 6 weeks | content designer + narrative writer + scene artist |
| Order templates & riddles | 15–20/week equivalent | content designer (template tools) |
| Event configs (boards, chains, rewards) | 2–3/month | LiveOps producer + designer |
| Letters & event copy | ~1,200 words/week | narrative writer |
All content ships data-side via the Gardener's Desk CMS (Section 15) — no client release needed for events, chains, orders, or economy values.

### Example 12-Week LiveOps Calendar (post-global season 1–3)
| Week | Weekend | Mid-week | Season / Notes |
| --- | --- | --- | --- |
| 1 | Moonlit Meadow #1 | Butterfly Ball (Sun) | Bloom Pass S1 opens (Songbird) |
| 2 | Themed orders: "Picnic Week" | Market rare: Honey Cake | New chain: Lantern II teaser |
| 3 | Harvest Fair #1 (Thu–Sun) | Fair missions | Pass midpoint check-in gift |
| 4 | Moonlit Meadow #2 | — | Pass S1 finale week; keepsake slot 28 |
| 5 | Quiet gap weekend (no event) | Economy review | 3-day gap; Pass S2 opens (Hummingbird chain) |
| 6 | Moonlit Meadow #3 | Butterfly Ball | New region drop: Orchard part 2 |
| 7 | Themed orders: "Tea in the Court" | Market rare: Teapot | Great Pollination begins (quarterly) |
| 8 | Harvest Fair #2 | Fair missions | New chain: Beehive |
| 9 | Moonlit Meadow #4 | — | Pass S2 finale; Pollination milestone 2 |
| 10 | Quiet gap weekend | Anti-inflation review | Pass S3 opens (Willow chain) |
| 11 | Moonlit Meadow #5 | Butterfly Ball | Mushroom Ring prep (if October) |
| 12 | Harvest Fair #3 | Fair missions | Quarter review: cohort LTV vs. plan |

### Future Expansion Hooks
The Manor's attic door (visible, locked, unremarked) seeds the year-2 arc; June's letters reference "the lake house" from month 4 onward; the Golden Acorn pool structurally absorbs any retired exclusive, keeping late joiners whole. Details in Section 18.

## 10. Meta Game

### Estate Restoration — the assigned meta
The estate is the reason the board matters. Merge outputs from three dedicated chains — **Materials** (Pebble → Stone Pile → Cut Stone → Flagstone → Garden Wall → Stone Arch → Fountain Core…), **Tools** (Rusty Nail → Hand Trowel → Pruning Shears → Garden Rake → Tool Rack → Craftsman's Bench…), and **Decor** (Twine → Ribbon → Paper Lantern → Lantern → Bunting → Garland Arch → Chandelier of Vines…) — are consumed by restoration tasks, region by region: **Rose Garden → Fountain Court → Greenhouse → Orchard → Hedge Maze → the Manor.**

| Region | Tasks | Consumes (typical tiers) | Completion Unlocks | Story Beat (letters from June) |
| --- | --- | --- | --- | --- |
| Rose Garden | 12 | Rose 2–4, Tools 2–3 | Old Oak generator; letters begin | Who June was; why the meadow waited |
| Fountain Court | 15 | Materials 3–5, Tools 3–4 | Stone Font generator (Materials source) | The drought years; grandfather's ladle |
| Greenhouse | 18 | Materials 4–6, Decor 3–5 | Seed Tray generator; 4th order slot; South Bed earnable | Her experiments; the midnight orchid |
| Orchard | 20 | Food 4–6, Tools 4–6 | Cider Press generator (deep Food chain) | Harvest festivals; the letter to her sister |
| Hedge Maze | 22 | Decor 5–7, Materials 5–6 | Topiary Cart generator; North Bed earnable | The maze's secret center; the proposal bench |
| The Manor | 25 | All chains 6–8 | June's Writing Desk (wildcard generator); seasonal dressing | The attic letters; why she left it to *you* |

### How the loop feeds it
Every restoration task is an order whose customer is the place itself. Tasks consume items (not currency), so the meta pulls directly on board strategy: a Fountain Court week is a Materials-heavy board; the player *feels* the estate through what they choose to grow. Task completion pays XP, coins, Petals, and story progress; region completion pays a generator — the meta's rewards flow straight back into the core loop's capacity. This circularity (board → estate → better board) is the design's flywheel.

### Collection and completion structure
Regions are permanent, revisitable painted scenes; a Scenes gallery tracks 6/6 regions, each with a 3-photo "before / during / after" memory strip and its letter bound into June's collected correspondence (re-readable). Post-completion, each region accepts seasonal dressing (earned, cosmetic). Estate completion percentage sits beside album percentage as the game's two long numbers.

### Why it multiplies retention for this audience
The board satisfies minutes; the estate justifies months. For a 30–55 nurture-motivated audience, "I restored her greenhouse" is a story they tell friends — the meta converts play into narrative memory and place-attachment, which is why region-completion weeks show the strongest D30 cohort lift in genre benchmarks. It also aims the Zeigarnik effect at a horizon: there is always a region 60% healed.

### Optionality (protecting the core-loop purist)
Estate tasks never expire; story can be read later from the bound letters; orders and album progress never require estate progress; only capacity unlocks (generators, order slot, earnable expansions) flow from regions — a board-only player misses breadth, never access. The estate tab carries no badge nags; June's seal appears only when a *new* letter exists.

## 11. Social Features

Phase 1 (launch) — asymmetric warmth, zero confrontation:
- **Shareable moments:** the Week in the Meadow recap card and every first-discovery album card export as postcard images (item art + "First grown by [name]" + soft frame). This is the organic-growth engine: discovery pride travels to family group chats; each card carries a small install QR. Target: ≥4% of WAU sharing monthly.
- **Harvest Fair leaderboard:** brackets of 50 similar-progress players (matched on level band and fair history, refreshed per fair). No global boards — a top-10 finish must feel reachable. Rewards Section 9; ranks decay only within the fair, never between fairs.
- **Gift baskets:** send 5 energy to up to 5 friends/day (code or contact link); receiving is over-cap safe. Gifting costs the sender nothing — generosity with no tax.
- **Estate visits:** friends' estates are visitable as read-only scenes; visitors can "leave a ladybug" (a kudos that grants both parties 5 coins, capped 10/day). No rating, no comparison scores.
- **Ghost/async competition:** the fair *is* asynchronous; no real-time PvP ever — confrontation is off-brand for this audience.

Phase 2 (month 3+):
- **Garden Circles:** 20-member co-op clubs; shared "Village Fete" order pools (everyone's deliveries fill one big festival board) with all-or-nothing generous rewards; preset-phrase chat plus curated emotes (safety-first for an audience that dislikes open chat).
- **The Great Pollination** (Section 9) as the recurring community beat; circle-level milestones added in month 5.
- **Circle gifting upgrade:** one Sun Shower sendable per member per week.

Justification: this genre's audience demonstrably uses gifting, visiting, and cooperative goals, and largely ignores competitive chat systems. Social budget goes where the warmth is.

## 12. Visual Direction

### Art Style
Storybook meadow warmth: hand-painted watercolor texture over soft, confident outlines; every item designed "plump" — rounded silhouettes, slight top-heaviness, a highlight like morning dew — so each tier begs to be touched. Touchstones (described, not copied): mid-century children's picture-book botanical plates; a naturalist's pressed-flower journal with handwritten margins; late-afternoon light through an orchard, drawn rather than rendered. Item reads must survive 84×84 px cells: one silhouette idea per item, tier kinship shown through shared hue family + growing ornament (the Rose chain is always rose-pink; tiers add leaves, then structure, then light).

### Camera and Lighting
Fixed orthographic portrait board (7×9) filling the lower 70% of screen; order rail above; no camera movement during play. Estate scenes are layered parallax paintings; region completion triggers the game's only camera flourish — a slow crane-up as the bloom timelapse heals the region. Lighting is painted, not computed: a global warmth tint follows local time of day (dawn gold, noon clear, dusk lavender), and board vignette brightens as free cells increase (tidiness literally lightens the table).

### Animation Principles and Juice Policy
- Input-driven animation completes fast: drag pickup 60 ms lift + soft shadow; merge resolve 240 ms (pull-together 90 ms, bloom 150 ms); spawn landing squash 120 ms.
- Anticipation before payoff everywhere (basket rustle, egg wobble, pre-merge glow) — reward prediction is an animation budget line.
- Particles are tiered: common merges get 6–10 petal motes; discoveries get the full ritual; board-wide sparkle ripple is *reserved* for first-time max-tier merges and region completions so it never inflates away.
- Nothing loops loudly at idle: the board at rest is calm (gentle item breathing at 0.5 Hz, wind sway on grass edges).

### Feedback Hierarchy (every tap answers within 100 ms)
| Input | ≤100 ms response |
| --- | --- |
| Generator tap | Rustle + item pop + energy tick + charge pip drain |
| Drag start | Item lifts, shadow drops, legal twins shimmer faintly |
| Hover over twin | Both pulse warm + rising two-note hum (the promise) |
| Release on twin | Merge bloom + chime one pitch step higher per tier |
| Invalid drop | Soft settle-back, no sound of failure — the item just sits down |

### Engineered Satisfying Moments
1. **First-time max-tier merge (the signature):** board dims 40%, the new item blooms with light and scale-settles, a three-second fanfare, its album card flips over and slots in with a felt "snap," then a board-wide sparkle ripple thanks every item on the table.
2. **Region completion:** crane shot + bloom timelapse as color floods the painted scene; June's letter seal appears as the camera settles.
3. **Mystery Egg hatch:** three-stage crack across incubation, then a tiny burst and a peeping reveal.
4. **Order delivery:** the card stamps "Delivered" with a wax-press thunk; the visitor waves from the meadow edge.
5. **Garden Chest:** creak, then contents arranged on a cloth — presented, not exploded.
6. **Morning Dew:** first open of the day, the whole board glints once, left to right.

### Color Palette (hex families)
Honey #E9B44C / #F2CE83; Sage #8FAE8B / #6E9070; Lavender #B9A7D9 / #8E7CC3; Cream #F7F1E1 / #FFFBF0; Bark #6B4F3A / #8A6A4F; Rose #D98BA3 / #C06C8B. Rule: Cream grounds, Honey rewards, Sage lives on the board, Lavender marks night and events, Rose is the story's accent. Saturation ceilings keep long sessions restful; pure white and pure black never ship.

### UI Style and UX Principles
Pressed-flower stationery: paper-textured cards with stitched borders, wax-seal buttons for story, hand-serif headers with rounded-sans body text. Principles: board first (UI retreats to edges), one primary action per screen, no modal interrupts during drag, every currency change animates from its source to its counter (traceability), and celebration never blocks input for more than 1.5 s (skippable after 0.6 s).

## 13. Audio Design

### Music Strategy
A lullaby-folk suite (guitar, celesta, soft strings, occasional hummed voice) in three intensity stems mixed by board state: Rest (≤40% cells occupied), Tend (41–75%), and Gather (>75% — warmer, slightly fuller, never anxious). Event boards get their own keys: Moonlit Meadow in a hushed nocturne with music-box firefly bells; Harvest Fair adds a light fiddle. Tracks rotate a 24-minute cycle to survive 4–6 daily sessions without wear.

### Ambient Layer
Diegetic meadow: birdsong, leaf wind, distant bees, an occasional wood pigeon. Systemic touch: birdsong density follows board tidiness — a cluttered board thins the birds; a freshly tidied board brings them back. Time-of-day ambience matches the lighting tint (dawn chorus before 9 am; crickets after dusk).

### ASMR Layer (the merge verb)
The core verb is tactile: item pickup is a felt-soft lift; the merge lands as a paper-soft "tuck" plus a pentatonic chime that climbs one step per tier (tier 9 completes the octave — the chain's melody resolves). Generators are hand-distinct: wicker rustle (Basket), toolbox clink (Toolbox), deep leaf-shiver (Old Oak). Bubbles pop with a dandelion "pff." Haptics mirror audio at low intensity (light tick on merge, soft double on discovery), with a settings toggle.

### Reward Sound Tiering (variable-reward audio)
Common merge: chime. Uncommon spawn (dew shimmer): chime + tiny bell halo. Discovery: the full fanfare (harp roll into the album snap). Chain page complete: short choral "ah" — used nowhere else. Region completion: the suite's main theme, full arrangement, once. Scarcity of the top sounds is enforced in the audio spec: the rarest sounds may not be reused by LiveOps content.

### Failure and Loss Sounds
There are no failure stingers. A bubble drifting away is a soft sigh and a receding chime — regret shaped as wistfulness, never punishment. Invalid drops are silent settles. Energy reaching zero is the "meadow settles" cue: ambience swells gently as music bows out — an ending, not a wall.

### Session Emotional Arc (Peak-End in audio)
Open: Morning Dew glint + dawn chorus (arrival). Middle: stems breathe with board pressure; discoveries punctuate. End: last order's stamp lands with a warm cadence; "meadow settles" plays the player out. The final 10 seconds of every session are mixed to be the softest and warmest — the memory we leave is calm.

### Mix Policy
Music, ambience, SFX, and haptics on independent sliders; music-off players receive 100% of feedback through SFX (no information lives only in music). Mobile loudness normalized to −16 LUFS integrated; celebration peaks ceiling −3 dB; no audio ducking longer than 800 ms; everything mixed for phone speakers first, earbuds second.

## 14. UX Design

### Menu Map
```
Board (home)
 |- Order Rail (top): 3-4 visitor cards + active estate task chip
 |- Generators + items (the 7x9 table)
 |- Bottom bar: Estate | Album | Board (center, home) | Events | Market
 |- Top corners: Energy pill (left) | Coins/Gems (right) -> Wallet drawer
 |- June's seal (appears only with an unread letter) -> Letters
Estate -> Region scenes -> Task lists -> Scenes gallery / bound letters
Album -> Chain pages -> Card detail -> Collector's Road
Events -> Active event board / calendar with return dates
Market -> Meadow Market | Bloom Pass | Offers (one screen, no nesting)
Settings -> Audio/haptics | Notifications by category | Accessibility | Receipts/spend summary | Quiet Meadow status
```

### Navigation Model (one-thumb)
Portrait, right-or-left-thumb symmetrical: the board occupies the thumb's natural arc; all five bottom-bar targets sit in the reach zone (≥64 px targets, 8 px spacing). Order cards are tappable but never draggable (no accidental order interactions during item drags). Back is always the same top-left glyph; the board is always one tap from anywhere. No screen is deeper than 3 levels.

### Tutorial Flow (screen-by-screen, show-don't-tell)
1. Meadow fades in; the Garden Basket glows. Hand cue taps it twice → two Seeds pop out. (No text.)
2. Hand cue drags Seed onto Seed → first merge, Sprout. Text: "They grow when they meet." (6 words)
3. Two more taps, one unguided merge → Bud → **first discovery ritual** plays (~55 s in).
4. Mrs. Bramble's order card slides in asking 1 Sprout. Drag-to-card delivery → stamp, coins. Skip option appears from here for genre veterans (holding ≥1 prior merge-game install signal or tapping "I've gardened before").
5. Estate map unfurls: five mist-covered regions + the lit Rose Garden. Tap task 1 (pre-filled 1/3, endowed).
6. Board return; Toolbox delivered by wheelbarrow (level 4 unlock moment folded into tutorial pacing).
7. Task 1 completes → mini bloom timelapse → June's envelope drifts down; letter 1 (4 sentences) + 20 gems.
8. Free play begins; contextual coach marks (bubble at level 6, cobweb at 9, egg at 10) each teach once, on first encounter, never again.
Time-to-first-win (task 1 + letter): under 8 minutes. Tutorial completion target ≥94%; every beat instrumented (Section 16).

### Accessibility
- Colorblind-safe by construction: chain identity is never color-alone — every chain has a distinct silhouette family and a corner glyph (rose, hammer, ribbon...) on each item; a high-contrast item-outline toggle ships at launch.
- Font scaling to 130% without layout breaks; all copy in a rounded sans ≥14 pt equivalent.
- Haptics toggle; reduced-motion mode (disables sparkle ripple, crane shot becomes crossfade, board sway off); flash-free celebrations (no full-screen white frames).
- Full play without sound (Section 13 mix policy); switch-access-friendly: every drag has a tap-tap alternative (tap item, tap destination).

### Short-Session Support (<3 minutes is a complete visit)
Morning Dew (10 free taps) + one order delivery + the session recap card form a complete, satisfying unit in ~2.5 minutes. The game auto-saves per action; closing mid-drag simply returns the item. Push deep-links land within one tap of the referenced state.

### Long-Session Support (no fatigue walls)
Energy shapes long sessions naturally (a 100-energy sit ≈ 15–20 min with deliveries); when energy ends, the board remains fully interactive for merging, tidying, album browsing, and estate reading — the game never locks the door, it just stops serving new spawns. No forced breaks, no "come back later" modals.

### Offline Support (exact behaviors)
Offline: full board play, merging, order delivery against local state, energy regen, mission progress, letters re-reading — everything except Market purchases, event boards, leaderboards, gifting, and RV. On reconnect: client syncs a signed action log; server validates economy deltas. Conflict resolution: purchases and gem balances are server-authoritative; board/album/task state resolves to the device with the later action-log head; a true fork (two devices played offline) keeps the branch with more recorded actions and mails the other branch's earned currencies to the inbox — progress is never silently lost, and IAP is never rolled back.

## 15. Technical Scope

### Engine and Rationale
Unity 2022 LTS (upgrade path to Unity 6 LTS in year 2), URP 2D. Rationale: the series-default engine fits — mature 2D toolchain, Addressables for monthly content chains, proven battery behavior for long-tail casual, and hiring liquidity for a 14-person team. Alternatives considered: Godot 4 (attractive licensing; rejected for Addressables-equivalent maturity and LiveOps tooling), native (rejected: two codebases for a data-driven game).

### Client Architecture
Deterministic **BoardSim** core (pure C#, no engine references): board state, spawn tables, merge rules, complication logic — unit-tested, seedable, and reused verbatim by the difficulty sim bots (Section 6) and the server validator. Presentation layer (Unity) renders BoardSim events; UI via MVVM with a lightweight signal bus. All content — chains, items, spawn tables, orders, tasks, events, economy values — is data (ScriptableObjects baked to JSON, delivered via Addressables + remote catalog), so LiveOps ships without client releases.

### Data Structure Sketch (key models)
- `Item { chain_id, tier, state: normal|bubbled(moves_left)|cobwebbed|incubating(ends_at), origin }`
- `BoardCell { x, y, lock: none|crate|expansion_slot, item_ref }`
- `Generator { gen_id, level, cap_level, charges, charge_max, recharge_rate, spawn_table_id }`
- `Order { order_id, kind: visitor|story|riddle|fair, requests[{chain_id, tier, count}], rewards[], expiry: none|event }`
- `RegionTask { region_id, task_id, consumes[], rewards[], state }`
- `Wallet { coins, gems, energy(+overcap), petals, keys, tokens[], boosters[] }`
- `AlbumEntry { chain_id, tier, discovered_at, first_on_board }` ; `LetterState`, `PassState`, `StreakState`
Cloud save: full state <96 KB compressed; autosaved per action locally, uploaded on significant events + every 60 s.

### Backend, Analytics, LiveOps Tooling
- Backend: managed BaaS (receipt validation, cloud save, inbox/gifting, fair brackets, community counters) + a thin custom service for the action-log validator. No realtime infrastructure needed (no synchronous play).
- Analytics: Firebase (ops + crash), Amplitude (product analytics + cohorts), Adjust (MMP/UA attribution). Single client event pipe with schema registry (Section 16).
- Remote config & flags: Firebase Remote Config for values; feature flags gate every new system (kill-switch per feature); A/B assignment via Amplitude Experiment.
- **Gardener's Desk** (internal CMS): event scheduler (calendar UI writing signed event configs), chain/order/task editors with instant sim-bot validation runs, economy dashboard with the Section 5 alert thresholds, and push-composer with policy linting (blocks quiet-hours sends and >1/day scheduling).

### Performance Targets
| Target | Value |
| --- | --- |
| Min spec | Android 8.0, 3 GB RAM (Helio G35-class); iPhone 8 |
| Frame rate | 60 fps mid-tier and up; locked 30 fps floor on min spec |
| Initial download | ≤140 MB (first region + 6 chains); balance via Addressables |
| Cold start → interactive board | ≤6 s on mid-tier; ≤9 s min spec |
| Battery | ≤7% drain per 30 min screen-on, median device |
| Thermal | Governor drops particle tiers + fps cap to 30 before device throttles |
| Crash-free sessions | ≥99.6% |

### Team Size
14 at launch scale: 1 producer, 1 game director/designer, 1 economy designer, 1 content designer, 1 narrative writer, 3 engineers (2 client, 1 backend/tools), 2 item/scene artists, 1 UI artist, 1 animator/VFX, 0.5 audio (contract), 1 QA, 0.5 data analyst (shared) — plus UA/marketing seat outside the pod.

## 16. Analytics Plan

### Event Taxonomy (snake_case; client pipe with schema registry)
| Event | Key Parameters |
| --- | --- |
| session_start / session_end | session_len_s, energy_start/end, free_cells_end, merges, orders_done |
| ftue_step | step_id (1–8), elapsed_s, skipped |
| merge_complete | chain_id, tier, first_discovery, board_free_cells |
| generator_tap | gen_id, gen_level, energy_cost, drop_id, rare_flag, charges_left |
| order_complete / order_skip | order_id, kind, items[], reward_coins, latency_min |
| task_complete | region_id, task_id, consumes[] |
| region_complete | region_id, days_since_start |
| album_discovery | chain_id, tier, chain_page_pct |
| egg_open | speed_source: wait|rv|gems |
| bubble_result | popped|drifted|rescued |
| energy_depleted | session_min_at_depletion, refill_offer_shown |
| energy_refill | source: regen|rv|gems_12|gems_24|gems_40|reward |
| rv_watch | placement, completed |
| iap_purchase | sku, usd, first_purchase_flag, seconds_since_offer_view |
| event_join / event_complete | event_id, chain_pct |
| push_open | category, minutes_since_send |

### Funnels
1. **Install → habit:** install → ftue_step 1..8 → first discovery → first order → first task → session 2 same day → D1 return. Every step has an owner and an alert threshold (any step-to-step drop >8% pages design).
2. **Order funnel:** order_shown → first item delivered → completed vs. skipped, segmented by band (Section 6 targets: skip <6% overall).
3. **Monetization funnel:** energy_depleted → refill_offer_shown → rv_watch | gem refill | session end; and offer_view → iap_purchase (by SKU), with seconds_since_offer_view distributions to verify no pressure-buying pattern (median should be minutes, not seconds).

### KPI Table (deep-casual merge benchmarks)
| KPI | Band (genre) | Launch Target |
| --- | --- | --- |
| Tutorial completion | 90–96% | ≥94% |
| Time-to-first-merge | <40 s | <25 s |
| D1 retention | 47–53% | 50% |
| D7 retention | 20–25% | 22% |
| D30 retention | 10–13% | 11% |
| D90 retention | 7–10% | ≥8% (the real target — merge LTV lives in the long tail) |
| Sessions/day | 4–6 | 5 |
| Avg session length | 8–12 min | 10 min |
| Ads/DAU (all rewarded) | 3–5 | 4 |
| Payer conversion (D30 cohort) | 3.5–5.5% | 4.5% |
| ARPDAU (blended, maturity) | $0.30–0.50 | $0.40 |
| Order skip rate | <8% | <6% |
| Push opt-out (30-day) | <10% | <8% |
| Crash-free sessions | ≥99.5% | ≥99.6% |

### Difficulty Drop-Off Monitoring
Board pressure percentiles (free_cells at session_end) by level band, order latency p90, bubble drift rate (>25% drifted = pressure too high), task stall detection (task started, zero progress 3 days → cohort flagged, content review), and churn-adjacent signatures (two consecutive sessions <3 min with board >85% full triggers the frustration dashboard). The Section 6 alert thresholds page the content designer automatically via Gardener's Desk.

### Cohort and LTV Methodology
Weekly install cohorts tracked to D180; pLTV model at D3 using early signals (discoveries count, orders completed, RV engagement, session count, ftue speed) — model choice validated against D90 actuals quarterly. Payback window for UA: D120 on broad campaigns, D180 on high-value lookalikes. LTV composition reported as IAP/ads split per cohort so the 70/30 mix is monitored, not assumed.

## 17. A/B Testing Ideas

All tests ship via Amplitude Experiment with minimum 14-day windows (deep-casual KPIs move slowly), 95% confidence, and pre-registered guardrails. Never test pricing on existing payers' visible SKUs; price tests run geo-split on new cohorts only.

1. **Energy regen 120 s vs. 105 s.** If we quicken regen, sessions/day rises ≥0.4 because return cues arrive inside more natural day-gaps (habit loop tightens). Guardrails: avg session length (−10% max), energy-refill revenue (−15% max), D7 must not fall.
2. **First-of-day refill 12 vs. 8 gems.** If cheaper, daily refill adoption +25% because the "first is kind" frame lowers guilt (declining-guilt pricing). Guardrails: net ARPDAU flat-or-up, spend-pacing notices per payer not increasing.
3. **RV energy +15 vs. +20.** If richer, ads/DAU +0.5 because the continuation offer beats stopping more often. Guardrails: gem-refill cannibalization <10%, session-end sentiment (recap card rating) stable.
4. **June's first letter at tutorial beat 7 vs. delayed to session 2.** If early, D1 +2 pts because the story hook lands inside the peak-end of session 1. Guardrails: tutorial completion ≥94%, time-to-first-merge unchanged.
5. **Endowed rare (dew-shimmer Bud) on starting board vs. none.** If present, D1 +1.5 pts via endowed progress and earlier album pull. Guardrails: week-1 economy inflation zero (it's one item), ftue step drops unchanged.
6. **Bubble timer 3 vs. 5 moves.** If longer, D3 frustration-churn −0.8 pts because triage pressure eases for novices. Guardrails: bubble engagement (pop rate) stays >70%, gem rescue revenue may fall ≤20%.
7. **Visible silhouette count 8 vs. 14.** If more silhouettes, merges/session +6% because the curiosity surface widens (more open questions). Guardrails: album page completion rate not down, new-player overwhelm (D1) not down.
8. **Order generator weighting "1–2 merges away" +15%.** If orders sit closer to board state, order latency p50 −20% and D7 +1 pt via goal gradient. Guardrails: coin faucet within ±10% of plan, skip rate not rising (too-easy boredom check: sessions/day stable).
9. **Bloom Pass 40 vs. 50 tiers at same price and total reward value.** If 50, pass completion −8 pts but perceived value +; hypothesis: 40 wins renewals because completion is the renewal driver (completion bias). Guardrails: free-track value identical, petal pinch complaints (support tags) flat.
10. **Reward-prediction holdout: hover glow + hum disabled for 2%.** Expect merges/session −4 to −8% — this measures the anticipation layer's load-bearing weight. Guardrails: time-boxed 14 days, auto-re-enable, excluded from monetization tests.
11. **Chain-Completion Pack trigger at chain tier ≥6 vs. ≥7.** If earlier, pack conversion +30% but hypothesis-risk: discovery satisfaction dilutes. Guardrails: organic chain completion rate stable, "relaxing/cozy" review-term share stable — if either dips, later trigger wins regardless of revenue.
12. **D7 comeback basket 60 vs. 100 energy.** If richer, 7-day resurrection +12% because the returning session reaches a discovery before energy ends. Guardrails: intentional-lapse pattern (players farming comeback gifts) <2% of WAU, D1-after-return equal or better.

## 18. Expansion Ideas

### Next 3 Months (post-global)
1. **Monthly chains on rhythm** — Beehive, Willow, and Tea Table chains (art + spawn tables + orders), each landing with its album page and a Butterfly Ball tie-in.
2. **Garden Circles (social phase 2)** — 20-member co-op clubs with Village Fete shared order pools (designed in Section 11; ships month 3).
3. **Tote slot 6 + quick-deliver** — deliver an order directly from the Tote; QoL that respects mastered players' time.
4. **Field Notes** — one-line June lore on every album card back, plus album search/filter for 100+ card collections.
5. **Mystery Nest** — a pity-adjacent collection: every 10th egg is a choice-of-three; keeps Old Oak variance exciting without frustration.

### Months 4–6
6. **Seasonal region dressing sets** — spring/summer/autumn/winter looks for each restored region, earned via seasonal events (retention for completed-estate players).
7. **June's Commissions** — prestige order tier for Expert players: multi-day, cross-chain masterworks with album-frame rewards and a Commissions ledger.
8. **The Window Box** — a permanent 3×3 side board for the Food chain unlocked at Orchard completion; parallel-board budgeting becomes a daily skill (validated by event-board telemetry first).
9. **Estate photo mode** — framed, filtered estate postcards with the player's name in June's hand; upgrade to the sharing engine.
10. **June's Conservatory subscription** — the month-9 evaluation from Section 8, shipped only if the loyalty-cohort data supports it.
11. **Cosmetic decor packs ($1.99–$4.99)** — pure-cosmetic estate ornaments (no stats, no space); ethical monetization breadth for the decoration-motivated.

### Months 7–12
12. **The Attic arc** — year-2 narrative: the Manor's locked attic opens; memory-object chains (Music Box, Photograph, Letter Bundle) restore *interior* scenes.
13. **The Lake House** — a second estate map with its own region chain and a two-generation story (June's sister), reusing the full restoration framework.
14. **Bram the cat** — June's cat wanders the board, naps on items, and occasionally bats a free spawn onto the table; pure charm with one systemic gift/day.
15. **Voiced letters** — optional audio narration of June's letters (accessibility + intimacy multiplier).
16. **Aurora Meadow** — winter-night evolution of Moonlit Meadow with a two-chain event board (Frostbloom + Aurora Moth) for event veterans.
17. **Tablet & foldable layout** — board scales to 8×10 rendering (same logical board, larger touch targets); no gameplay divergence.
18. **Assist mode** — optional auto-suggest highlighting one legal merge after 20 s idle; accessibility-first, off by default.

## 19. Risks

| Risk | Why It Could Kill the Game | Early-Warning Metric | Prevention / Mitigation |
| --- | --- | --- | --- |
| Early board-lock frustration (player frustration) | Novices fill the board with unmergeables by day 2; the core "tidying feels good" loop inverts into stress and uninstall | p25 free_cells <3 at session_end in levels 4–10; D3 dip | Complication suppression under 6 free cells; Tote at level 8; assisted-tidy in comeback flows; sim-bot free-path validation on every content change |
| Mid-game difficulty spike (Materials wall) | Fountain Court's Materials demand outpaces Stone spawn rates; latency balloons, D14 churns | Task stall flags on region 2; order latency p90 >3 days | Spawn-table tuning via remote config; Garden Party breathers auto-insert after hard clusters; June's Riddles gate verifies literacy before hard bands |
| Rewarded-ad fatigue | RV completion rates decay; the 30% ads leg of revenue erodes and energy pinch sharpens | RV completion <85%; ads/DAU trending <2.5 | Caps keep RV scarce by design (max 9/day across placements); placement rotation; Quiet Meadow converts fatigued watchers to payers |
| Content exhaustion (the D90 risk) | Expert players out-consume the pipeline: album done, estate done, events repetitive — the long tail that funds the genre evaporates | Expert-band sessions/day <3; album completion cohort D90 <8% | 1 chain/month + 1 region/6 weeks pipeline staffed from launch; procedural orders scale infinitely; seasonal dressing + Commissions for completed-estate players |
| Economy imbalance (inflation) | Stacked event generosity + pass rewards outpace sinks; market stops tempting, gems stop mattering, monetization flattens | Median Expert wallet >60 days of sink demand; refill purchases per payer trending down | Sealed event economies; play-gem cap 25/day; quarterly sink reviews with new cosmetic lines; reward bands not multipliers |
| UA cost for the 30–55 audience | CPI for older female casual audiences climbs past $4 and payback misses D120; growth stalls regardless of product quality | Blended CPI >$3.50 for 3 weeks; creative CTR decay >30% | Discovery-ritual and restoration-timelapse creative library (the game demos beautifully); shareable postcards as organic engine; D3 pLTV bidding; payback discipline in Section 20 gates |
| Discovery habituation (sensory) | The 40th discovery ritual lands flat; the core dopamine architecture quietly stops working | Merges/session flat while discoveries/session declines; celebration skip rate >60% | Reserved top-tier effects (ripple never inflates); ritual variants per chain family; event chains refresh novelty; A/B #10 monitors anticipation-layer weight |
| Incumbent saturation | Mystery-flavored merge leaders own the store shelf; we read as "another merge game" and CVR starves | Store page CVR <25% vs. genre 30–35%; brand search flat | Differentiation is the botanical-family-history fantasy — store creative leads with June's letters + bloom timelapse, not the board; seasonal store refresh cadence |
| Story production bottleneck | Letters are a retention multiplier but one writer is a single point of failure; quality dips read as broken promises to Storykeepers | Letter-read completion <70%; region-completion D30 lift shrinking | Letter bible + voice guide from pre-production; 2-region narrative buffer maintained; freelance bench onboarded by month 3 |
| Push-cue erosion | OS-level notification fatigue mutes the energy-refill habit cue; sessions/day slips a full point | Push opt-out >10%; open rate <6%; sessions/day <4 | Category opt-outs and auto-muting protect permission; badge + widget (day-2 energy widget) as secondary cues; Morning Dew anchors a clock-based habit independent of push |

## 20. Production Roadmap

| Phase | Duration | Team | Goals | Exit Criteria |
| --- | --- | --- | --- | --- |
| Pre-production | 8 weeks | 5 (director, economy, eng ×2, artist) | Merge-feel prototype spec; economy sim v1; art bible (item plumpness standard, palette); letter bible | Greenlight deck: BoardSim deterministic core running; 3 chains on paper with spawn math; art target approved |
| Prototype | 6 weeks | 6 | The 90-second loop feels compulsively tactile; discovery ritual v1; energy cadence in place | 30-person guerrilla test: ≥70% "one more tap" continuation rate; merge feedback <100 ms verified on min spec |
| Vertical Slice | 10 weeks | 9 | Tutorial → Rose Garden complete with final art/audio; album with silhouettes; first letter; order generator v1 | Slice D1 proxy (48-h testflight cohort) ≥45%; tutorial completion ≥90%; discovery ritual tests ≥4.5/5 delight score |
| Alpha | 12 weeks | 12 | All systems: 4 regions, events framework, Moonlit Meadow, pass, chests, monetization surfaces, Gardener's Desk v1 | Feature-complete; sim bots pass economy bands; internal 2-week playthrough hits section-6 pressure targets; crash-free ≥99% |
| Beta | 8 weeks | 14 | Polish, performance (min-spec pass), LiveOps rehearsal (2 full event cycles run internally), store assets | Perf table (Section 15) green; content pipeline proves 1-chain-month cadence; cloud save + offline fork tests pass |
| Soft Launch | 12–16 weeks | 14 | PH → CA/AU/NZ → Nordics ladder; 3+ KPI iterations; UA creative library (20 concepts); pricing geo-tests | KPI gates below |
| Global Launch | 4 weeks ramp | 14 + UA seat | Featuring push, localized 8 languages, Day-1 LiveOps calendar live (Season 1 + first Moonlit weekend) | Stability ≥99.6% crash-free at 10× soft-launch DAU; support SLA <24 h |
| Post-Launch LiveOps | Ongoing | 14 stable | Section 9 cadence; quarterly economy reviews; expansion ladder (Section 18) | Month-6: ARPDAU ≥$0.35, D90 ≥8%, payback ≤D120 on broad UA |

### Soft-Launch KPI Gates (kill / iterate / scale)
- **Kill** (after 3 genuine iteration cycles): D1 <42%, or D30 <7%, or tutorial completion <88% and unresponsive to redesign, or blended CPI >$4.50 with D120 predicted ROAS <70%.
- **Iterate:** D1 42–47%, D7 17–20%, D30 8–10% — ship one systemic change per cycle (not five), re-measure 14 days.
- **Scale to global:** D1 ≥48%, D7 ≥20%, D30 ≥10%, tutorial ≥93%, sessions/day ≥4, CPI ≤$3.50 on broad audiences, D120 predicted ROAS ≥100%, crash-free ≥99.5%, and the LiveOps team has run 2 live events in soft launch without a client hotfix.

### Total
Roughly **14–15 months** from pre-production to global launch, team ramping 5 → 14, with the LiveOps pipeline (the true product of a merge game) staffed and rehearsed before a single global install is bought. The meadow opens when it can keep growing.
