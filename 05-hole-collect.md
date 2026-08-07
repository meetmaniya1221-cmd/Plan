# Hungry Hole — Game Design Document

*A comedic power-fantasy hole-collect game: drag a ravenous hole through toy-box dioramas, swallow everything from traffic cones to container ships, and fill a Museum of Swallowed Things with the absurd treasures you find.*

| Field | Value |
|---|---|
| Working Title | Hungry Hole |
| Genre | Hybrid-casual action-puzzle (hole-collect, level-based) |
| Platform | iOS / Android |
| Orientation | Portrait (one-thumb) |
| Business Model | Free-to-play: rewarded + interstitial ads, cosmetic IAP, season pass |
| Target Avg. Session | 6–10 minutes, 4–6 sessions/day |
| Document Version | 1.0 |
| Date | August 2026 |

---

## 1. Game Overview

### Core Idea
Hungry Hole is the fantasy of appetite without consequence. The player is a hole — a polite, bottomless void with googly eyes if they want them — dragged with one thumb across dense, hand-built toy dioramas: a candy-colored suburb, a shopping mall, a working harbor, a funfair, a deep-sea trench, a space station. Anything smaller than the hole falls in with a physicalized, comedic gulp. Every swallow feeds a growth meter; at thresholds the hole pops up a size tier (S → M → L → XL → COLOSSAL), the camera pulls back, the bass in the mix drops an octave, and objects that were scenery thirty seconds ago become food. Each level ends with a boss object — a water tower, a ferris wheel, a container ship — that the player has spent the whole level growing toward.

The hole-collect verb is one of mobile's most instantly comprehensible mechanics: a three-second ad clip explains it completely, which keeps CPI low. But the dominant executions are io-style PvP arenas that spike installs and bleed them by day 7 because there is nothing to keep. Hungry Hole is deliberately level-based single-player: hand-crafted puzzle dioramas (chained objects, balloon floaters, wobbly towers, locked vaults, two-hole levels) give the verb depth, and everything the player swallows can matter, because rare finds become permanent exhibits in the Museum of Swallowed Things — the meta layer that converts a snack mechanic into a collection habit.

Why now: hybrid-casual is the proven 2024–2026 playbook — hypercasual verb, casual meta, ad-plus-IAP blended monetization. The hole verb has demonstrated cheap UA at scale but nobody has paired it with a collection meta that players screenshot and share. That gap — "the satisfying verb everyone knows, plus a museum of the ridiculous things you ate" — is the product thesis.

### Target Audience
- **Demographics:** 18–34 core, slight male skew (~55/45) but broad; global English-first launch; mid-tier Android heavy in T2/T3 geos, iOS strong in US/UK/DE/JP.
- **Motivation profile:** power fantasy and playful destruction (watching physics objects flail into a void), competence-through-growth, light collection drive, humor appetite. Sessions happen in queues, commutes, and waiting rooms — the game must deliver a complete satisfying unit in under three minutes.
- **Player archetypes:**
  - *The Queue Snacker* (largest cohort): plays 2–3 levels while waiting; wants zero friction, instant fun, no login walls. Tolerates ads if pacing respects them.
  - *The Completionist Curator*: hunts every museum exhibit, reads every plaque, finishes wings; drives D30 and season pass conversion.
  - *The Chaos Gremlin*: replays levels to topple towers and eat things "wrong"; clips boss gulps for social; drives organic installs.
- **Comparable audiences:** viewers of oddly-satisfying and "things getting crushed/eaten" short-form video; players of runner-eater and city-wrecking arcade hybrids; lapsed io-hole players who enjoyed the verb but had nothing to retain them.

### Why People Will Love It
1. **Growth you can feel, not read:** tier-ups change screen presence, camera distance, rumble depth, and what counts as food — competence made physical.
2. **The "can I fit that yet?" game inside the game:** hovering under an object telegraphs *yes / almost / not yet* with a wobble — a hundred tiny predictions a session, each one resolved with a gulp or a goal.
3. **Barely-fits gulps:** the signature strained swallow (wobble, gulp, screen shake, bass GLOMP, growth pop) is engineered to be the most satisfying two seconds in the genre.
4. **Every level hides something:** buildings drop coin bursts, boosters, or a museum rare — cracking open a diorama is a slot machine you play with your appetite, tuned to feel generous.
5. **The Museum of Swallowed Things:** a T-Rex skeleton, a satellite, a 100-strong garden gnome army — arranged in wings with joke plaques. It is progress you can show someone.
6. **No energy, no lives, no walls:** play 40 levels in a sitting or one level in a queue; the game never says stop.
7. **A boss object worth the level:** every diorama builds to a mini-cinematic swallow of something absurd — the ferris wheel *creaks* as it goes down.
8. **Humor as texture:** flailing physics, deadpan plaques, voice-pack burps — the game never takes itself seriously, which makes sharing it feel safe.

### Core Gameplay Loop (30–90 seconds)
```text
 SPAWN at S-tier → SCAN the diorama (spot the boss object silhouette)
      │
      ▼
 SWALLOW cones / mailboxes / hydrants  ──►  growth meter fills
      │                                         │
      ▼                                         ▼
 HOVER-TEST a bigger object ("almost…")     TIER-UP POP (M → L → XL)
      │                                         │
      └────────── route through twists ◄────────┘
                (chains, floaters, towers, vaults)
      │
      ▼
 COLOSSAL tier → BOSS GULP mini-cinematic → END SCREEN
 (loot tally → museum find? → "you missed 3 rares" tease → next level)
```
Beat-by-beat: (1) 0–5 s — spawn small, three easy swallows within thumb's reach guarantee instant success; (2) 5–30 s — clear the starter layer, first tier-up pop lands by second 20; (3) 30–70 s — the puzzle body: pick routes, resolve one or two twist mechanics, hover-test edge objects, crack buildings for loot; (4) 60–150 s — XL/COLOSSAL rampage as tension release, everything previously immovable now falls in; (5) final 10 s — boss gulp cinematic, end screen with loot, museum discovery, and the missed-rares tease that seeds the next run.

## 2. Psychology Analysis

The design intent: every principle below is expressed through exactly four systems — the hole, the swallow, the growth tiers, and the museum. If a motivational hook cannot be routed through one of those four, it does not ship.

### Competence, Autonomy & Mastery (Self-Determination Theory) — the lead principle
Competence is the spine of Hungry Hole, and it is *felt*, never told. Growth is rendered in body: at S-tier the hole slips between parked cars; at COLOSSAL it dominates a third of the screen, the camera has pulled back twice, the swallow rumble has dropped an octave, and houses that framed the level are now snacks. The player's competence gains are stored in the world's reaction to them, not in a stat sheet. Autonomy: levels are open dioramas, not corridors — route order is free, twists can be sequenced multiple ways, and the cosmetic system (rims, trails, googly eyes, voice packs) makes the hole *theirs*. Mastery: post-level "Plate Ratings" (Bronze/Silver/Gold Plate for clear %, tonnage, and time) give experts a visible skill ceiling on the same levels beginners simply clear. Player benefit: growth feels earned and embodied. Business benefit: felt competence is the single strongest driver of our D1 40–47% target — players return to re-experience being huge.

### Reward Prediction (dopamine anticipation vs. delivery)
The hover wobble is the game's dopamine engine. When the hole slides under an object, the object reacts on a continuous scale: solid stillness (too big), a faint shiver (close), a violent teeter with rim-glow (fits, barely). That "almost" state fires anticipation *before* the reward exists — the player predicts "one more mailbox and I can take the bus," swallows the mailbox, returns, and the delivery lands with the strained-gulp GLOMP. We are ethically explicit here: the wobble never lies. An object that wobbles as "fits, barely" always fits; near-miss theater is generated by honest proximity to a real threshold, not by rigged animation. Player benefit: constant micro-forecasting makes even empty traversal engaging. Business benefit: anticipation loops extend average session toward the 8-minute band and are the reason players start "one more level" — the end screen tease re-arms the prediction.

### Variable Rewards
Deterministic swallows (cones, cars) pay the competence loop; *containers* pay the variable loop. Buildings, dumpsters, shipping containers, and vault objects hide loot rolled at crack-open: launch table 55% coin burst (80–150 coins), 20% booster shard, 4% museum-rare exhibit, 21% nothing but confetti debris (remote-config tunable). "Nothing" outcomes are intentionally kept above 15% — generosity with texture beats flat payouts, and the 4% museum roll carries a pity system (guaranteed rare within 20 cracked containers per world, hidden from UI). Player benefit: every diorama feels like it might be hiding something wonderful. Business benefit: variable container loot is the strongest single predictor of session count in genre analogs; it is also the honest version of a loot mechanic — nothing is purchasable about the odds, and odds are published in the museum's "Curator's Notes" screen.

### Curiosity Gap
Four engineered gaps. (1) Every level card shows the boss object as a black silhouette — "what IS that?" is answered only by playing. (2) Mid-level, cracks in the diorama floor glow faintly; XL holes can swallow the crack and reveal an under-map pocket (basement, sewer, buried fossil) in roughly 1 level in 6. (3) The end screen names what the player didn't find: "You missed 3 rares" with silhouettes — an open loop that seeds replays. (4) Museum pedestals for undiscovered exhibits show a silhouette and half a plaque: "??? — found somewhere the sun doesn't shine (Harbor)." Player benefit: the world feels deeper than one clear. Business benefit: missed-rare reveals convert completed content into replayable content, stretching the level pipeline by a measured 1.4× plays per level.

### Collection Psychology
The Museum of Swallowed Things (full design in Section 10) is the endgame of every gulp. Exhibits are organized in themed wings of 12 — humans complete *sets*, not piles — with rarity texture (6 findable-by-goal, 4 variable-drop, 2 event-linked per wing). Each exhibit is physical in the museum space, walkable, with a joke plaque; duplicates auto-convert to coins so collection pressure never becomes clutter. The near-complete wing (10/12, 11/12) is the strongest pull state in the game and is deliberately surfaced on the map screen ("Suburbia Wing: 11/12"). Player benefit: the absurd things you ate become a place you own. Business benefit: museum engagement is our D30 lever — collection-active players in genre analogs retain at 2–3× baseline.

### Zeigarnik Effect
Unfinished swallows itch. The growth meter deliberately carries progress *across* the tier-up (it refills from 15%, not 0%, after each pop — see Endowed Progress) so there is never a "completed, may stop" moment mid-level. Wing progress (11/12), season track tiers at 80%, and the missed-rares tease are all held-open loops surfaced at session end — the notification system references them verbatim ("Your Suburbia Wing is one gnome short"). Player benefit: returning feels like resuming, not restarting. Business benefit: open loops at app close are the cheapest D1→D2 bridge we have; every end-of-session screen must contain exactly one.

### Goal Gradient Effect
Effort accelerates near goals, so we make "near" visible. The growth meter glows and ticks faster past 80%; the level-clear percentage counter switches to per-object popups in the final 10% ("97.2%… 98.1%…"); the boss object gets a pulsing outline once the hole reaches XL. In the museum, the final missing exhibit of a wing gets a map marker showing which level range drops it. Player benefit: finishes feel like sprints, not slogs. Business benefit: gradient cues measurably reduce mid-level abandonment (target: <3% of level starts quit after 60% clear).

### Endowed Progress
Three endowments. (1) Every level starts with a "warm-up cluster" of guaranteed-fit objects around spawn, pre-filling the first tier meter to ~15% within seconds. (2) The tutorial's second level "accidentally" swallows a garden gnome that becomes the player's first museum exhibit — the museum is never empty when first seen; wing 1 starts at 1/12. (3) The season pass free track pre-grants tier 1 on first open. Player benefit: nothing in the game starts from zero, so nothing feels like a cold climb. Business benefit: endowed sets convert browsers into completers; museum first-visit → second-visit rate is the KPI this protects (target ≥60%).

### Loss Aversion (kept deliberately light)
Hungry Hole's audience churns when punished, so loss mechanics are nearly absent by policy: no lives, no level-fail on standard goals (you cannot un-swallow), no streak-shaming. Loss aversion appears in exactly three light forms: (1) timer variants (events and 1-in-8 late-game levels) can expire — softened by a rewarded +15 s extend; (2) the daily Appetite Streak, protected by a free weekly "Doggy Bag" freeze; (3) limited-run event exhibits, softened by guaranteed annual re-runs (stated on the event screen). Player benefit: the game never takes anything away that hurts. Business benefit: light-touch loss keeps our churn-prone audience inside the 4–6 sessions/day pattern instead of rage-quitting an energy gate — this is also why there is no energy system (Section 5).

### Completion Bias
"Clean Plate" is the named 100%-clear bonus: swallow literally everything in a diorama and the end screen stamps a plate icon, pays ×1.5 coins, and increments a per-world Clean Plate tally with its own museum trophy at 10/20/30. Target-list goals show physical checkmarks that thunk in. Plate Ratings give completionists a second lap on old content. Player benefit: thoroughness is celebrated, never required. Business benefit: Clean Plate chasers generate the replays that raise levels-per-install without new content cost.

### Flow State
Flow needs friction-free input and rising-but-matched challenge. Input: direct 1:1 thumb drag with 40 ms input-to-motion latency budget and a drag offset so the thumb never covers the hole. Challenge: difficulty comes from layout density and twist sequencing, never from control punishment; levels run 90–180 s, sized to the attention window between queue positions. A hidden dynamic-assist layer (remote-config) grants struggling players (3 consecutive sub-Bronze clears) +5% effective rim radius for one level — invisible, ego-safe. Player benefit: the game reliably produces the "lost ten minutes" feeling. Business benefit: flow sessions are the substrate for 8–12 ads/DAU without perceived intrusion — ads interrupt *between* flow units, never inside them.

### Peak-End Rule
Sessions are engineered to end on peaks. The in-level peak is the boss gulp: slow-motion strain, camera push-in, one full second of silence, then the deepest GLOMP in the mix with radial confetti — a 4-second mini-cinematic (skippable after first view per boss). The end screen sequences: boss replay still → loot tally with coin fountain → museum discovery (if any) → missed-rares tease. The *last* frame before the next-level button is always the player's best moment, not an ad. Interstitials are forbidden within 8 s after a boss gulp (the "afterglow window") so the memory consolidates clean. Player benefit: sessions are remembered as delicious. Business benefit: peak-end memory is what the D1 notification withdraws against.

### FOMO (bounded)
Seasonal cosmetics and event exhibits create authentic scarcity — the Fossil Frenzy amber gnome exists only in that event — but every scarcity has a printed return path: event exhibits re-run within 12 months (stated in-event), seasonal skins return in the anniversary vault at the same price. No countdown timers on real-money purchases, ever. FOMO pressure targets *attendance* (play the event) not *spend*. Player benefit: missing a week never means missing forever. Business benefit: attendance-FOMO lifts event participation to the 35–45% DAU target without the trust damage that spend-FOMO causes in review scores.

### Habit Formation (cue → routine → reward)
Cue: external — the queue/commute dead moment (the game's core context) plus at most one daily push referencing a real open loop; internal — the "I could be growing" itch trained by tier-pops. Routine: open app → zero interstitial on first level of the day (policy) → 2–3 levels, ~6 minutes. Reward: variable container loot + at least one visible permanent increment (meter, wing count, season tier) per session, guaranteed by design. Stabilization target: by day 10–14 the median retained player shows 4+ sessions/day with no push prompting. Business benefit: this loop IS the business model — session frequency drives ad impressions, which is why nothing (energy, forced downloads, login walls) is allowed to tax session start.

### Intrinsic vs Extrinsic Motivation
The core verb is intrinsically funny and satisfying — physics comedy needs no payout. The reward architecture is layered so extrinsic systems amplify rather than replace: no coin popups interrupt mid-level play (loot banks silently, tallies at the end), museum exhibits reward *exploration* (finding the under-map pocket) rather than grinding a counter, and cosmetics are expressive, not stat-bearing, so buying is identity, not obligation. We explicitly do not pay players to do what they already love (no "swallow 10 cones for 5 coins" micro-quests inside levels). Player benefit: the game stays fun when the numbers are ignored. Business benefit: intrinsic-motivation protection is churn insurance — overjustification is a documented killer of exactly our high-frequency, low-commitment audience.

### The Ethical Line
Hungry Hole builds engagement on satisfaction, not compulsion, and commits to specific guardrails: the hover wobble never misrepresents fit; container odds are published in-game and identical for payers and non-payers; no energy system, no lives, no pay-to-progress difficulty; interstitials obey hard caps, cooldowns, and never-moments (Section 8); push notifications are capped at one per day, value-first, with default quiet hours; all real-money surfaces are countdown-free; event scarcity always prints its return path; spend-pacing telemetry flags accounts exceeding $150/month for offer suppression, not offer targeting; and every dark-pattern candidate in review must pass the test "would we be comfortable explaining this mechanic on the app store page?" If not, it does not ship.

### Principle → Mechanic → Metric Map (design accountability)
| Principle | Carrier mechanic (this game only) | Player feels | KPI it owes |
|---|---|---|---|
| Competence (SDT) | Tier system + camera pull-back + bass deepening | "I am becoming enormous" | D1 40–47% |
| Reward Prediction | Hover wobble fit-telegraph | "One more mailbox and the bus is mine" | Avg session 6–10 min |
| Variable Rewards | Container loot table (55/20/4/21) | "What's in THIS one?" | Sessions/day 4–6 |
| Curiosity Gap | Boss silhouette · under-map cracks · missed-rares tease | "What is that thing?" | Replays/level ≥1.4× |
| Collection | Museum wings of 12 + restoration reveals | "My absurd empire grows" | D30 5–8% |
| Zeigarnik | 11/12 wing states · meter carry-over | "I left something open" | D1→D2 bridge |
| Goal Gradient | Meter glow >80% · final-10% per-object counts | "So close — sprint" | Mid-level abandon <3% |
| Endowed Progress | Warm-up cluster · scripted gnome · pass tier 1 | "I've already started" | Museum 2nd-visit ≥60% |
| Loss Aversion (light) | Doggy Bag streak freeze · RV timer extend | "The game is on my side" | Streak survival, D7 |
| Completion Bias | Clean Plate ×1.5 + stamp | "Leave nothing" | Levels/install |
| Flow | 1:1 drag ≤40 ms · density-based difficulty · hidden assist | "Where did ten minutes go" | Ads/DAU tolerance 8–12 |
| Peak-End | Boss-gulp cinematic + peak-last end screen | "That ending was delicious" | Next-day return |
| FOMO (bounded) | Event exclusives with printed return paths | "I want to be there" (not "I must pay") | Event participation 35–45% DAU |
| Habit | Queue cue → 2–3 levels → guaranteed increment | "My waiting-room ritual" | 4+ sessions/day by D14 |
| Intrinsic protection | No mid-level popups · expressive-only cosmetics | "Fun even if I ignore the numbers" | Long-tail churn floor |

## 3. Complete Gameplay Loop

### Stage 1 — Install (store page → first open) · retention job: arrive with appetite
The store page leads with a 15-second clip of one barely-fits gulp and one boss swallow — the two moments UA data says sell the verb. First open: no login, no name entry, no notification prompt, no forced download beyond the 58 MB base install (Suburbs world ships in-build; later worlds stream). Cold boot to controllable hole: target 12 s on min-spec Android, 6 s on mid. **Time-to-fun target: <20 s from first tap of the app icon** — the player is swallowing their first traffic cone before most games finish their logo reel.

### Stage 2 — Tutorial (level 1, 45–60 s) · retention job: prove the verb, ≥95% completion
No text walls; the level teaches (Section 14 has the screen-by-screen). One street, twelve objects, one tier-up, one tiny house as "boss." The first tier-up pop is scripted to land inside second 20. Completion target ≥95%; anyone can finish it because it cannot be failed.

### Stage 3 — First Win (levels 1–3, minutes 1–5) · retention job: first "GLOMP" and first exhibit
Level 2 plants the endowed museum exhibit (Gnome #1, plaque: "He was in the begonias. He is now in history."). Level 3 introduces the hover wobble on a bus that is *barely* too big, then feeds the player the three cars needed to grow — the first engineered barely-fits gulp. End of level 3: museum door animates onto the map with 1 exhibit inside. Session 1 typically ends here (~6 min) on a peak.

### Stage 4 — Second Session (same day) · retention job: prove there's more than the verb
Pulls designed for the +4 to +8 hour window: (1) the Daily Buffet calendar activates with day-2 preview visible ("tomorrow: Vacuum Booster ×2"); (2) the level-select map shows world 1's boss silhouette (the water tower) 25 levels ahead; (3) one optional push at +6 h if permission granted: value-first copy referencing the missed rare from their last level. Session 2 introduces wobbly towers (level 6) — the first twist — so the second session contains a *new idea*, not more of the same. Same-day session-2 rate target: ≥55% of installs.

### Stage 5 — Daily Habit (days 3–14, the stabilized routine) · retention job: cement 4–6 sessions/day
The median habituated session, minute-by-minute: 0:00 open (no interstitial on first level of the day) → 0:10 first level (Daily Buffet claim en route, 8 s) → 2:30 level ends, loot tally, maybe a rewarded Double Loot (player-initiated) → 3:00 second level with one twist mechanic → 5:15 interstitial slot (if ≥2 levels and ≥60 s since last ad) → 5:45 third level or museum visit (restore an exhibit, read a plaque, screenshot) → 8:00 session end on end-screen peak with one open loop displayed. Repeat 4–6× daily in queue-sized gaps. Daily missions (3, refreshing 24 h) shape which levels get replayed.

### Stage 6 — Long-Term Progression (weeks 2–8) · retention job: give the verb a horizon
World cadence: Suburbs (1–30), Mall (31–60), Harbor (61–95), Funfair (96–130) — a habituated player crosses one world every 8–12 days. Each world = new palette, new object vocabulary, new twist, new boss, new museum wing. The Curator Pass (season, 6 weeks) starts at level 31. Events enter rotation at level 20: Monster Appetite score ladders on weekends, Fossil Frenzy mid-month, City Buffet community push monthly. Museum wings complete at roughly week 3 (Suburbia) and week 6 (Consumer Palace), each granting its permanent perk — the first structural power increases outside the level loop.

### Stage 7 — Late Game (months 2+) · retention job: mastery and ritual
Deep-Sea Trench (131–170) and Orbit One Station (171–210) carry harder twist mixing (multi-hole levels standard from 145+). Plate Ratings become the driver: Gold Plate on Harbor levels requires routing skill the first clear never demanded. Appetite Ghosts (weekend ladders) give the skilled a rival. Second Helpings unlocks at 210: remixed dioramas (same geometry, scrambled object placement, one added twist) generated from the existing level kit at near-zero content cost.

### Stage 8 — Endless Play · retention job: never announce an ending
Systems that do not exhaust: weekly level drops (5 new levels every Thursday, pipeline in Section 9), Second Helpings remixes, the event rotation (four recurring formats + holidays), seasonal museum wings (a new 12-exhibit wing per 6-week season), seasonal cosmetic collections, and the Clean Plate / Gold Plate completion ladders across 200+ levels. The map scrolls upward into clouds labeled "the chef is still cooking" — the game never shows a final level number.

## 4. Progression System

### Phase Definitions
| Phase | Levels | Player state | What unlocks |
|---|---|---|---|
| Beginner | 1–15 | Learning the verb; sessions 1–8 | Tiers, museum, wardrobe, first twists (towers, chains) |
| Intermediate | 16–60 | Habit forming; daily missions live | Floaters, magnets, vaults, events, Curator Pass, Mall world |
| Advanced | 61–130 | Ritual player; museum-driven | Harbor + Funfair, timed variants, Plate Ratings, ghosts |
| Expert | 131–210+ | Mastery + collection endgame | Deep-Sea, Orbit One, multi-hole standard, Second Helpings |

### Unlock Schedule
| Feature | Gate | Why gated there |
|---|---|---|
| Drag + swallow + tier-up | Level 1 | The product promise; zero delay |
| Museum (endowed exhibit) | Level 2 | Meta seeded before habit forms, cost-free |
| Wardrobe + first free skin (Googly Eyes) | Level 5 | Identity hook before first ad exposure |
| Wobbly towers twist | Level 6 | Second session needs a new idea |
| Chained objects twist | Level 8 | Ramp puzzle literacy |
| Interstitials begin | Level 8 | Fun is proven; ads never gate the first taste |
| Museum restoration bench (coin sink) | Level 9 | Soft currency needs a sink by first wallet fill |
| Daily missions | Level 10 | Routine shaping once the verb is fluent |
| Starter bundle eligibility | Level 12 | Never sell before value is self-evident |
| Floaters + Vacuum booster | Level 12 | Introduces the booster economy with its problem |
| Target-list goal variant | Level 15 | Goal variety before world 1 boss |
| Magnetized clusters | Level 18 | Pre-finale skill check material |
| Events unlock (Monster Appetite etc.) | Level 20 | Ladders need baseline competence |
| Timed variant (1-in-8 levels) | Level 22 | Light pressure only after habit stabilizes |
| Locked vaults (swallow N keys) | Level 24 | Multi-step routing for the finale run |
| World 1 boss showcase (water tower) | Level 30 | First world climax + wing near-completion |
| Curator Pass | Level 31 | Sell the season after proving 30 levels of content |
| Plate Ratings (mastery layer) | Level 38 | Replay layer arrives as content pace steadies |
| Multi-hole levels | Level 45 | The deepest twist; needs full twist literacy |
| Appetite Ghosts (async rivals) | Level 61 | Competition after self-mastery |
| Second Helpings (remix mode) | Level 210 | Endgame content extender |

### Difficulty Scaling Rules
Difficulty rises through *layout*, never punishment: object density, twist count per level (0 → 1 → 2 → 3 max), routing distance between size-appropriate food, and boss-object guard structures. Standard levels cannot be failed — under-performance costs Plate Rating, not progress. Timed variants target 10–15% miss rate in the hard band, always with a rewarded +15 s extend. Dynamic assist (Section 2, Flow) is the safety net; it self-disables after one assisted clear.

### Reward Pacing Rules
A "big moment" (tier-pop cinematic upgrade, boss gulp, museum rare, wing perk, world unlock, season tier-10 skin) must land at least once per 2 sessions in weeks 1–2, once per day thereafter. Rule of thumb: no habituated player goes 15 levels without a permanent acquisition (exhibit, skin, perk). Coin income vs. skin pricing (Section 5) is tuned so a wardrobe purchase is affordable every 2–3 days of normal play.

### Player Skill Curve
The trained skill is **routing under growth**: reading a diorama, sequencing swallows so tier-ups arrive exactly where the next size-class of food is, and using twists (toppling a tower to convert one XL object into six M snacks) to shortcut thresholds. Mastery is made visible through Plate Ratings (time + tonnage + clear %), Clean Plate tallies, ghost-ladder ranks, and the museum's "Curator Grade" (a composite collection score shown on the profile card). A Gold Plate expert clears level 90 ninety seconds faster than a first-timer — same level, visibly different craft.

## 5. Economy Design

### Currency Overview
| Currency | Role | Earned | Spent |
|---|---|---|---|
| Coins (soft) | Volume reward for play | Levels, containers, missions, Buffet, museum duplicates | Skins (common/rare), boosters, restoration |
| Void Gems (hard) | Premium, scarcity-priced | IAP, season tiers, rare achievements, City Buffet milestones | Epic/legendary skins, booster multipacks, pass tiers-skip (capped) |
| Appetite Points (season) | Pass progression | Levels (10/level), dailies (30/set), events | Auto-fills Curator Pass tiers; resets per season |
| Booster inventory | Consumable power | Shards from containers, Buffet, shop | Used at level start / mid-level |
| Energy | **Deliberately none** | — | — |
| Tickets / entry keys | **Deliberately none** | — | — |

**Why no energy:** the business model is session frequency (4–6/day) monetized by ads. Energy caps sessions, which caps impressions — it would tax our own revenue engine, and this churn-prone audience treats energy walls as an uninstall prompt. Session pacing is handled naturally by real-world context (queues end). **Why no tickets/keys as currency:** events are open-entry to maximize the 35–45% DAU participation target; scarcity lives in cosmetics, not access. In-level vault keys are level objects, not wallet items.

### Coins (soft currency)
- **Earn sources (daily, habituated player, ~14 levels):** level completion 180–260 base + Clean Plate ×1.5 when earned; container bursts ~80–150 each (≈5/level hit rate 55%); daily missions 3 × 200; Daily Buffet 150–500; museum duplicate conversion 100–400. **Daily earn ≈ 3,800–4,600 coins** (remote-config tunable ±20%).
- **Sinks:** common skins 900–1,500; rare skins 3,500–5,000; boosters 250–500 each; **museum restoration** — every found exhibit arrives "dusty" and must be restored to display: common 400, rare 1,500, epic 4,000 coins. Restoration is the structural sink that scales with the meta.
- **Daily sink pressure:** a player pursuing one skin + one restoration + 2 boosters ≈ 3,000–5,500/day — pressure sits just above income, so choices stay interesting.
- **Pinch points:** levels 61–95 (Harbor): rare-skin wave + epic restorations compete; monitored via `coin_balance` percentile telemetry. Pinch is relieved by weekend ×2 coin events, never by making earlier levels stingier.

### Void Gems (hard currency)
- **Earn (free):** season free track ≈ 60/season; Curator Grade milestones 10–25 each; City Buffet community milestones 10–20; total free ≈ 120–160/month for an engaged player — enough to feel premium currency is *touchable*, never enough to trivialize the store.
- **IAP ladder:** $1.99 = 220 · $4.99 = 600 (+8% bonus) · $9.99 = 1,300 (+18%) · $19.99 = 2,800 (+27%) · $49.99 = 7,500 (+36%).
- **Sinks:** epic skins 300–450, legendary skins 800–1,000, booster 5-packs 60, season tier skip 40/tier (hard-capped at 10 skips/season to protect pacing integrity).
- **Pinch:** none by design in progression — gems touch only cosmetics and convenience.

### Boosters
| Booster | Effect | Coin price | Earn rate (free) |
|---|---|---|---|
| Big Gulp | Start level at M-tier | 400 | ~4/week (Buffet, shards, RV) |
| Vacuum | 6 s suction pulls floaters + loose objects | 350 | ~5/week |
| Overtime Whistle | +30 s in timed variants | 250 | ~3/week |
| Double Belly | ×2 coins this level | 500 | ~3/week (mostly RV) |
Free users earn 12–15 booster uses/week across sources before spending a coin — boosters are pacing spice, not paywall. Booster shards (containers, 20% slot) craft 3:1.

### Daily & Weekly Reward Tables
| Daily Buffet (7-day cycle) | Reward |
|---|---|
| Day 1 | 150 coins |
| Day 2 | Vacuum ×2 |
| Day 3 | 250 coins |
| Day 4 | Big Gulp ×2 |
| Day 5 | 300 coins + 10 Appetite Points |
| Day 6 | Double Belly ×2 |
| Day 7 | **Museum Crate** (guaranteed uncollected-pool roll: 70% rare-exhibit shard×2, 30% full rare) + 500 coins |

| Weekly rhythm | Reward |
|---|---|
| Weekly missions (5) | 1,200 coins + 25 gems + 60 Appetite Points |
| Weekend ×2 coin window (Sat–Sun, 48 h) | Doubles level-completion coins only (not containers — inflation control) |
| Monster Appetite ladder (bi-weekly) | Top 20% ghost-bracket: exclusive trail tint + 300 coins |

### Balancing Rules
- **Payer vs. non-payer progression ratio ≤ 1.15×:** payers buy identity and convenience, never reach. Level access is identical; boosters shave seconds, not walls.
- **Booster availability floor:** free booster earn ≥ 60% of median booster *use* rate (remote-config guardrail; if usage outpaces earn, drop rates rise automatically next config push).
- **Museum parity:** exhibit odds identical for all spend levels; no purchasable exhibit, ever (the museum's credibility as an achievement showcase is the retention asset — selling it would burn it).
- **Skin cadence:** a free player affords one common skin every 2–3 days, one rare per week, one epic per season (via free gems) — the wardrobe always has a reachable next thing.

### Anti-Inflation & Anti-Hoarding Levers
- Restoration costs scale with wing index (wing 5 commons cost 700, not 400) — sink pressure grows with income.
- Weekend ×2 excludes container loot; container coin values are flat across worlds (income growth comes from level base pay, which we control per-world).
- Duplicate-exhibit conversion pays coins, not gems — premium currency never inflates from play volume.
- Soft cap: coin balances >25,000 trigger "Curator's Auction" offers (limited cosmetic recolors at high coin prices, rotating weekly) — a prestige drain for hoarders, purely cosmetic.
- Gem faucets are season-fixed; any new gem source requires economy sign-off against the $/gem floor of $0.0066 (the $49.99 pack rate).

## 6. Level Design Philosophy

### Difficulty Curve Shape
Not a ramp — a swell. Levels run in 4-level micro-arcs: *introduce → complicate → peak → breathe*. Within a level the same wave exists structurally: constrained early game (small food scattered), tense middle (twists gate the good calories), explosive late game (COLOSSAL rampage as guaranteed release). Across worlds, the baseline rises but every world's first 3 levels are deliberately easy in the new palette — novelty *is* the difficulty for those levels.

### Banding & Target Rates
| Band | Level mix | Target "miss" (timed fail or <60% clear) | Quit-mid-level | Notes |
|---|---|---|---|---|
| Easy | 45% of levels | <2% | <1.5% | All breathers, world openers, post-peak levels |
| Medium | 40% | 4–8% | <3% | One or two twists, honest routing demands |
| Hard | 15% | 10–15% (timed only) | <4% | Skill-checks, finales; never two hard levels adjacent |
Standard (untimed) levels cannot be failed — the "miss" metric there is sub-Bronze Plate rate, targeted at 15–25% in hard band so mastery has headroom.

### Pattern Introduction → Mastery → Mixing
| Twist | Intro level | Mastery run | First mixed with |
|---|---|---|---|
| Wobbly towers (topple to bite-size) | 6 | 6–9 (3 levels, isolated) | Chains at 14 |
| Chained objects (swallow anchor first) | 8 | 8–11 | Towers at 14 |
| Floaters (balloon-tied; vacuum) | 12 | 12–15 | Chains at 21 |
| Target-list goals | 15 | 15–17 | Any twist from 18 |
| Magnetized clusters | 18 | 18–21 | Floaters at 26 |
| Timed variant (loose 2–3 min) | 22 | 1-in-8 cadence | Everything |
| Locked vaults (swallow N keys) | 24 | 24–27 | Magnets at 29 (finale prep) |
| Multi-hole (two holes, different sizes) | 45 | 45–49 | Vaults at 58; standard from 145 |
Rule: a new twist appears alone for 3 levels (mastery run), rests for 2, then returns mixed with exactly one known twist. Three-twist levels exist only from level 96 (Funfair) onward, capped at 15% of a world.

### Breathers, Skill-Checks, Showcases
- **Buffet levels** (breathers, every 5–6 levels): dense, twist-free feasts — pure verb joy, 60–90 s, near-guaranteed Clean Plate. Placed after every hard-band level.
- **Snack Exams** (skill-checks, world midpoint and pre-finale): one level that quietly requires the world's twist to be used well; failing to route correctly costs time, not progress.
- **Showcases** (world finales, levels 30/60/95/130/170/210): oversized dioramas with the boss object (water tower → two-story carousel → container ship *MS Colossus* → ferris wheel → research submarine → docked shuttle), scripted crowd of small objects fleeing comedically, and the mini-cinematic gulp. Showcases are marketing assets — designed to be clipped.

### Content Production at Scale
- **Kit-bash pipeline:** each world ships a diorama kit (~120 modular props, 12 building shells, 6 twist prefabs). Level designers assemble in an in-editor grid tool with auto-baked navigation and mass values; a level takes 4–6 designer-hours to first playable.
- **Throughput:** 2 level designers sustain 10 levels/week (5 shipped Thursday, 5 banked); bank target is 6 weeks of runway before global launch.
- **Validation:** a greedy-router bot plays every level 500× overnight, reporting clear time distribution, unreachable objects, tier-starvation points (nothing swallowable at current size within 8 s of travel — an automatic red flag), and container-loot expected value. Human playtest (5 internal, 10 remote) on every hard-band and showcase level; Plate thresholds are set from bot median +15%/+35%.

## 7. Retention System

### Daily Login — the Daily Buffet
Seven-day cycle (table in Section 5), claimable from the map with one tap, no ad attached, no "come back in 8 h" split claims. Day 7's Museum Crate is the anchor: it always rolls against the player's *uncollected* exhibit pool, so login streaks visibly advance the museum. Missing a day pauses (never resets) the cycle position.

### Weekly Arc
Mon: weekly missions post (5 missions, expire Sunday). Tue: shop rotation (new common/rare skins). Wed night: Midnight Snack event (below). Thu: 5 new levels drop, 19:00 UTC (a fixed, learnable ritual — "new levels Thursday" is the community heartbeat). Fri–Sun: Monster Appetite ladder (bi-weekly) or holiday event; weekend ×2 coin window. This arc gives every weekday a reason without demanding every weekday.

### Appetite Streak (with forgiveness)
Streak = days with ≥1 level completed. Rewards at 3/7/14/30/60/100 days: 300 coins → Vacuum ×3 → rare skin voucher → 40 gems → epic rim recolor → "Century Plate" museum trophy + 100 gems. Forgiveness: one free **Doggy Bag** auto-freeze per calendar week (missed day consumed silently, streak intact, player told warmly: "We saved you a plate."); additional freezes are earnable in events (max 2 banked), never purchasable — a streak you can buy back isn't a streak, and selling anxiety relief is against the ethics line.

### Missions
- **Daily (3, refresh 24 h, auto-claim on completion):** always completable inside ~3 levels; e.g., "Swallow 40 vehicles," "Topple 3 towers," "Crack 8 containers." 200 coins each + 10 Appetite Points.
- **Weekly (5):** shaped toward breadth: "Clean Plate any 3 levels," "Find 1 museum exhibit," "Finish a Monster Appetite run," "Swallow 2,000 tons total," "Restore 2 exhibits." 1,200 coins + 25 gems + 60 AP for the full set.
- Missions never require spending or ad-watching; they direct play, not payment.

### Achievements
~90 at launch, museum-flavored ("First Gnome," "Ate a House Before Breakfast," "The Whole Harbor," "Clean Plate ×30," "Swallowed 1,000,000 tons lifetime"). Each pays 5–25 gems once. Lifetime-tonnage achievements are the long-tail bragging stat surfaced on the profile card.

### Collections / Albums
The museum IS the collection system (Section 10) — no parallel sticker album to dilute it. Wing progress (n/12) is surfaced on the map, the profile, and the end screen whenever an exhibit drops.

### Events Cadence (recurring formats)
| Event | Format | Cadence | Exclusive |
|---|---|---|---|
| **Monster Appetite** | 48 h eat-athon: 3 score levels, best-run ladder vs. 30 Appetite Ghosts of similar skill | Bi-weekly (Fri 17:00–Sun 17:00 UTC) | Trail tints, ladder frames |
| **Fossil Frenzy** | 5-day dig-site levels (sand layers hide bones); assemble 1 fossil exhibit | Monthly | Fossil-wing museum exclusives (T-Rex parts, amber gnome) |
| **City Buffet** | Community: global tonnage counter; milestones pay all participants; final milestone unlocks a 48 h absurd bonus level (e.g., "The All-Cheese City") | Monthly, 1 week | Bonus level + 20 gems + commemorative plaque |
| **Midnight Snack** | Wed 18:00–24:00 local: 3 night-mode glow levels, 1.5× container odds | Weekly | Glow rim/trail recolors |
| **Gravity Leak** | Space-physics weekend: low gravity, everything floats, vacuum mastery | Every 6 weeks | "Leaky" particle trail, Cosmos-wing exhibit |
Events unlock at level 20; all are open-entry (no tickets); event levels never carry interstitials mid-event-run (rewarded only).

### Season Pass — the Curator Pass ($4.99, 6-week seasons)
40 tiers, 150 Appetite Points each (~1.1 tiers/day at habituated play; completable by day 38 of 42 without weekend play). Free track: coins, boosters, 60 gems total, 1 rare skin, day-1 tier endowed. Paid track: 2 epic skins, 1 legendary seasonal skin (tier 40), 300 gems total (60% of price back in premium currency), exclusive museum *pedestal styles* (cosmetic display upgrades — never exhibits themselves), Doggy Bag ×2. Tiers are retroactive on purchase (buy at tier 22, receive 22 tiers of paid rewards instantly) — the honest pass structure that converts late.

### Limited-Time Rewards
Seasonal cosmetic collections (12–16 skins/season) rotate out but return in the anniversary "Vault Week" at original prices — stated on every item card. Event exhibits re-run within 12 months (stated in-event). Nothing limited is ever progression-relevant.

### Comeback Flows
- **Lapsed 3 days:** silent — Doggy Bag likely covered it; next open shows "We kept your table" screen with 300 coins, no guilt copy.
- **Lapsed 7 days:** push (if opted in) + on open: "Leftovers Feast" — 1 free Big Gulp ×3, a banked Museum Crate, and the next level pre-boosted to M-start.
- **Lapsed 30 days:** re-onboarding lite: one Buffet level to rebuild verb confidence, then "What's new" digest (new wing, new events), 40 gems, and streak restarted at their previous milestone minus one step (not zero).

### Re-Engagement Beyond Push
End-of-session screen always plants one dated hook ("New levels Thursday" / "Fossil Frenzy ends in 2 days" — attendance framing, not spend framing). Email is not used (audience mismatch). Playable ads retarget lapsed users with their own museum stats where attribution allows ("Your museum misses you. 11/12.").

### Push Notifications (opt-in, value-first)
Policy: max 1/day, none within 2 h of last session, default quiet hours 21:30–10:00 local (user-adjustable), every notification references true account state, all deep-link to the referenced content, opt-out per category. Example copy (verbatim):
1. "Your Suburbia Wing is one gnome short. He knows you're coming." (wing at 11/12)
2. "5 new levels just hit the buffet. The harbor got… bigger?" (Thursday drop, player in Harbor world)
3. "Monster Appetite closes tonight — your ghost rival is 240 tons ahead. Rude." (active ladder, trailing)
4. "Day 7 Buffet: your Museum Crate is on the table. It's rattling." (streak day 7 unclaimed)
5. "The city ate 81% of the goal. Your bite could tip it — All-Cheese City awaits." (City Buffet final push)
6. "You left a ferris wheel un-swallowed. It creaks at night." (level 130 started, not finished)
7. "Fossil Frenzy: the T-Rex skull surfaces for 2 more days. Museums don't wait. Except ours. Ours re-runs it next year." (event, honesty-forward)

## 8. Monetization Plan

Model: high-frequency ad monetization on a no-friction session engine, plus a cosmetic-first IAP layer where the museum and wardrobe do the selling. Projected revenue mix at global launch: **ads 65% / IAP 35%**, drifting toward 55/45 by month 6 as the skin catalog and Curator Pass mature. ARPDAU band $0.10–$0.18 (ads $0.07–$0.12, IAP $0.03–$0.06).

### Rewarded Video (opt-in, the backbone — target 3–5 RV/DAU)
| Placement | Moment | Offer | Psychology | Guardrail |
|---|---|---|---|---|
| **Big Gulp Start** | Pre-level card | Start at M-tier (×2 size-start) | Competence head-start; skips the smallest-food phase players have mastered | Never shown on new-twist intro levels (would mask the teach) |
| **Double Loot** | End screen, after tally | ×2 the level's coins + container loot | Peak amplification — doubling a *visible* pile, concrete not abstract | Tally shown first; declining loses nothing already shown |
| **Vacuum Call** | Mid-level, floater-heavy moments | Free Vacuum use | Rescue at the exact frustration point, player-initiated via button | Max 1 mid-level offer per level; button, never popup |
| **Overtime** | Timed variant, last 20 s | +15 s extend | Loss-aversion relief valve; converts near-miss to comeback | Once per run; timer variants only |
| **Buffet Doubler** | Daily Buffet claim | ×2 the day's item | Habit-stacking on an existing ritual | Claim never gated behind the ad |
| **Museum Night Shift** | Museum screen, 1/day | Bonus roll on uncollected-shard pool | Collection acceleration where motivation is hottest | Odds identical to free crates; 1/day hard cap |
RV rules: always player-initiated, reward pre-stated precisely, failure to fill inventory pays the reward anyway (network fail ≠ player fail), global soft cap 8 RV/day (offers hide beyond it).

### Interstitials (target 4–7/DAU, the pacing tax — tightly caged)
- **Start:** none before level 8 (fun is proven first); none on day-1 first session before the second tier-pop… ever-hard rule: the player's first five minutes are ad-free.
- **Frequency:** after every 2–3 completed levels (rule: ≥2 levels AND ≥60 s since last interstitial; the 3rd level always triggers if the 2-level condition passed silently).
- **Never moments:** never mid-level; never within 8 s after a boss gulp (afterglow window); never after a timed-variant miss; never before the first level of a session; never within 30 s after any rewarded video; never during event runs.
- **Fatigue guardrails:** session 5+ of the day halves interstitial frequency (the marginal session is worth more than the marginal impression); daily hard cap 12; per-session cap 4; frequency remote-config tunable per cohort.
- **Why they're safe here:** with 12–18 levels/day, the cadence yields 5–7 interstitials/day — inside the 8–12 ads/DAU target when combined with voluntary RV, and every impression sits between flow units, never inside one.

### Banner Policy: none
Banners pay pennies, permanently steal 8% of a portrait screen built around a growing hole (scale storytelling needs the full frame), and brand the game as cheap. The screen is the product. No banners, launch or later.

### Offer Wall: no at launch, revisit month 6
Offer walls skew the economy with burst currency, attract fraud-heavy traffic, and clash with a cosmetics-integrity economy (a 5,000-gem offerwall payout would gut the gem ladder). If month-6 data shows a deep non-payer segment with high ad tolerance, a coins-only (never gems, never exhibits) wall may be tested behind a remote flag.

### IAP Catalog
| Item | Price | Contents | Psychology | Guardrail |
|---|---|---|---|---|
| **Starter Bundle** | $1.99 | 300 gems + exclusive "Rookie Rim" + Big Gulp ×5 | First-purchase ice-breaker at impulse price; rim marks veteran-of-day-one identity | Offered once, from level 12, no timer, stays available 14 days |
| **No-Ads** | $5.99 | Removes all interstitials forever (RV remains, opt-in) | Buys back pacing for the heaviest players; the ad load itself is the demo | One-time; priced ≈ 30 days of a player's interstitial LTV so it's fair both ways |
| **Curator Pass** | $4.99/season | Section 7 contents | Investment + identity; 60% gem-back makes value math visible | Retroactive tiers; no tier-skip pressure (cap 10) |
| **Gem packs** | $1.99–$49.99 | Ladder in Section 5 | Wallet for the wardrobe | Bonus % printed plainly; no "was $99.99" fake anchors |
| **Skin bundles** | $2.99–$9.99 | Themed sets (e.g., "Deep Sea Drip": rim + trail + voice pack) | Set-completion satisfaction; gifting-to-self | Contents itemized with individual prices shown for comparison |
| **Legendary direct** | $9.99–$14.99 | Legendary skin + matching pedestal style | Identity statement; ghosts and shares display skins — status is visible | Purchasable with earned gems too (800–1,000); direct is convenience, not exclusivity |
| **VIP subscription** | Not at launch | — | The audience is transactional; a recurring commitment mismatches queue-snack psychology. Revisit only if month-9 data shows a whale cohort wanting one | — |

### Limited Offers
Personalized only by *progress state* (world reached, wing near-complete), never by inferred spending vulnerability. Rules: no countdowns under 24 h, no more than 1 offer surface per session, every offer's contents purchasable separately, and "Curator's Auction" coin-sink offers (Section 5) rotate weekly for non-payers so the shop is never a payer-only room.

### Anti-Dark-Pattern Commitments
1. No fake discounts or invented "was" prices; bonus percentages computed against the $1.99 base rate, printed.
2. No pay-to-progress: every level, twist, exhibit, and event is reachable at $0; payers move ≤1.15× faster (audited quarterly against telemetry).
3. No countdown pressure on real-money surfaces; scarcity always prints its return path.
4. No purchasable museum exhibits, streak repairs, or odds boosts — achievement surfaces stay pure.
5. Interstitial "never moments" are contractual in code review — a build that violates them fails QA.
6. Spend-pacing telemetry: accounts >$150/month get offers suppressed and a neutral spending summary surfaced; no "last chance" messaging to any account, ever.
7. Ad-free first five minutes for every new player, non-configurable — no growth experiment may touch it.
8. All odds (containers, crates) published in-game in plain numbers.

## 9. LiveOps Roadmap

### Weekly Cadence
- **Thursday 19:00 UTC:** 5 new levels (the sacred drop; never slips — the bank absorbs production variance).
- **Tuesday:** shop rotation (2 new common skins, 1 rare; 1 Curator's Auction coin item).
- **Wednesday evening:** Midnight Snack (3 glow levels, local-time window).
- **Fri–Sun (alternating):** Monster Appetite ladder or a themed weekend (Gravity Leak every 6th week; ×2 coin weekend otherwise).

### Monthly Cadence
- **Week 1:** Fossil Frenzy (5-day dig event, fossil-wing exclusives).
- **Week 3:** City Buffet (community tonnage week → 48 h bonus absurd level).
- **Monthly:** 1 new museum micro-set (3 exhibits threaded into recent levels), 1 skin collection (4–6 pieces), balance pass from telemetry.
- **Every 6 weeks:** Curator Pass season rollover with fresh seasonal wing + pedestal styles.

### Holiday Events (year map, all levels playable free)
| Holiday | Event | Hook |
|---|---|---|
| Lunar New Year (Jan/Feb) | **Lantern Feast** | Night-market dioramas; floating lanterns are premium floaters; dragon-dance chained object as boss |
| Valentine's (Feb) | **Box-of-Chocolates Banquet** | Levels inside giant chocolate boxes; mystery-center containers (extra-variable loot) |
| Easter/spring (Apr) | **Spring Clean Sweep** | Overgrown suburb levels; Clean Plate bonuses doubled; gnome-army exhibit re-run |
| Summer (Jul) | **Boardwalk Blowout** | Funfair-palette beach boardwalk; ferris wheel boss re-skin; ice-cream truck rare |
| Halloween (Oct) | **Great Pumpkin Gulp** | Haunted suburb at dusk; the Great Pumpkin is a COLOSSAL-only boss; glow cosmetics |
| Winter (Dec) | **Snowglobe Smorgasbord** | Levels inside snowglobes (shakeable — tilt topples towers); Cosmos-wing snowglobe exhibit |

### Special Themes & Community
City Buffet is the community backbone (global counter, all-participants rewards). Quarterly "Curator's Choice": players vote between two absurd bonus-level concepts; the winner ships next month (community authorship at near-zero cost). Anniversary Vault Week each launch-anniversary: all past seasonal skins return at original prices, plus a museum "Hall of Years."

### Content Pipeline (who makes what, per week)
| Content | Volume/week | Owner |
|---|---|---|
| Levels | 10 built (5 shipped, 5 banked) | 2 level designers |
| Skins | 3–4 pieces | 1 artist (50% allocation) |
| Museum exhibits + plaques | ~1 (3/month) | Narrative-minded designer, 0.25 FTE |
| Event configs | 1–2 (from templated formats) | LiveOps producer via CMS |
| Balance/config pushes | 1 scheduled | Economy designer |
All recurring events run from 5 reusable templates; a new event month costs configuration, not engineering.

### Example 12-Week LiveOps Calendar (post-global, season boundary at week 7)
| Week | Thu drop | Weekend | Special |
|---|---|---|---|
| 1 | 5 Harbor levels | Monster Appetite #9 | Season 2 "Deep Sea" begins; new wing opens |
| 2 | 5 Harbor levels | ×2 coins | Fossil Frenzy (Mon–Fri) |
| 3 | 5 Funfair levels | Gravity Leak | Shop: Deep Sea Drip collection |
| 4 | 5 Funfair levels | Monster Appetite #10 | City Buffet week → bonus level Sun |
| 5 | 5 Funfair levels | ×2 coins | Curator's Choice vote |
| 6 | 5 remix levels | Monster Appetite #11 | Season 2 finale push (tier-40 reminder, attendance framing) |
| 7 | 5 Deep-Sea levels | ×2 coins | Season 3 "Cosmos" begins |
| 8 | 5 Deep-Sea levels | Great Pumpkin Gulp opens (10 days) | Fossil Frenzy |
| 9 | 5 Deep-Sea levels | Great Pumpkin Gulp finale | Halloween skin collection |
| 10 | 5 Deep-Sea levels | Monster Appetite #12 | City Buffet week |
| 11 | 5 remix levels | Gravity Leak | Curator's Choice winner ships |
| 12 | 5 Orbit One levels | Monster Appetite #13 | Balance mega-pass; anniversary planning |

### Future Expansion Hooks
The event templates, wing system, and kit-bash pipeline are all designed to absorb Section 18's roadmap (new biomes, co-op buffets, creator levels) without new architecture.

## 10. Meta Game

### The Museum of Swallowed Things
The assigned meta layer: a walkable, screenshot-first museum where the rare and absurd things the hole swallows become permanent exhibits — a T-Rex skeleton excavated from a suburban park, a decommissioned satellite, the kitchen sink, a 100-strong garden gnome army posed mid-march. The museum answers the hole genre's existential problem: the verb deletes the world, so nothing accumulates. Here, swallowing *creates* the collection. Destruction becomes curation — that inversion is the game's identity.

### Structure
- **Wings (12 exhibits each), mapped to worlds:** Suburbia Wing, Consumer Palace (Mall), Maritime Wing (Harbor), Midway Wing (Funfair), Deep Sea Wing, Cosmos Wing — plus one seasonal wing per Curator Pass season (Fossil Wing fed by Fossil Frenzy, etc.).
- **Per-wing rarity texture:** 6 findable (deterministic: tied to specific target-list levels and under-map pockets), 4 variable (the 4% container roll with 20-container pity), 2 event-linked (annual re-runs guaranteed).
- **Restoration:** exhibits arrive dusty; restoring (coin sink, Section 5) triggers a 3 s reveal moment and unlocks the plaque. Restoration is the ritual that makes each find a two-beat reward: discovery in-level, reveal in-museum.
- **Plaques:** every exhibit carries 1–2 lines of deadpan humor. Examples (verbatim): *T-Rex Skeleton — "65 million years avoiding extinction. Ten seconds avoiding you."* · *Kitchen Sink — "We swallowed everything but this. Then we swallowed this."* · *Satellite — "Slightly used. One careful previous orbit."* · *Gnome #47 — "The only witness. He isn't talking."* The plaques are the shareable voice of the game.

### How Core-Loop Currency Feeds It
Levels produce exhibits (drops + targets) and coins; coins restore exhibits; restored wings pay permanent perks back into levels: **Suburbia:** start every Suburbs/remix-Suburbs level at M-tier (+1 tier). **Consumer Palace:** +5% coin drop everywhere. **Maritime:** Vacuum duration +2 s. **Midway:** container odds +1% absolute. **Deep Sea:** Overtime Whistle +10 s extra. **Cosmos:** +5% Appetite Points. Perks are permanent, additive, and deliberately modest — the museum multiplies the loop without unbalancing it.

### Why It Multiplies Retention for This Audience
The 18–34 snack-session player churns when novelty thins; the museum converts every session into deposits toward visible, humorous, *shareable* permanence — the exact counterweight to hypercasual disposability. Near-complete wings (11/12) are the strongest documented return trigger in our psychology model (Zeigarnik + Collection, Section 2), and museum postcards (Section 11) are the organic-installs engine. Target: ≥45% of D7 retained players have restored ≥3 exhibits; museum-active players are the cohort expected to beat the genre's D30 norm and reach our 5–8% band.

### Optionality
The museum never gates levels, never demands visits, and its perks are quality-of-life, not requirements. A pure Queue Snacker can ignore the door entirely and lose nothing but flavor; drops still bank, restorations wait forever. The museum sells itself only through end-screen glimpses and the map's "n/12" whisper.

## 11. Social Features

### Launch (async-first; this audience competes casually and shares constantly)
- **Appetite Ghosts:** Monster Appetite runs record a hole-path ghost; ladders bracket you with 30 ghosts of adjacent skill (score ±15%). You watch a rival's translucent hole route the same diorama — competition with zero scheduling, zero toxicity surface, and a free masterclass in routing.
- **Leaderboards:** event ladders scoped to ghost-brackets (never global top-100 walls of untouchable scores); a friends board by lifetime tonnage; weekly Clean Plate counts among friends.
- **Friends:** friend codes + platform friend import; no chat at launch (moderation cost vs. audience need says no).
- **Museum Postcards — the shareable moment:** one tap composes a postcard: chosen exhibit, its plaque, a stat line ("1,204 tons eaten this week"), and the player's skinned hole in the corner. Exports as image/short clip with a store-badged footer. Boss-gulp auto-replays (last 6 s) export the same way. Design intent: the plaque jokes give sharers *social cover* — you share a laugh, not a brag.
- **Challenge links:** "Beat my gulp" deep-links a specific level + your ghost to a friend (installed → plays your ghost; not installed → store with attribution).

### Post-Launch (phase 2, month 4+)
- **Dinner Clubs (guild-lite, 20 members):** shared City Buffet multiplier bar and a club museum annex showing members' rarest finds; no mandatory contribution, no kick-pressure mechanics.
- **Gift system:** send 1 booster/day to a friend (generates a return-visit ping that respects notification caps).
- **Co-op Buffet prototype:** two players, one diorama, live — validation-gated (Section 18).

### Justification
Genre data says this audience uses: sharing (high), async comparison (medium), synchronous play (low), chat (near-zero). The stack above spends effort in that order; City Buffet supplies belonging without coordination cost.

## 12. Visual Direction

### Art Style
Chunky toy-city dioramas: everything reads as if molded from soft vinyl and placed on a tabletop — thick edges, rounded silhouettes, visible "seams" like model kits, exaggerated proportions (cars are 80% cabin, houses are 60% roof). Reference touchstones in words: (1) collectible designer-toy playsets photographed with tilt-shift macro lenses; (2) claymation suburbia — hand-made warmth, slightly imperfect placement; (3) candy-shop window displays — saturated, glossy, edible-looking. The hole itself is a matte void (#0A0A0F) with a crisp rim — cosmetics (rims, trails, googly eyes) supply its personality; the void stays pure so cosmetics pop.

### Camera & Scale Storytelling
Portrait, 62° top-down tilt, soft orbit locked (no free camera — one thumb owns movement). The camera dolly is the growth narrative: each tier-up pulls back 18–22%, re-framing the diorama from "street corner" to "city block" to "the whole toy table." COLOSSAL reveals the diorama's table edge and the void beneath — a quiet joke and a curiosity hook (what's under the map?).

### Lighting
Toy-photography lighting: one warm key (a "desk lamp sun" per biome hour), soft ambient fill, baked contact shadows under every prop to sell tabletop weight. No dynamic shadows on min-spec (blob shadows swap in); the hole casts none — it *is* shadow, and rim cosmetics glow against it. Midnight Snack and Deep Sea levels flip to emissive-led lighting so glow cosmetics and biolume accents carry the frame.

### Palette (hex families per biome)
| Biome | Ground | Primary | Accent |
|---|---|---|---|
| Suburbs | Mint #7BD9A6 | Cream #FFF3D6 | Coral roofs #FF8A66 |
| Mall | Blush #FFD9E8 | Bubblegum #FF7EB9 | Teal #4ECDC4 |
| Harbor | Deck gray #A8B8C8 | Navy #2C5F8A | Buoy orange #FF6B35 |
| Funfair | Grass #8FD974 | Magenta #E84393 | Carnival gold #FFC048 |
| Deep Sea | Abyss #1B2A6B | Kelp #2E86AB | Biolume cyan #40F0E0 |
| Orbit One | Hull #23233B | Panel white #E8E8F0 | Neon lime #C6FF4F |
UI stays neutral (warm white cards, ink #26262E text) so biome palettes own the screen.

### Animation Principles & Comedic Physics
Squash-and-stretch on every swallow; objects *flail* — arms of benches windmill, cars honk and wobble, the ferris wheel's gondolas swing in panic. Falling into the hole uses a 3-frame anticipation (tilt toward rim → grab-the-edge beat on large objects → slurp). Nothing suffers: no people in dioramas, only toys; destruction stays slapstick.

### Feedback Hierarchy (every tap/drag answers within 100 ms)
1. Drag → hole motion: ≤40 ms, highest priority.
2. Rim contact with swallowable object: rim-glow + object shiver ≤80 ms.
3. Swallow: gulp SFX + meter tick ≤100 ms.
4. Tier-up: full pop (scale bounce, radial burst, camera dolly, bass drop) — the only feedback allowed to take 600 ms, because it IS the reward.

### Engineered Satisfying Moments
1. **The Barely-Fits Gulp** (signature): hover wobble → strained slow swallow (0.8 s) → screen shake → bass GLOMP → instant growth pop with radial burst.
2. **Tier-Up Pop:** meter flash, hole scale-bounces 1.15×, camera pulls back, one-octave bass drop.
3. **Boss Gulp Cinematic:** 4 s — strain, silence beat, deepest GLOMP, confetti, plaque-style title card ("SWALLOWED: 1 (one) Ferris Wheel").
4. **Tower Topple:** slow lean, clatter into bite-size pieces, rapid-fire gulp arpeggio as the debris chain-feeds.
5. **Restoration Reveal:** dust sheet yanked, exhibit gleam, plaque typewriter-in.
6. **Clean Plate Stamp:** the end screen literally stamps a plate; crumbs particle-scatter.
7. **Under-Map Crack:** floor shatters like sugar glass; the camera dips into the pocket.

### UI Style & UX Principles
Cards and pills, thick rounded strokes matching the toy language; one primary action per screen, always in thumb reach (bottom 40%); numerals big and bouncy on reward tallies; no screen requires >2 taps from the map. Juice policy: particles celebrate, never obscure — burst density is capped so the play field stays readable, and all shake/flash respects the reduced-motion toggle (Section 14).

## 13. Audio Design

### Music Strategy
Per-biome loops (90–120 s) in a toybox-funk register — marimba, rubber bass, kazoo-adjacent leads used sparingly. The score is stem-layered by tier: S-tier plays melody + light percussion; each tier-up adds a stem (bass at M, brass at L, full kit at XL); COLOSSAL adds a low choir pad that makes the mix feel physically bigger — growth is audible even with eyes closed.

### Ambient Layer
Diorama-scale ambience, deliberately miniature: tiny traffic beeps, gull squeaks at the harbor that sound like dog toys, mall muzak heard as if from a dollhouse. Sells the toy fiction and gives the swallow sounds a quiet floor to punch through.

### ASMR Layer (the core verb's tactile signature)
Every swallow is a three-part composite: (1) surface slide (felt-on-cardboard whisper as the object tips), (2) the gulp (wet-but-cute "glp," pitch mapped to object mass — cones chirp, houses gulp low), (3) the settle (a soft interior *fmp* with faint reverb that deepens one octave per tier). Barely-fits gulps add a strain layer (rubber creak) before release. Chain-swallowing debris produces ascending arpeggios — toppling a tower literally plays a run. Mastering targets phone speakers first (120 Hz–8 kHz sweet spot), with the bass GLOMP carried by a 55 Hz sub layer that headphone/haptic users feel.

### Reward Sound Tiering (variable-reward audio)
Container cracks: coin burst = bright coin-rain shimmer; booster shard = mechanical *ka-chunk*; museum rare = the **Discovery Motif** — a 5-note music-box phrase reserved exclusively for exhibits (never reused, so its meaning stays pure); nothing = a comic dust *pff* (the "nothing" outcome still lands a joke, not a silence).

### Failure & Win Sounds
Timed-variant miss: a soft slide-whistle-down with a warm "aw" — never a buzzer; the retry button gets the brightest tap sound on the screen. Win stack: Clean Plate stamp *thunk*, Plate Rating chime rising by grade, boss gulp as described.

### Session Emotional Arc (audio Peak-End)
Session start: ambience and melody only (gentle on-ramp for public/queue contexts). Mid-session: stems build with tiers, resetting each level — a breathing shape, not a fatigue ramp. The engineered end: boss cinematic's 1 s of *total silence* before the deepest GLOMP is the most powerful audio moment in the game; the end screen resolves on a satisfied major-key settle. The last sound of any session is a reward sound, never an ad sting.

### Mix Policy
Music, ambience, SFX, haptics on independent sliders; music-off players (a majority in queue contexts) still receive 100% of gameplay-critical feedback via SFX/haptics, and the tier bass-drop is mirrored as a haptic pattern so growth stays felt on mute. Auto-duck to silence when device audio focus is taken (calls, podcasts) — the game never fights a player's own soundtrack.

## 14. UX Design

### Menu Map & Navigation Model
```text
 MAP (home: level path + PLAY button)
 ├─ Museum (wings → exhibit → restore/plaque/postcard)
 ├─ Wardrobe (rims · trails · eyes · voice packs → equip/preview)
 ├─ Events hub (active + next-up with dates)
 ├─ Shop (skins · gems · pass · No-Ads)
 └─ Profile (Plates, tonnage, Curator Grade, settings)
```
Bottom tab bar, five icons, all in one-thumb reach; PLAY is a 96 pt thumb-center button. Any screen → gameplay in ≤2 taps. Back always returns to map; there are no nested dead-ends. Red-dot discipline: dots mark *claimable value only* (finished mission, ready crate), never shop merchandising — dots that lie train players to ignore dots.

### Tutorial Flow (screen-by-screen; show-don't-tell)
1. **Screen 1 (0–3 s):** diorama fades in, hole pulses gently, a hand icon drags once. No text. Player copies; first cone swallowed → gulp + meter tick. (Teaches: drag = everything.)
2. **Screen 2 (3–20 s):** twelve small objects clustered in reach; meter visibly fills; **first tier-up pop at ~18 s** — the time-to-fun promise kept.
3. **Screen 3 (20–40 s):** a car that reads too big; hover wobble demonstrates "almost"; two more mailboxes appear; swallow → car fits → the mechanic loop is understood wordlessly.
4. **Screen 4 (40–60 s):** tiny house as first boss; strained gulp; end screen with coin tally. One line of text total: "You ate a house. The Museum will want to hear about this."
5. **Level 2:** identical rhythm + the scripted gnome exhibit; museum door animates onto the map (4 s, skippable).
Skip logic: none needed — the tutorial IS play and cannot be failed; returning players restoring a cloud save skip levels 1–2 automatically. Time-to-first-win: <90 s from install tap. Tutorial completion target ≥95%, instrumented per screen.

### Accessibility
- Colorblind-safe by construction: fit-state telegraphs use motion (wobble) + rim glow *shape*, never color alone; goal markers use icons + patterns; palettes tested for deuteranopia/protanopia/tritanopia contrast.
- Haptics toggle (3 intensity levels + off); all haptic meaning mirrored in SFX and VFX.
- Reduced motion: disables screen shake and camera bounce, replaces radial bursts with fades; the growth dolly becomes a cut. No reward is diminished, only its motion.
- Font scaling to 200% (plaques and UI reflow); minimum touch targets 44 pt; UI contrast ≥4.5:1.
- No reading required to play: the tutorial and all twist introductions are demonstrative.

### One-Handed & Short-Session Support
Portrait one-thumb is the whole control story: drag anywhere (offset pointer keeps the hole visible above the thumb), no buttons during play, no camera control, no pinch. A complete satisfying unit — open app → play one level → bank rewards → close — fits in 2:30 including load; the game state is safe to abandon mid-level at any instant (progress in-level persists for 24 h, resume offered once).

### Long-Session Support
No fatigue walls: no energy, no forced breaks, no daily caps on earning (weekend ×2 excepted upward). Anti-fatigue softeners for 30+ minute sittings: interstitial frequency halves from session-minute 20; level variety governor prevents three same-twist levels consecutively; thermal governor (Section 15) steps effects quality down before the phone gets hot in the hand.

### Offline Support (exact behaviors)
- **Fully offline:** all unlocked standard levels, tier progression, coins/loot banking, museum browsing and restoration, wardrobe equip, Daily Buffet claim (device clock, server-validated later).
- **Requires connection:** events and ladders (ghost data), cloud save sync, shop purchases, new Thursday levels (pre-fetched 1 week ahead when on Wi-Fi, so a typical commuter never notices), ad-dependent offers (RV buttons hide gracefully offline — never a dead button).
- **Sync rules:** on reconnect, client events replay to server in order; wallet and museum reconcile additively; conflicts resolve per Section 15. Offline progress is never discarded.

## 15. Technical Scope

### Engine & Rationale
Unity 6 LTS with URP (series default, and correct here): mature mobile physics (PhysX with our custom swallow solver on top), Addressables for streaming worlds, Burst/Jobs for the object-dense dioramas (200–400 active rigidbodies budgeted per level), and a hiring market that keeps the team small. Alternatives considered: Godot 4 (attractive licensing; rejected — thinner mobile ad-mediation and LiveOps ecosystem), custom engine (rejected — the game is content-led; engineering belongs in tools, not runtime).

### Client Architecture
- **Swallow solver:** objects near the rim enter a "destabilized" state (joint loosened, capsule collider swap, mass-vs-aperture check); actual ingestion is a scripted pull with physics flourish — deterministic outcomes, physical *feel*, no tunneling bugs.
- **Simulation LOD:** rigidbodies sleep aggressively beyond 1.5 screen-heights; distant props are static meshes swapped to physics prefabs on approach; object pooling for all debris and particles.
- **Modules:** Core loop / Meta (museum, wardrobe) / Economy / LiveOps client / Ads mediation — assembly-isolated so a LiveOps change cannot touch the swallow solver.

### Data Structure Sketch (key models)
- `PlayerProfile` — ids, progress cursor, settings, ab_cohorts[]
- `Wallet` — coins, gems, appetite_points, boosters{}, transaction log (append-only)
- `LevelResult` — level_id, clear_pct, tonnage, duration_s, plate, twists_used[], containers_cracked
- `MuseumState` — exhibits{id: found|restored}, wing_progress{}, perks_active[]
- `Wardrobe` — owned[], equipped{rim, trail, eyes, voice}
- `LiveOpsState` — active_events[], season{id, tier, ap}, streak{count, doggy_bags}
- `GhostRecording` — level_id, sampled path (10 Hz, ~2 KB compressed), score

### Cloud Save & Conflict Resolution
Anonymous device account at first launch; optional platform sign-in (Game Center / Play Games) for cross-device. Save = versioned JSON snapshot + event journal, synced on session end and purchase. Conflict policy: wallets and museum resolve by union/max (never subtract a player's stuff); progress cursor takes the furthest; wardrobe unions; unresolvable cases prompt a one-time "pick your save" with both summaries shown. Purchases restore server-side always.

### Analytics, Remote Config, LiveOps Tooling
- **Stack:** Firebase (Crashlytics, Remote Config), Amplitude (product analytics), Adjust (attribution/UA), ad mediation via MAX with per-network telemetry.
- **Remote config / flags:** all tunables tagged in Sections 2–8 (loot tables, ad caps, assist thresholds, prices in soft currency) are RC keys with cohort targeting; kill-switches per feature module.
- **LiveOps CMS ("The Pantry"):** internal web tool — event scheduler (template + dates + reward table), shop rotation editor, level-drop packager, notification composer with policy linting (blocks copy that violates caps/quiet hours). Producer-operated, no engineer in the loop for a standard week.

### Performance Targets
- Min spec: Android 8.0, 3 GB RAM, Snapdragon 660-class / Adreno 512 → locked 30 fps, effects tier Low.
- Mid spec (Snapdragon 7-series, iPhone 11+): 60 fps target, full effects.
- Install: ≤ 58 MB base (Suburbs in-build); each later world 25–35 MB streamed on Wi-Fi. Total on-device at world 6 ≈ 220 MB.
- Cold load to map ≤ 6 s mid / ≤ 12 s min-spec; level load ≤ 2.5 s.
- Battery/thermal: 60-minute session drains ≤ 12% on mid spec; thermal governor steps 60→30 fps and reduces particle tiers before device-hot; no always-on network chatter.

### Team Size Estimate
13 core: 3 gameplay/client engineers, 1 tools engineer, 1 backend/LiveOps engineer, 2 3D/2D artists, 1 tech artist/VFX, 2 level designers, 1 game/economy designer, 1 producer (LiveOps-owning), 1 QA. Plus contract audio (the ASMR layer deserves a specialist), and shared UA/marketing from the publisher side.

## 16. Analytics Plan

### Event Taxonomy (snake_case; core set)
| Event | Key parameters |
|---|---|
| `session_start` / `session_end` | session_num_today, source (organic/push/deeplink), duration_s |
| `tutorial_step` | step_id (1–5), duration_s, completed |
| `level_start` | level_id, world, twists[], boosters_equipped[], session_num_today |
| `level_complete` | level_id, duration_s, clear_pct, tonnage, plate, clean_plate, coins_earned |
| `level_abandon` | level_id, at_clear_pct, at_second |
| `swallow_object` (sampled 1:20) | object_class, mass, tier_at_swallow, barely_fit (bool) |
| `tier_up` | level_id, tier, at_second |
| `boss_swallow` | level_id, boss_id, cinematic_skipped |
| `container_crack` | loot_type, pity_counter |
| `museum_exhibit_found` / `museum_restore` | exhibit_id, wing, rarity, coins_spent |
| `wing_complete` | wing_id, days_since_install |
| `rv_offer_shown` / `rv_start` / `rv_complete` | placement, session_num_today, daily_rv_count |
| `interstitial_shown` | levels_since_last, seconds_since_last, session_num_today |
| `iap_initiate` / `iap_complete` | sku, price_usd, trigger_surface |
| `event_join` / `event_milestone` | event_id, milestone, ghost_bracket_rank |
| `streak_tick` / `doggy_bag_used` | streak_count |
| `share_export` | type (postcard/gulp_clip/challenge_link), exhibit_id |
| `push_open` | campaign_id, hours_since_send |

### Funnels
1. **Install → habit:** install → `tutorial_step`(1..5) → first `boss_swallow` → session 2 same day → D1 return. Alert thresholds per step; tutorial step-4 completion is the ≥95% gate.
2. **Level funnel (per level_id):** start → complete/abandon, with `at_clear_pct` histograms — the difficulty drop-off monitor: any level with abandon >6% or (timed) miss >20% is auto-flagged to the level-design dashboard within 24 h and hotfixable via RC (object density, timer +15 s).
3. **Monetization funnels:** `rv_offer_shown` → `rv_start` → `rv_complete` per placement (fill and completion rates); shop_open → sku_view → `iap_initiate` → `iap_complete`; pass view → purchase by season day.
4. **Museum funnel:** first museum visit → second visit (≥60% target) → first restore → wing 50% → `wing_complete`.

### KPI Table (targets, hybrid-casual honest bands)
| KPI | Target band | Notes |
|---|---|---|
| Tutorial completion | ≥95% | Step-instrumented |
| Time-to-fun | <20 s | Install tap → first swallow |
| D1 / D7 / D30 | 40–47% / 12–16% / 5–8% | Museum-active cohort expected +3–5 pts over band midpoints — the meta is the plan to beat genre norms |
| Avg session / sessions per day | 6–10 min / 4–6 | Queue-context bimodal is expected |
| Ads per DAU | 8–12 (5–7 INT + 3–5 RV) | Fatigue guardrails in Section 8 |
| RV completion rate | ≥92% per start | Placement health |
| Level abandon (all) | <3% | Flow integrity |
| Payer conversion (D30 cum.) | 1.5–2.5% | Cosmetics + pass |
| ARPDAU | $0.10–$0.18 | Ads $0.07–0.12 / IAP $0.03–0.06 |
| Museum: D7 players with ≥3 restores | ≥45% | The meta-adoption north star |
| Share exports / DAU | ≥2% | Organic engine health |

### Cohort & LTV Methodology (brief)
Weekly install cohorts by store, geo tier, and UA channel; retention curves fit day 1–28 with power-law extrapolation to D90/D180; LTV = ad LTV (impressions/DAU × eCPM by geo, discounted for fatigue-driven decay) + IAP LTV (conversion × ARPPU with season-pass renewal modeled at 55%). Museum-adoption and ghost-participation are tracked as leading indicators: both must show ≥1.5× retention lift in soft launch for the hybrid thesis to be confirmed; UA bids key off predicted D7 by creative theme (barely-fits creatives vs. museum creatives).

## 17. A/B Testing Ideas

Each experiment ships to 10% cohorts minimum 14 days unless noted; guardrails are the metrics that must not degrade beyond noise (±2% relative unless stated).

1. **Interstitial start gate.** If we move the first interstitial from level 8 to level 5, then ads/DAU rises ~8% because impressions begin earlier — but D1 likely falls as the fun-first promise weakens. Guardrails: D1 (−1 pt absolute max), tutorial-day session 2 rate. Expected outcome: keep 8; run to price the promise.
2. **Wobble telegraph intensity.** If we increase the "almost fits" wobble amplitude 30%, then barely_fit swallow attempts rise and session length +5%, because anticipation sharpens (Reward Prediction). Guardrails: level abandon, motion-sickness settings adoption.
3. **Missed-rares tease count.** If the end screen shows 3 missed rares vs. 1, then replay rate rises ~10% via a wider curiosity gap. Guardrails: next-level start rate (tease must not overwhelm forward momentum), session length.
4. **Endowed exhibit timing.** If the scripted gnome lands in level 2 vs. level 5, then museum first-visit and D7 rise via earlier endowed progress. Guardrails: tutorial completion, time-to-fun.
5. **Big Gulp RV placement.** If Big Gulp is offered on the pre-level card vs. only in the booster tray, then RV/DAU +0.5 because the moment of intent is caught. Guardrails: booster coin-purchases (cannibalization <15%), INT impressions.
6. **Container "nothing" rate.** If nothing-outcomes drop from 21% to 12% (coins redistributed), then container-crack rate and session count rise (richer variable reward) — or generosity flattens the thrill. Guardrails: coin inflation (balance percentiles), museum-roll perceived value via Night Shift RV uptake.
7. **Starter bundle trigger.** If offered at level 12 vs. level 16, then D14 starter conversion rises with earlier wardrobe desire. Guardrails: D7 (no perceived sell-pressure), No-Ads conversion.
8. **Level length median.** If world 2+ levels target 150 s vs. 120 s, then per-level satisfaction (Plate engagement) rises but sessions/day may dip below the ad model's needs. Guardrails: sessions/day ≥4 median, ads/DAU floor 8.
9. **Streak forgiveness depth.** If Doggy Bags accrue 2/week vs. 1, then streak survival and D30 rise without dulling the streak's meaning. Guardrails: daily-active pattern (sessions must not consolidate into binge days), streak-reward claim rate.
10. **Season pass price point.** If Curator Pass tests $4.99 vs. $6.99 (geo-split, US/UK only), then revenue per passholder rises 40% at an acceptable conversion cost only if elasticity <0.5. Guardrails: pass conversion (−20% relative max), D30 of pass viewers, review sentiment.
11. **Boss silhouette visibility.** If the level card hides the boss silhouette entirely, then curiosity may rise ("what's in there?") or motivation may fall (no goal image). Guardrails: level start rate, mid-level abandon.
12. **Weekend ×2 scope.** If ×2 coins extends to container loot (not just completion pay), then weekend sessions rise but inflation risk triggers. Guardrails: coin balance p90 (<25,000 auction threshold breach rate), skin purchase cadence stability.

## 18. Expansion Ideas

### Next 3 Months (post-global)
1. **Dinner Clubs** (guild-lite, Section 11): shared City Buffet multipliers and a club museum annex — the cheapest belonging layer available.
2. **Gift system:** 1 booster/day to a friend; ping respects notification caps; measurable K-factor lever.
3. **Weekly Rewind:** a Sunday recap card (tons eaten, best gulp clip auto-saved, exhibits found) built for one-tap sharing — compounds the postcard engine.
4. **Remix expansion:** Second Helpings variants with mutators (mirrored maps, "everything is slightly too big" mode) to stretch the level bank during the first content crunch.

### Next 6 Months
5. **Deep Sea + Cosmos back-half arcs:** worlds 7–8 (Volcano Isle: lava flows re-melt debris; Sky Harbor: airship docks with wind-drift floaters), each with wing, boss, and twist.
6. **Co-op Buffet:** live two-player one-diorama mode prototyped behind a flag; ship only if session-length lift >15% in test cohort — sync play is expensive and this audience is async-first.
7. **Museum Curator Tours:** a 60-second auto-camera walkthrough of your museum with plaque voiceover (voice-pack narrated) — the shareable artifact, upgraded to video.
8. **Voice-pack studio expansion:** celebrity-adjacent archetype packs (noir detective hole, nature-documentary narrator) — top-tier cosmetic revenue with real comedic value.
9. **Boss Rush event format:** six boss objects back-to-back with escalating start tiers; ladder-scored; reuses existing showcase assets.

### Next 12 Months
10. **Creator levels (curated):** in-house editor opened to invited community creators; submissions curated into "Community Cookbook" weekly slots — pipeline relief plus community ownership.
11. **The Traveling Exhibition:** a cross-promotional museum wing where partner-brand absurd objects (tasteful, clearly labeled) appear as swallowable rares — sponsorship revenue without ads.
12. **Hole Pets:** a tiny companion hole that orbits and eats crumbs the player misses; cosmetic + light QoL, sold as bundles; strict guardrail — never auto-plays the game.
13. **AR Museum:** place your museum on a real table via ARKit/ARCore and film through it — a marketing spike more than a retention system, timed to anniversary.
14. **Narrative plaque arcs:** serialized joke-lore across seasonal wings (who keeps losing these satellites?) rewarding long-term collectors with payoffs, not power.

## 19. Risks

| Risk | Why it could kill the game | Early-warning metric | Prevention / mitigation |
|---|---|---|---|
| **Novelty churn** (genre's core disease; our audience is churn-prone) | The verb saturates in days; without a reason to stay, D7 collapses to hypercasual baseline and UA math dies | D3→D7 curve slope vs. soft-launch model; museum first-visit→second-visit <50% | The museum thesis IS the mitigation: twist cadence (new mechanic every 6–10 levels), Thursday drops, and wing-completion arcs; if museum adoption lags, pivot endowment earlier and surface wings harder (A/B #4) |
| **Ad fatigue** (highest ad load in the series) | 8–12 ads/DAU is revenue-critical but one bad week of pacing turns sessions/day from 5 to 2 | Sessions/day trend by ad-exposure decile; INT-adjacent session-end rate >8%; store reviews mentioning ads | Hard caps + never-moments in code review; session-5 frequency halving; No-Ads visibility for the heaviest players; RV mix shifted upward (voluntary inventory) if INT fatigue signals fire |
| **Difficulty spikes** | A mis-tuned timed level or starved tier curve reads as unfair, and this audience uninstalls rather than retries | Per-level abandon >6%; timed miss >20%; RC dashboard auto-flags within 24 h | Bot validation pre-ship; RC hotfix levers (density, timer, assist threshold); hard band capped at 15% of levels; assist system invisible and ego-safe |
| **Content exhaustion** | 5 levels/week forever is a treadmill; if the bank empties, the Thursday ritual — our habit anchor — breaks | Level bank runway <3 weeks; levels-per-designer-hour trending down | Kit-bash pipeline + Second Helpings remixes (near-zero-cost content); Curator's Choice and creator levels add non-staff supply; bank runway is a standing production KPI |
| **Economy imbalance** (soft-currency inflation) | Coin oversupply makes skins trivial, killing both the wardrobe IAP floor and the restoration ritual | Coin balance p90 >25,000; skin sell-through falling while balances rise | Scaling restoration costs, weekend ×2 scope limits, Curator's Auction drain, quarterly economy audit against the ≤1.15× payer-speed rule |
| **Sensory habituation** (the GLOMP stops landing) | The signature moment dulls with repetition; satisfaction decays invisibly while metrics still look fine — until they don't | Barely-fit attempt rate declining cohort-over-cohort; haptics/sound-off adoption rising | Tier-audio escalation, per-world SFX variants, boss-gulp uniqueness per world, reward-sound tiering reserved (Discovery Motif never diluted); quarterly "juice review" with fresh-player labs |
| **UA saturation & lookalike confusion** | Hole-verb creatives compete with entrenched io titles; players install expecting PvP and churn on mismatch, or CPI climbs past model | CPI trend by creative theme; D1 by creative (mismatch shows as theme-level D1 gap >8 pts) | Creative strategy leads with what only we have (museum reveals, barely-fits strain, boss cinematics); store page sets level-based expectation explicitly; UA bids keyed to predicted D7 by theme |
| **Physics performance on low-end Android** | 300 rigidbodies on a $120 phone melts frame rate; T2/T3 geos are our volume | Frame-time p95 by device cluster; thermal throttle events/session >1 | Simulation LOD + pooling from day one; min-spec 30 fps lock with Low effects tier; device-cluster dashboards; content rule — bot perf pass required per level |
| **Platform ad-policy shifts** | A mediation or store policy change (e.g., interstitial timing rules) could cut ad ARPDAU 20% overnight | Policy bulletins; eCPM discontinuities by network | Mediation redundancy (MAX + 2 backup networks integrated), IAP mix growth path (55/45 target), and the No-Ads SKU as a hedge that already monetizes ad-averse players |

## 20. Production Roadmap

| Phase | Duration | Team | Goals | Exit criteria |
|---|---|---|---|---|
| **Pre-production** | 6 wks | 5 (creative dir., eng lead, artist, designer, producer) | Swallow-feel prototype on device; art target ("one perfect block"); economy spreadsheet v1 | The barely-fits gulp makes testers grin on video; 30 fps on min-spec with 200 bodies; greenlight review |
| **Prototype (CPI probe)** | 4 wks | 6 | 8 levels, fake-door UA test with 3 creative themes | CPI ≤ $0.60 on best theme (T1 Android); clip-through >35% on barely-fits creative; D1 raw ≥35% on probe build |
| **Vertical slice** | 8 wks | 9 | World 1 (30 levels), museum wing 1 with restoration, wardrobe v1, tier audio, Daily Buffet | Internal D1 proxy (day-2 return in playtest panel) ≥50%; tutorial ≥90% no-help completion; museum second-visit ≥60% in labs |
| **Alpha** | 8 wks | 12 | Worlds 1–3, full twist set through vaults, events framework + Monster Appetite, ads integrated with caps, cloud save | Content-complete for soft launch scope; crash-free sessions ≥99.3%; ad caps verified in QA harness; economy sim matches spreadsheet ±10% |
| **Beta / tech soft launch** | 6 wks | 13 | 2 geos (PH, CA-Android): stability, funnel instrumentation, load/perf | Crash-free ≥99.6%; tutorial ≥95% live; TTF <20 s p75; level funnel clean through world 1 |
| **Soft launch (KPI)** | 8–10 wks | 13 | 4 geos (+US-Android 10%): retention, monetization, UA scaling tests; 3 iteration cycles planned | **Gates below** |
| **Global launch** | 2 wks ramp | 13 + publisher UA | Feature pitch to stores, creative library (12 ads), day-1 LiveOps calendar armed | Store featuring secured or declined; 6-week level bank; on-call rota staffed |
| **Post-launch LiveOps** | Ongoing | 13 core | Section 9 cadence; quarterly expansion beats (Section 18) | KPI dashboard green 4 consecutive weeks → begin expansion hiring |

### Soft-Launch KPI Gates (kill / iterate / scale)
- **Kill** (after 3 full iteration cycles): D1 <36% OR D7 <9% OR CPI >$1.20 on all themes with predicted D90 LTV:CPI <1.0 — the hybrid thesis is falsified; salvage the museum tech for the series.
- **Iterate** (default): D1 36–42%, D7 9–12%, ads/DAU 6–8, CPI $0.60–$0.90 — ship the top 2 backlog fixes per cycle (museum endowment timing, ad pacing, twist cadence) and re-measure on fresh cohorts.
- **Scale:** D1 ≥42%, D7 ≥12%, D30 ≥5%, ads/DAU ≥8 with sessions/day ≥4, ARPDAU ≥$0.10, CPI ≤$0.70 blended, D7 ROAS ≥25% (payback model D90 ≥100%) — release UA budget in 3 steps (×2 weekly) while gates hold.

### Total Timeline & Team
Roughly **42–46 weeks** from kickoff to global launch (11 months, with the CPI probe as the cheap early kill-point), ramping 5 → 13 people. The bet, stated once more in plain terms: the hole verb buys cheap installs; the barely-fits gulp makes day one unforgettable; and the Museum of Swallowed Things turns a snack into a habit worth keeping.
