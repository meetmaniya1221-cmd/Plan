# Shelf Life — Game Design Document

*A cozy shelf-sorting puzzle where every triple-match tidies the shop — and every tidy shop grows, star by star, into a five-department merchant empire.*

| Field | Value |
| --- | --- |
| Working Title | Shelf Life |
| Genre | Casual triple-match shelf-sorting puzzle ("goods sort") |
| Platform | iOS / Android |
| Orientation | Portrait, one-thumb |
| Business Model | Free-to-play hybrid: rewarded + interstitial ads, booster IAP, Merchant Pass |
| Target Avg. Session | 12–18 minutes |
| Document Version | 1.0 |
| Date | August 2026 |

---

## 1. Game Overview

### Core Idea
Shelf Life is the shopkeeper fantasy compressed into a thumb. The player inherits a small, half-stocked corner store bathed in golden-hour light. Its shelves are a lovable mess: jam jars wedged between teddy bears, soda cans behind potted ferns. The player drags one plump, toylike 3D item at a time into any open slot; the moment three identical goods share a shelf row, they hop, align, and pack themselves into a branded box with a paper rustle and a soft "thock" — the box slides off to the stockroom and the shelf breathes. Clear every item from the display and the shift is done.

The tension is spatial, not temporal. Open slots are scarce, and every greedy move clogs a shelf. The player is constantly making small, readable trade-offs — park this second teddy bear now, or dig out the third jam first? — and the game answers every correct read with the tidy-away animation, the single most engineered moment in the product. Wins earn Merchant Stars that renovate and expand the store itself: Grocery grows into Bakery, Toys, Garden, and finally Boutique, each with its own goods catalog, fixtures, and ambient customers.

Why now: the goods-sort category has proven one of the strongest hypercasual-to-hybridcasual graduations of the past three years, but most entries stop at the board. Shelf Life pairs the category's proven sort loop with the two deepest retention engines in casual — a collection catalog and a renovation meta — inside one coherent fiction: everything you sort is inventory, and inventory builds the shop. The audience already exists; the elevated, ownable version of the fantasy does not.

### Target Audience
- **Demographics:** 30–55 years old, ~70% female, US/UK/DE/JP/BR priority markets. Plays on the couch in the evening, frequently as a TV second screen; also lunch breaks and commutes.
- **Motivation profile:** "everything in its place" tidying satisfaction, low-stress mastery, decorating and nesting pleasure, gentle collecting. Competition is welcome only in optional, percentile-framed doses.
- **Player archetypes:**

| Archetype | Share (est.) | What they come for | Design answer |
| --- | --- | --- | --- |
| The Tidier | 40% | Order restored, ASMR pack-away | Feel-first tidy animation, no hard timers |
| The Collector | 25% | Completing product catalogs | Delivery Boxes, gold-label goods, display case |
| The Decorator | 20% | Watching the shop grow prettier | Renovation tasks, fixtures, seasonal storefronts |
| The Quiet Competitor | 15% | Beating own bests, event ladders | Clean Sweep ratings, Sunday Market percentiles |

- **Comparable audiences (not comparable designs):** players of tile-matching board games with home-renovation metas; viewers of restocking/organization short-form video; puzzle players who lapsed from match-3 because of lives pressure.

### Why People Will Love It
1. **The tidy-away is a guaranteed micro-reward** — every triple-match delivers a 0.9-second ASMR payoff of order restored (Peak-End engineering at 30-second intervals).
2. **The mess is never hostile.** Slot scarcity creates thought, not panic; there is no clock on the standard board (Flow protection).
3. **Their effort becomes a place.** Stars turn into shelving, signage, and a bell over the door — visible, cumulative, theirs (Endowed Progress + ownership).
4. **The catalog wants completing.** Themed product sets (Preserves, Plush Pals, Garden Greens) with rare gold-label centerpieces give the Collector an always-open goal (Collection Psychology, Zeigarnik).
5. **Every delivery box is a small unknown** — variable rewards inside a fiction that justifies them perfectly: it's a delivery, of course you don't know what's inside.
6. **Rescue feels heroic, not extortionate.** One slot left, shelves creaking, and a save-me option that respects the player (Loss Aversion with guardrails).
7. **It respects a 3-minute window and rewards an 18-minute soak** — one level is a complete satisfying unit; a whole evening never hits a wall.
8. **Ribbon-cuttings.** Department openings are confetti-and-customers celebration moments players screenshot and share.

### Core Gameplay Loop (30–90 seconds)

```
SEE the mess ──► PLAN a pocket ──► DRAG to slot ──► TRIPLE-MATCH ──► SLOTS FREE
   ▲                                                                    │
   │            (haptic tick,        (hop, align, pack, "thock",        │
   │             squash pickup)       box slides to stockroom)          ▼
CLEAR THE DISPLAY ◄── pressure falls, next pocket opens ◄───────────────┘
   │
   ▼
WIN: +25 coins, +1 Merchant Star, +1 Packing Slip ──► SPEND: renovation task / open Delivery Box
```

Beat-by-beat: (1) Read the board — 2–4 seconds of scanning plump, instantly nameable goods. (2) Spot a pair and hunt the third; the pair glints softly every 8 seconds. (3) Drag with one thumb; item squashes on pickup, ticks on placement. (4) Third item lands — the row hops in unison, aligns, packs into a branded box, slot pressure visibly drops. (5) Repeat under slowly rising scarcity; the last three items get a subtle slow-motion pack. (6) Win screen: star, coins, slip; one tap flows into a renovation task or a box opening, then straight into the next shift.

## 2. Psychology Analysis

The design's spine: **the tidy-away animation is the dopamine event.** Every other system — boxes, stars, catalogs, departments — exists to give that half-second of restored order a past (what you've built) and a future (what you'll complete). Six principles below are load-bearing (Variable Rewards, Zeigarnik, Endowed Progress, Loss Aversion, Collection Psychology, Peak-End); the rest are supporting structure. Every principle is implemented in a specific screen or moment of Shelf Life, and each carries a player-benefit and a business-benefit.

### Variable Rewards
The Delivery Box is the game's honest slot machine. Every level win earns 1 Packing Slip; 3 slips summon a delivery — the box thuds onto the stockroom counter, shakes for 600 ms, and opens into 3 goods cards for the Product Catalog: 78% common, 18% rare, 4% gold-label (remote-config tunable). In-level, roughly 1 in 9 boards spawns a shimmer-wrapped gold-label item whose match pays 3x coins. Player benefit: anticipation with zero downside — every box helps a set. Business benefit: box cadence (3–4/day for engaged players) is the strongest same-day re-entry driver; opening a box within 2 hours of a session end correlates with a second session, so one slip is always left "almost complete" (see Zeigarnik).

### Zeigarnik Effect
Two of three is the game's signature open loop, deployed at three scales. On the shelf: a row holding 2 matching jams is psychologically unfinished — the pair glints every 8 seconds, and playtests should confirm players clear pairs before exiting. In the wallet: slip counter sits at 2/3 by design at most session ends (win rewards are sequenced so the "box ready" state lands early next session, not late this one). In the catalog: set screens sort nearest-complete first, so 8/9 Preserves stares at the player above 3/9 anything else. Player benefit: always a next small thing, never a cliff. Business benefit: the 2/3-slip exit state is the single cheapest D1 lever we have; it is instrumented (`session_end_slip_state`) and A/B-protected.

### Goal Gradient Effect
Effort accelerates near a finish line, so every finish line in Shelf Life renders proximity loudly. The renovation checklist shows "3 of 4 tasks" with the final task's star cost pre-highlighted; the department progress ring thickens and warms in color over its last 15%; on the board, when ≤6 items remain, the camera pushes in 4% and the pack-away tempo quickens ~10%. Player benefit: endings feel like sprints, not slogs. Business benefit: the design target is +2 extra levels played when a player is within 2 Merchant Stars of a renovation task (measured via `task_proximity` cohort analysis); star costs are tuned so a session usually ends 0–2 stars short of something.

### Endowed Progress
The shop is never at 0%. On first open, the store stands **12% renovated**: walls painted, one brass sign lit, three fixtures assembled, and the renovation checklist already shows two tasks pre-completed "by the previous owner." The first player-funded task costs exactly 1 star — earned from Level 1. Player benefit: they inherit momentum instead of an empty lot; the fantasy is *continuing* a beloved shop, not bootstrapping one. Business benefit: endowed-progress framing reliably lifts early completion behavior; our implementation ties it to D1 (target 46–52%) by guaranteeing the first ribbon-worthy moment (Grocery aisle relit) inside session one, minute ten. The 12% figure is remote-config tunable and A/B slated (8% / 12% / 20% arms).

### Loss Aversion
The near-miss is choreographed, never cruel. When open slots fall to one, the board enters **Shelf Jam** state: shelves creak, the camera tightens, ambient music thins — a felt "about to lose what I've sorted" moment. The rescue ladder: (1) undo last move (free, 3/level); (2) save-me — a temporary extra shelf row for 30 seconds via one rewarded ad or 12 gems, capped once per level; (3) accept the fail. Critically, a fail never touches meta progress: stars, slips, and catalog cards already earned stay earned; only the board resets and the Perfect Shift streak is at risk — and even that is protected by a daily Rain Check token (Section 7). Player benefit: stakes without dread. Business benefit: save-me is the highest-intent rewarded placement in the genre (35–45% acceptance at Shelf Jam), and the fairness guarantee is what keeps 40-something players from churning after their first fail spike.

### Curiosity Gap
Wrapped goods arrive in kraft paper and string — the player cannot know what's underneath until a match occurs on an adjacent slot, which tears the wrap with a paper-rip sound. Placement decisions around mystery items are the game's purest curiosity engine. At meta scale: locked departments show as papered-over windows with an "Opening Soon" sign and silhouetted fixtures; catalog pages show grayed silhouettes of unowned goods. Player benefit: the next reveal is always one good decision away. Business benefit: curiosity gaps drive the mid-session "one more level" decision; wrapped-item levels (from Level 12) show measurably longer sessions in genre analogues, and department teasers convert directly into star spending.

### Completion Bias
The win condition is literally a countdown to empty: a "Goods Remaining: 14" counter with the last three items packed in gentle slow motion. Renovation tasks come in checklists of exactly 4 (never 7 — short lists get finished); catalog sets are 9 goods; daily Shift Tasks are 3. Everything visible is finishable within a horizon the player can feel. Player benefit: constant closure — the tidier's core pleasure. Business benefit: completion cadence maps to session count (3–4/day target); the analytics plan tracks `checklist_abandon_rate` and any list format that trends >25% abandoned gets shortened, not decorated.

### Flow State
Difficulty in Shelf Life is a single readable variable — slot scarcity relative to item census — which makes flow tunable per level with surgical precision. Standard boards have no timer; the only time pressure ever introduced is the cold-chain variant (match within N moves, N generous at 10–14), gated to Level 38+ and always visually gentle (frost meter, no klaxon). Levels run 2.5–4 minutes; input is one thumb; interstitials never interrupt a board in progress. Player benefit: the absorbing, thought-filled calm this audience explicitly seeks in reviews of neighboring games. Business benefit: flow protection is why 12–18 minute sessions are attainable; every design change that adds mid-board interruption is rejected by policy.

### Peak-End Rule
Each session is engineered to peak late and end warm. Peak: the final cascade — clearing a display always ends in at least one multi-row pack-away (level scripts guarantee the last three goods form a match rather than a leftover). End: the win screen's star flies to the shop meter, and when a renovation task or ribbon-cutting is affordable, the game offers it *now* — sessions that end on a ribbon-cutting (confetti, customers streaming in, bell chime) are the best memory we can leave. After any fail, the next board is drawn from the breather pool so no session ends on two losses. Player benefit: they remember the confetti, not the clog. Business benefit: peak-end shaping is a direct D1/D7 input; `session_last_event` distribution is a tracked KPI (target: ≥55% of sessions end on win/box/task, <10% end on fail).

### Collection Psychology
The Product Catalog is a stamp album wearing a shop apron. Goods come in themed sets of 9 (6 common, 2 rare, 1 gold-label): Preserves, Plush Pals, Fizz & Pop, Garden Greens, Morning Bakery, and 40+ more across departments and seasons. Cards drop from Delivery Boxes; duplicates auto-convert to 15 coins. Completing a set awards 20 gems, a booster, and — the real prize — the set physically appears on a display case in the stockroom, browsable and shareable. Seasonal catalogs rotate (retiring sets return the following year, stated in-UI). Player benefit: a collector's shelf that is also literally a shelf. Business benefit: collection depth is the primary D30 system (target 8–12%); box demand keeps slips valuable, which keeps wins valuable, which keeps sessions frequent. A pity rule guarantees a new (non-duplicate) card at least every 4th box.

### Competence, Autonomy & Mastery (Self-Determination Theory)
**Competence:** each new shelf mechanic (crates, belts, cold-chain) follows a teach → practice → mix arc (Section 6), and the HUD's Clean Sweep rating (win with 3+ slots still open) makes skill visible without shaming its absence. **Autonomy:** players choose which renovation task to fund next (always 2+ affordable-ish options), choose department order after Bakery within a light constraint graph, and choose storefront skins freely. **Mastery:** long-term stats page — average spare slots, belt saves, career gold-labels — plus Expert-band levels that reward pair-parking plans three moves deep. Player benefit: the game keeps feeling *learned*, not endured. Business benefit: SDT satisfaction is the anti-churn foundation under everything; autonomy in renovation order alone meaningfully lifts meta engagement in genre analogues.

### FOMO
Deployed softly and honestly. Seasonal catalogs (e.g., Harvest Week's Orchard Pantry set) are available for the event's 9 days, clearly labeled "returns next autumn." The Merchant Pass's premium catalog is exclusive for 12 months, then enters the general box pool — stated at purchase. Weekly Sunday Market ladders end Sunday midnight with a visible timer. Never used: countdown timers on real-money purchases under 24 hours, "last chance forever" framing, or expiring hard currency. Player benefit: seasonal texture and reasons to return, without anxiety. Business benefit: event-window urgency concentrates play (event days target +18% DAU) while the honesty policy protects the trust this demographic churns over when violated.

### Habit Formation
Cue → routine → reward, mapped to the couch. **Cue:** the 18:30 local push ("The evening delivery just arrived") lands at the audience's natural wind-down; in-world, the shop's day/night lighting shifts to lamplit evening at the same hour, making the game itself a cozy evening object. **Routine:** the stabilized 15-minute session — 3–4 levels, 1 box, 1 renovation task (Section 3). **Reward:** variable (box contents) + cumulative (visible shop growth) + terminal (ribbon-cuttings). The game is fully playable muted for TV-second-screen use — haptics and visuals carry all feedback — because the real habit anchor is *television time*, and we design to share it rather than fight it. Business benefit: habit stability is the D7→D30 bridge; the cue push is capped and value-first (Section 7) so the habit stays welcome.

### Reward Prediction (Anticipation vs. Delivery)
Dopamine rises on the *prediction*, so every reward telegraphs before it pays. The third item's drag toward a pair triggers a 300 ms pre-match hop from the waiting pair — the brain completes the match before physics does. Delivery Boxes shake for 600 ms before opening; the star meter glows when a win will complete a renovation task; gold-label cards flash their rarity color a beat before the flip. Prediction *error* is reserved for genuine surprises: a wrapped item revealing a needed set-card good, an unannounced bonus box on the 7th daily win. Player benefit: savoring, not just receiving. Business benefit: telegraphed rewards raise perceived generosity without raising actual outlay — the same economy feels ~20% richer when anticipation is staged.

### Intrinsic vs Extrinsic Motivation
The intrinsic core — the pleasure of restoring order and the pride of a growing shop — must never be crowded out by payments-for-behavior. Protections: (1) the tidy-away itself is never monetized, gated, or sped up for money; (2) rewards are presented *after* the act as celebration, never dangled *during* it as purpose (no "match 3 more for coins!" mid-board banners); (3) catalog and renovation are aesthetic/identity progress, not power — a completed set never makes boards easier; (4) Merchant Stars cannot be bought with money at any price (Section 5), so the shop is always genuinely earned; (5) boosters smooth difficulty but every level is beatable unboosted (bot-validated, Section 6). Player benefit: their shop means something. Business benefit: intrinsic-motivation protection is the LTV strategy — this demographic pays for comfort and identity in games they'd play free, and stops paying the moment the game feels like it's paying *them*.

### The Ethical Line
Shelf Life builds engagement on satisfaction, not compulsion, and commits to specific guardrails: no lives/energy system and no fail-state paywall; save-me capped at once per level; fails never destroy meta progress; no real-money countdown pressure and no fake discounts or invented "was-prices"; retiring content labeled with its return; push notifications capped at 2/day inside quiet-hours limits; interstitials never before Level 15, never mid-board, never after a fail; a monthly spend-awareness prompt at $99.99+ cumulative spend with a link to platform spending controls; and a standing design rule that any feature whose engagement gain depends on player anxiety (rather than player anticipation) is cut regardless of its metrics. The bet, stated plainly: a 40-year-old who feels respected at week one is worth more at month twelve than any dark pattern can extract by Friday.

## 3. Complete Gameplay Loop

### Stage 1 — Install (store page → first open)
Store creative sells the two promises in order: the tidy-away (6-second capture of a triple-match pack) and the shop growth (before/after renovation pan). First open: no splash-screen gauntlet — logo ≤2 s, no forced login, straight onto a live board mid-mess. **Time-to-fun target: first triple-match within 40 seconds of tapping the icon** (measured `install_to_first_match`, alarm at >60 s median). Retention job: convert the store-page promise into a felt sensation before the first distraction.

### Stage 2 — Tutorial (Levels 1–4, ~4.5 minutes)
Show-don't-tell: Level 1 opens with two jam jars already adjacent and a third one slot away — a single ghost-hand hint, no text wall. Each of Levels 1–4 teaches one idea (match, park, dig, plan) through board construction, not copy (full screen-by-screen in Section 14). Skippable for no one, invisible as a "tutorial" to everyone. Target completion ≥93%. Retention job: install→D1; the player must leave session one having felt competent, having lit the Grocery sign (first renovation), and holding 2/3 packing slips.

### Stage 3 — First Win (Level 1, ~75 seconds in)
The first cleared display triggers the full ceremony at reduced scale: slow-mo final pack, win chime, star flight to the shop meter, first coins. Immediately: the renovation checklist slides in with one task affordable *now* ("Relight the aisle sign — 1 star"). Retention job: fuse board success to shop progress within the first two minutes so the meta is never perceived as a separate chore.

### Stage 4 — Second Session (same day)
Three pulls are set during session one: (1) slip counter parked at 2/3 — one win from a Delivery Box; (2) a renovation task left 1 star short; (3) the contextual push permission ask (after the first box, when its value is self-evident) enabling the 18:30 "evening delivery" cue. The second session opens with the box thudding onto the counter within 20 seconds. Retention job: D0 second session is the strongest D1 predictor in casual; target ≥55% of installs open a second session on day 0.

### Stage 5 — Daily Habit (stabilized, weeks 1–2 onward)
The canonical 15-minute evening session, minute by minute:

| Minutes | Beat | Systems touched |
| --- | --- | --- |
| 0:00–0:30 | Open on shop; Opening Bell daily reward; box ready | Login streak, Delivery Box |
| 0:30–2:00 | Open box, slot 3 catalog cards, maybe a set completes | Collection, gems |
| 2:00–12:00 | 3–4 levels; one Shelf Jam wobble; one save-me decision | Core loop, boosters, RV |
| 12:00–14:00 | Spend stars: 1–2 renovation tasks; watch fixtures assemble | Meta, Goal Gradient |
| 14:00–15:00 | Check Shift Tasks (2/3 done), catalog nearest-complete set; exit at slips 2/3 | Missions, Zeigarnik |

Plus a 3–5 minute lunchtime micro-session (1 level + 1 task) and often a late "one more level" — 3–4 sessions/day, 12–18 minutes average. Retention job: make the routine self-cueing (evening lighting, TV compatibility) so D7 lands in the 19–23% band.

### Stage 6 — Long-Term Progression (weeks 2–8)
The department ladder paces the mid-game: Bakery ribbon-cutting ~day 9–12, Toys ~day 24–30, Garden ~day 45–55 (star costs in Section 5). Each department opens a new goods vocabulary on boards (baguettes, croissant boxes; toy trains, blocks), a new catalog family, new fixtures, and new ambient customers. Events begin at Level 22 (Sunday Market) and the Merchant Pass at Level 18. Retention job: always one department "under construction" — construction state, with scaffolding and drop cloths visible in the shop, is deliberately charming so anticipation reads as coziness.

### Stage 7 — Late Game (months 2+)
Boutique opens (~day 75–90 for engaged free players). The loop shifts from *unlocking* to *curating*: completing department catalogs, chasing gold-labels, Clean Sweep mastery on Expert boards, Sunday Market percentile climbs, and seasonal storefront theming. Grand Opening community events (Section 9) add a collective goal. Retention job: convert progression players into identity players — "my shop" as an expression, visitable and shareable (Section 11) — sustaining the 8–12% D30 band.

### Stage 8 — Endless Play (systems that never exhaust)
Four renewables: (1) the level pipeline ships 25 new levels/week indefinitely (Section 6); (2) catalogs rotate monthly and seasonally — collection is never "done"; (3) the weekly Sunday Market ladder and monthly Midnight Restock provide competitive/novelty texture; (4) seasonal storefront themes (remote-config skinnable: autumn, winter, spring, summer, plus event skins) re-dress the entire meta four+ times a year. For veterans who clear the current level frontier, **Overtime Shifts** serve procedurally assembled remix boards from the validated pattern library, awarding slips and coins (not stars) so the meta economy stays authored.

## 4. Progression System

### Phase Definitions

| Phase | Levels | Player state | What unlocks |
| --- | --- | --- | --- |
| Beginner | 1–25 | Learning the verb; charmed by tidy-away | Core sort, crates, wrapped items, cabinets, renovation, boxes, Merchant Pass (L18), interstitials (L15) |
| Intermediate | 26–120 | Habit forming; first department built | Conveyor belts, fragile goods, cold-chain, special orders, Sunday Market (L22), Stockroom Chest, Bakery + Toys |
| Advanced | 121–400 | Fluent; plans 2–3 moves ahead | Mixed-mechanic boards, Super Hard levels, Midnight Restock, Garden, Merchant Guild membership |
| Expert | 401+ | Mastery identity; catalog completionist | Triple-mix boards, Overtime Shifts, Boutique, Grand Opening leadership tiers, prestige storefront emblems |

### Unlock Schedule

| Feature | Gate | Why gated there |
| --- | --- | --- |
| Core sorting + renovation checklist | Level 1 | The fused loop is the product; no delay |
| Delivery Boxes (Packing Slips) | Level 3 | After competence, before session one ends — sets the 2/3 hook |
| Stacked crates | Level 8 | First depth mechanic once base verb is automatic |
| Wrapped (mystery) items | Level 12 | Curiosity layer after spatial confidence |
| Interstitial ads begin | Level 15 | Ad-free honeymoon protects tutorial completion ≥93% and early D1 |
| Merchant Pass visible | Level 18 | Player has seen boxes + catalog; pass value is legible |
| Locked glass cabinets + Brass Keys | Level 18 | Adds unlock sequencing to planning |
| Sunday Market (weekly event) | Level 22 | Habit exists; event adds texture, not confusion |
| Conveyor restock belts | Level 24 | First dynamic element; needs stable fundamentals |
| Fragile goods | Level 31 | Placement constraints deepen planning |
| Cold-chain items (gentle move-timer) | Level 38 | Only after flow is established; softest possible timer |
| Customer special orders | Level 45 | Bonus objectives for players who want more per board |
| Stockroom Chest (Keys) | Level 40 | Mid-game streak sink and hard-level incentive |
| Midnight Restock (monthly ladder) | Level 60 | Advanced audience; night-shift novelty |
| Merchant Guilds | Level 80 | Social after solo identity is formed |
| Overtime Shifts (endless remix) | Level 400 or frontier | Safety valve for outpacing the pipeline |

### Difficulty Scaling Rules
- Difficulty = f(open-slot ratio, item variety count, buried fraction, dynamic elements). Slot ratio is the master dial: Beginner boards start at 1 free slot per 2.2 items due; Expert reaches 1 per 3.6.
- New mechanics always debut on an Easy-band board (teach), get 3–5 practice levels, then join the mixing pool no earlier than 12 levels later.
- Post-fail adaptive ease: after 2 consecutive fails on one level, item census quietly shifts one variety friendlier (remote-config tunable, on by default; never announced, never reversed mid-level).
- Payer/non-payer parity: difficulty targets are validated boosted *and* unboosted; boosters compress time-to-win, never define possibility.

### Reward Pacing (cadence of big moments)
- Every ~30 seconds: a triple-match pack-away. Every level (~3 min): star + slip + coins. Every 3 wins: a Delivery Box. Daily: 1–2 renovation tasks funded. Every 2–3 days: a catalog set completes. Every 8–12 days (early) to 3–4 weeks (late): a department ribbon-cutting. Weekly: Sunday Market result. Monthly: flagship event finale + new catalog family.
- Rule: no dead week. If a player's projected star flow leaves >9 days between ribbon-worthy moments, mid-tier celebrations (fixture ensembles, storefront awning reveals with mini-fanfare) are inserted into that department's task list.

### The Skill Curve
The trained skill is **slot economy**: (1) *pair parking* — holding pairs adjacent so any third completes instantly; (2) *dig sequencing* — excavating crates in an order that never strands a heavy item beside fragile stock; (3) *belt timing* — matching against conveyor cadence so restocks land into planned pockets; (4) *order triage* — deciding when a customer special order is worth slot risk. Mastery is made visible through the Clean Sweep rating (win with ≥3 slots open), the spare-slot personal best per level, and career stats (belt saves, gold-labels matched). Advanced players' fluency is honored with Super Hard boards flagged by a brass "Manager's Special" tag — opt-in pressure, never ambush.

## 5. Economy Design

### Currency Map

| Currency | Type | Primary earn | Primary sink | Engaged F2P daily earn | Pinch point |
| --- | --- | --- | --- | --- | --- |
| Coins | Soft | Level wins, missions, dupes | Boosters, fixture variants | ~600 | Pre-hard-level booster buys |
| Gems | Hard | Set completions, milestones, IAP | Save-me, booster top-ups, skins | 8–12 | Shelf Jam save-me |
| Energy | — | Deliberately none | — | — | — |
| Boosters (x4) | Consumable | Ads, pass, missions, coins/gems | Board smoothing | ~1.2 earned free | Hard/Super Hard bands |
| Packing Slips | Ticket | 1 per win (cap 12/day) | Delivery Box (3 slips) | 9–12 | Evening "one slip short" |
| Stockroom Keys | Key | Hard wins, 5-win Perfect Shift | Stockroom Chest (3 keys) | 0.7 | Chest at 2/3 keys |
| Merchant Stars | Special (meta) | 1/2/3 per win by band | Renovation tasks (1–6) | ~14 | Department final tasks |
| Loyalty Stamps | Season | Shift Tasks, Ledger Goals | Merchant Pass tiers | ~120 | Late-season tier push |

### Coins (Soft Currency)
- **Earn:** 25 per standard win; +5/+10/+15 Perfect Shift streak bonus at 2/3/5 wins; hard wins 40; missions ~150/day; Opening Bell average 60/day; duplicate catalog cards 15 each (~90/day mid-game); event payouts.
- **Sinks:** in-level boosters (Universal Swap 250, Restock Pause 350, Magnet 400, Extra Shelf Row 600); cosmetic fixture *variants* (walnut vs. painted shelving, awning stripes) 800–2,500; event fee none — events are always free to enter.
- **Pressure math:** engaged day earns ~600; one boosted hard attempt (~650 in boosters) or one fixture variant purchase keeps the wallet honest. Target median balance day 30: <4,000 (alarm at >9,000 — inflation).
- **Anti-inflation levers:** fixture-variant shop rotates weekly with escalating rarity tiers; booster prices step +10% per band era (remote-config); duplicate-card coin value halves during double-drop events.

### Gems (Hard Currency)
- **Earn (free):** catalog set completion 20; renovation milestone (every 5th task) 15; achievements; pass free track ≈150/season; net 8–12/day engaged.
- **Sinks:** save-me 12; booster top-ups (Swap 12, Pause 15, Magnet 18, Extra Shelf 25); Delivery Box upgrade "pick 1 of 3 cards" 24; storefront skins 250–600; premium fixture finishes 80–200.
- **IAP ladder:** Section 8. Gem price integrity rule: no sink is ever priced to require a purchase within the first 15 levels; free flow covers ~0.8 save-me/day, which matches the Hard-band fail design.

### Energy — deliberately none
Shelf Life ships without lives or energy. Rationale: (1) the 12–18 minute soak session and 3–4 sessions/day KPI are incompatible with metered attempts; (2) the audience's most-cited churn reason in neighboring genres is lives pressure; (3) monetization here sells *smoothness* (boosters, save-me) not *access*. Stakes are supplied by the Perfect Shift streak and slip flow instead. Risk accepted: binge-then-burnout — monitored via p90 session length (alarm >45 min) and day-14 session-count decay; mitigation is content pacing, not gates (Overtime Shifts absorb binge appetite without burning authored levels).

### Boosters

| Booster | Effect | Coin price | Gem price | Free earn sources |
| --- | --- | --- | --- | --- |
| Universal Swap | Exchange any board item for the one you need | 250 | 12 | Daily free RV pick, pass, Day-5 Bell |
| Restock Pause | Freezes conveyor belts for 25 s | 350 | 15 | Missions, chest |
| Magnet | Pulls the third match to a chosen pair | 400 | 18 | Chest, events, pass |
| Extra Shelf Row | +1 temporary row for 30 s (also the save-me) | 600 | 25 | Save-me RV, Day-7 Bell, pass premium |
- Free players earn ~1.2 boosters/day across sources (RV daily pick guarantees 1); payers can hold ~3/day. Inventory cap 9 per type (anti-hoard; overflow converts to 100 coins with player-visible note).

### Packing Slips → Delivery Boxes (Tickets)
1 slip per win, earn-capped at 12/day (cap communicated as "the courier's last pickup is at midnight"); 3 slips = 1 Delivery Box, opened instantly — no timers on boxes, ever. Box yield: 3 catalog cards (78/18/4 common/rare/gold-label), plus a 20% chance of a bonus booster. Pity: guaranteed non-duplicate card every 4th box; guaranteed gold-label at least every 12th box (both remote-config). Slips never expire.

### Stockroom Keys
Earned from Hard-band wins (1) and every 5-win Perfect Shift (1); 3 keys open the Stockroom Chest: 300 coins + 1 booster + 1 slip + 8% gold-label card chance. Cap 6 keys held. Purpose: makes Hard levels *desirable* rather than dreaded, and gives streaks a tangible destination.

### Merchant Stars (Special / Meta Currency)
1 per standard win, 2 per Hard, 3 per Super Hard; event bonus stars from Sunday Market top-percentile chests. Sinks: renovation tasks 1–6 stars, escalating within each department. Department totals: Grocery completion 45 stars (partially endowed), Bakery 130, Toys 165, Garden 205, Boutique 260. **Stars are never sold for money in any bundle, ever** — the shop must be earned (Section 2, Intrinsic). Ad-doubling after wins (cap 3/day) is the only accelerator. Anti-hoard: none needed — task list always offers 2+ affordable sinks and hoarding stars has no interest yield.

### Loyalty Stamps (Season Currency)
Earned only from Shift Tasks (3×25/day) and Ledger Goals (5×60/week); ~120/day engaged. Merchant Pass tiers cost 100 stamps each, 30 tiers per 4-week season → completion at ~26 engaged days, achievable free. Season end: leftover stamps convert 10:1 to coins with a 3-day grace notice. No stamp purchases; the $4.99 pass unlocks the premium *track*, not stamp velocity (one honest exception: pass buyers get tiers 1–2 pre-stamped — endowed progress, disclosed).

### Daily Reward Table — "Opening Bell" (login)

| Day | Reward | Why |
| --- | --- | --- |
| 1 | 100 coins | Instant use |
| 2 | 1 Packing Slip | Feeds the box loop |
| 3 | 150 coins + 25 stamps | Pass tie-in |
| 4 | 1 Universal Swap | Booster taste |
| 5 | 1 Delivery Box | Mid-week spike |
| 6 | 200 coins + 1 slip | Ramp |
| 7 | 1 Extra Shelf Row + 1 Delivery Box + streak frame | Peak; resets to Day 1 with +10% coin values (cap +30%) |

### Weekly Reward Rhythm ("Ledger")

| Slot | Source | Typical weekly total (engaged F2P) |
| --- | --- | --- |
| Level wins | ~85 wins | 2,300 coins, 85+ stars, 60 slips (capped), 12 keys-band wins |
| Missions | 21 Shift Tasks + 5 Ledger Goals | 1,050 coins, ~840 stamps, 300 mission coins, 2 boosters |
| Sunday Market | Percentile chest | 300–1,200 coins, 0–3 bonus stars, 1 box (top 25%) |
| Chests/boxes | ~24 boxes, ~2 chests | 72 cards, ~5 boosters, ~1,000 dupe coins |

### Balancing Rules
- **Payer:non-payer throughput ratio ≤1.8x** on levels-per-hour in Hard bands (boosters compress retries); meta pace (stars) is intentionally ~1.0x — payers buy comfort, not the shop.
- Free save-me coverage: gem flow supports ~0.8 rescues/day; Hard-band design assumes ≤1 rescue-worthy jam/day, so free players are never structurally locked.
- Every price in this section is remote-config; launch values above. Any change >20% requires an A/B, not a hotfix.
- Cross-checks: ads/DAU 6–9 (Section 8) assumes RV placements here (daily pick, save-me, star-double, slip top-up) at realistic acceptance — economy tables already net of those grants.

### Pinch Points (deliberate, bounded)
1. **Shelf Jam save-me** — the marquee pinch; bounded by 1/level cap and free-RV alternative. 2. **Pre-Hard booster decision** — coins usually suffice; gems tempt after a fail. 3. **Evening last-slip** — one win short of a box at bedtime; bounded by slips never expiring. 4. **Season tier 27–30** — final premium rewards need consistent (not extra) play; bounded by stamps-from-play-only rule.

## 6. Level Design Philosophy

### Difficulty Curve Shape
Waves, not ramps. Levels cluster in 10-level waves: 6 Easy/Medium, 2 Hard, 1 breather, 1 wave-capper (Hard or showcase). Across waves, the median slot-scarcity dial tightens ~2% per 50 levels while the *variance* widens — late-game players feel alternating stretch and cruise, never a wall. Fail-rate telemetry re-tunes any level drifting out of band within 48 hours via item-census remote config (no client update needed).

### Banding & Target Fail Rates

| Band | Share of levels | Target fail rate | Feel |
| --- | --- | --- | --- |
| Breather | 10% | <2% | Pure tidy pleasure; post-fail guarantee pool |
| Easy | 30% | <5% | Confidence, speed, Clean Sweeps |
| Medium | 35% | 8–15% | Thought required; the flow center |
| Hard | 20% | 18–28% | Marked with a brass tag; keys live here |
| Super Hard | 5% | 30–38% | Opt-in "Manager's Special"; 3 stars; never two in a row |

### Pattern Introduction → Mastery → Mixing

| Mechanic | Teach level | Practice | Joins mixing pool | Signature challenge |
| --- | --- | --- | --- | --- |
| Base triple-sort | 1 | 1–7 | — | Slot budgeting |
| Stacked crates | 8 | 8–11 | 20 | Dig order |
| Wrapped items | 12 | 12–15 | 26 | Match-adjacent reveals |
| Glass cabinets + Brass Keys | 18 | 18–21 | 32 | Unlock sequencing |
| Conveyor restock belts | 24 | 24–28 | 40 | Cadence timing |
| Fragile vs. heavy | 31 | 31–34 | 46 | Placement constraints |
| Cold-chain (move budget) | 38 | 38–41 | 54 | Priority triage |
| Customer special orders | 45 | 45–48 | 60 | Optional risk/reward |
| Dual-mechanic mixes | 60 | — | rolling | Compound planning |
| Triple-mechanic mixes | 120 | — | rolling | Expert identity |

Rules: one new mechanic at a time; a new mechanic never debuts on a Hard board; mechanics rest (appear in ≤40% of levels) so each return feels fresh; cold-chain and conveyors co-occur only after Level 90 (highest cognitive load pair).

### Breathers, Skill-Checks, Showcases
- **Breathers** (every ~10th level, plus post-fail insertion): oversized goods, generous slots, guaranteed cascade finish — pure ASMR service.
- **Skill-checks** (Levels 25, 50, 100, then every 50): unboosted-fair tests of the wave's taught patterns; passing grants a key + a badge. These calibrate our difficulty telemetry against real skill growth.
- **Showcases** (Levels 30, 70, 150, seasonal): camera pulls wide on a special set-piece display — the holiday window, the delivery truck being unloaded — mechanically mid-band but visually lavish; designed to be screenshotted.

### Content Production at Scale
- **Planogram Editor** (in-house, web-based): designers author boards as planograms — shelf layout, item census, spawn order, mechanic placements — with live solvability preview. Throughput target: 25 shipped levels/week from 2 level designers + 1 shared tech designer.
- **Clerk Bot validation:** three automated players sweep every candidate level — Greedy (matches ASAP), Planner (2-move lookahead), Chaotic (human-error model). Ship bands: Easy = Greedy wins ≥85%; Medium = Greedy 45–65%, Planner ≥90%; Hard = Greedy ≤25%, Planner 60–75%; Super Hard = Planner 40–55%. Any level unsolvable by Planner in 200 seeds is rejected automatically.
- **Human pass:** 200-player soft-launch cohort funnels + weekly 8-person moderated playtests validate *feel* (bots can't smell frustration). Fail-rate drift >1.5x band target for 48 h auto-flags the level in the LiveOps dashboard.
- **Library discipline:** every board tags its patterns; the mixing generator for Overtime Shifts draws only from human-validated pattern pairs, so endless content inherits authored quality.

## 7. Retention System

### Daily Login — "Opening Bell"
The shop bell rings as the player opens the app; the day's reward sits on the counter (table in Section 5). Design intents: Day 2 hands a Packing Slip (feeds the box loop, not a dead coin drip); Day 5 hands a full Delivery Box to spike mid-week; Day 7 pays the premium booster + box + a cosmetic streak frame around the storefront sign. Claiming takes one tap on the way to the board — never a modal maze.

### Weekly Arc
- **Monday:** fresh Ledger Goals (weekly missions) + fixture-variant shop rotation — the "new week, new stock" feeling.
- **Wednesday:** **Gold-Label Hour** (18:00–22:00 local): gold-label box odds double 4%→8%. A small, reliable mid-week appointment.
- **Friday–Sunday:** **Sunday Market** — the weekly ladder event (score = cumulative Clean Sweeps + level wins; percentile chests Sunday midnight).
- **Sunday evening:** Ledger settlement screen — the week's stats presented as a handwritten ledger page (wins, sets completed, shop growth), ending the week on pride (Peak-End at weekly scale).

### Streaks — "Perfect Shift" (with forgiveness)
Consecutive wins build the Perfect Shift counter: +5/+10/+15 bonus coins at 2/3/5, and a Stockroom Key at 5 (then every 5). Forgiveness: one **Rain Check** token is granted daily — the first fail of the day is absorbed automatically ("The customer came back later — streak intact"), bankable to 2. Login streaks equally gentle: a missed day freezes (not resets) the Opening Bell track once per week automatically. Psychology: streaks motivate only while they feel protectable; the moment a streak's loss stings more than its maintenance delights, it churns the exact demographic we serve.

### Missions
- **Shift Tasks (daily, 3):** rotate across verbs — "Pack 12 sets of Bakery goods," "Win 2 levels with a Clean Sweep," "Unwrap 5 mystery items." Each: 50 coins + 25 Loyalty Stamps. All three: +1 Packing Slip.
- **Ledger Goals (weekly, 5):** bigger arcs — "Complete 3 renovation tasks," "Open 8 Delivery Boxes," "Finish any catalog set." Each: 60 stamps + 150 coins; all five: 1 Stockroom Key + 1 box.
- Tasks never require boosters, purchases, or ad views — missions are play-shaped, or they teach resentment.

### Achievements — "Merchant Milestones"
Tiered, permanent, brass-plaque presentation in the stockroom office: Career pack-aways (100/1k/10k/100k), Clean Sweeps, gold-labels matched, departments opened, sets completed, belt saves. Each tier: gems (5/10/20/40) + a plaque on the office wall. Purpose: a slow-burn mastery ledger for the long tail; surfaced only on completion (no nagging).

### Collections — Product Catalog (the D30 engine)
Full design in Sections 2 and 5. Retention-specific rules: the catalog screen opens on the nearest-complete set; a "New stock arriving Monday" teaser previews next week's rotation set; set completion triggers the display-case ceremony (the set assembles itself on a stockroom shelf, tidy-away style). Seasonal sets are labeled with their return window at all times.

### Events Cadence
Weekly Sunday Market (L22+), monthly flagship (rotating: Midnight Restock and themed takeovers, Section 9), quarterly community Grand Opening. Standing rule: at most one timed banner on the main screen at once; the shop never looks like a carnival midway.

### Season Structure — Merchant Pass
4-week seasons themed to the storefront skin (autumn, winter, spring, summer + event variants). 30 tiers, 100 stamps each, stamps from missions only (Section 5). Free track: coins, boosters, slips, 1 box every 5 tiers, ~150 gems total. Premium ($4.99, Section 8): the exclusive seasonal catalog set (9 goods, e.g., autumn's "Orchard Pantry"), 2x boosters, 180 additional gems across tiers, the seasonal storefront skin, and a brass nameplate cosmetic. Tier 30 capstone: a stockroom display-case *wing* for that season's sets. Missed-day tolerance: full completion requires 26 of 28 days of normal mission play; the final weekend offers a catch-up Ledger Goal worth 300 stamps.

### Limited-Time Rewards
Event-exclusive catalog sets and storefront skins are the scarcity layer; all are labeled with return windows ("returns next autumn" / "enters the general pool next season"). Hard currency and boosters are never limited-time — scarcity applies to expression, not power.

### Comeback Flows
- **Lapsed 3 days:** "Dusty Shelves" — reopening the app plays a 4-second dusting-off animation; grants 1 Delivery Box + Rain Check restored + streak frozen retroactively. No guilt copy, ever.
- **Lapsed 7 days:** "Restock Crate" on the doorstep: 3 boosters + 2 boxes + double Merchant Stars for 3 days; renovation checklist re-sorted to show the cheapest satisfying task first.
- **Lapsed 30 days:** "Grand Re-Opening" — a personal mini-event: 5 renovation tasks at half star cost for 7 days, 1 premium box, and a "what's new in the shop" walkthrough of content shipped since they left. Lapsed payers additionally receive a one-time 40%-value winback bundle (honest pricing, Section 8).

### Push Notifications
Policy: maximum 2/day; default quiet hours 21:30–09:00 local (user-adjustable); permission requested contextually after the first Delivery Box opening, framed as "want to know when deliveries arrive?"; every notification names a real, waiting game state — no vague "we miss you." Example copy (verbatim):
1. "The 6 o'clock delivery just arrived — a box is waiting on the stockroom counter." *(slips ≥3 and box unopened, sent at 18:30 local)*
2. "One jar short: your Preserves set needs a single plum jam. Tonight's boxes are looking likely." *(any set at 8/9)*
3. "The Bakery is 2 stars from its ribbon-cutting. The scissors are on the counter." *(department ≥90% complete)*
4. "Your free daily booster pick expires at midnight — the Magnet is on the tray." *(daily RV pick unclaimed, sent 19:45)*
5. "You left Level 87 with one slot open. That shelf hasn't tidied itself." *(mid-level exit in Shelf Jam state, sent next day 12:15)*
6. "Sunday Market closes at midnight — you're 40 points from the top-25% chest." *(event, within reach only)*
Never sent: purchase prompts, fail reminders, streak-loss threats, or anything during quiet hours including event endings (the event copy above sends 19:00 Sunday, not 23:50).

### Re-Engagement Beyond Push
Platform channels only where earned: iOS Live Activity for Grand Opening community progress (opt-in); Android widget showing the shop storefront + slip counter (a glanceable Zeigarnik surface); seasonal App Store feature art refreshes with the storefront skin so even the store listing signals "the shop changed."

## 8. Monetization Plan

Philosophy: monetize **smoothness, abundance, and expression** — never access, never meta progress (stars are unbuyable), never relief from manufactured pain. Every item below lists the psychology of purchase and the guardrail that keeps it fair. Projections assume the KPI bands in Section 16.

### Rewarded Video (the ad backbone)

| Placement | Trigger / cap | Psychology | Guardrail |
| --- | --- | --- | --- |
| Daily Booster Pick | 1/day, tray of 3 shown | Reciprocity + autonomy (they choose) | Always claimable; no decoy rarity |
| Save-Me at Shelf Jam | 1/level, at 1-slot state | Loss aversion peak; rescue framing | Also 12 gems; fail costs no meta progress |
| Double Merchant Stars | Post-win, cap 3/day | Goal gradient (visible task proximity) | Base star already granted before offer |
| Slip Top-Up | 1/day when slips = 2/3 at session end | Zeigarnik closure | Never shown mid-session; skippable in 1 tap |
| Box Upgrade (pick 1 of 3 cards) | 1/day at box open | Collection agency — steer toward the set | Odds identical; only choice is added |
Expected RV load: 2–3/DAU. RV is never auto-playing, never disguised as UI, and every placement's reward is stated before the tap.

### Interstitials (exact rules)
- **Start:** never before Level 15 (protects tutorial ≥93% and the honeymoon).
- **Frequency:** after every 2nd–3rd win (pattern W-W-I / W-W-W-I alternating; median 2.5), hard 90-second cooldown, max 5/session, ~4–5/day expected.
- **Never:** mid-board; after a fail; during/after renovation, ribbon-cutting, box, or set-completion ceremonies; within the first 10 seconds of a session; during events' final level; after any save-me.
- **Post-IAP grace:** any purchase silences interstitials for 24 hours (thank-you, not upsell).
- Combined ad load target: **6–9 ads/DAU** (4–5 interstitial + 2–3 rewarded), tuned per-cohort via remote config; heavy-payer cohorts see interstitials removed entirely.

### Banner Ads
None. Banners would sit inside the diorama frame, cheapening the shop's premium coziness for <3% incremental ad revenue; the visual brand *is* the retention asset. Re-evaluated only if ARPDAU underperforms band floor for 2 consecutive months in soft launch — and then only on the level-select map, never the board or shop.

### Offer Wall
Not at launch. This demographic skews low offer-wall familiarity and high support-ticket sensitivity; broken attributions would burn trust worth more than the revenue. Revisit at month 6 as a payer-excluded test behind a settings-menu entry ("Earn gems with partner offers") — pull-based, never pushed.

### Starter Pack — $1.99 (one-time)
**Contents:** 150 gems + 1 of each booster + 1,000 coins + 1 premium Delivery Box (rare+ guaranteed). Itemized in-UI value ≈ $9.40 shown as a plain receipt — no crossed-out fake "was" price. **Trigger:** after the player's first Hard-band fail past Level 12, shown once on the map (never on the fail screen), available 72 hours then permanently gone (one honest scarcity, stated). Psychology: first-purchase threshold-lowering at the first felt need; the receipt framing matches the shop fiction and this audience's value literacy. Guardrail: one per account, no re-arm, no countdown clock under 24 h remaining.

### Bundles
- **Weekend Restock — $4.99** (Fri–Sun, monthly at most): 300 gems + 3 boosters + 2 premium boxes. Psychology: ritual purchase aligned to the Sunday Market weekend. Guardrail: fixed contents and price; no personalization that punishes engagement.
- **Department Opening Bundle — $9.99** (offered in the 48 h after each ribbon-cutting): 650 gems + department-themed fixture finish + 3 premium boxes of that department's catalog family. Psychology: peak-moment celebration spending — buying *into* the new department, not out of trouble. Guardrail: purely additive/cosmetic-forward; never gates the department's content.
- **Jam Session Bundle — $2.99** (appears at most once/month when a player fails the same Hard level 3+ times): 150 gems + 2 Extra Shelf Rows + 1 Magnet. Guardrail: the level remains bot-validated beatable unboosted; bundle shown on map, never at the fail moment; difficulty is never inflated to sell it (see anti-dark-pattern list).

### Gem Ladder

| Price | Gems | Bonus | Per-gem |
| --- | --- | --- | --- |
| $1.99 | 120 | — | 1.66¢ |
| $4.99 | 330 | +10% | 1.51¢ |
| $9.99 | 700 | +17% | 1.43¢ |
| $19.99 | 1,500 | +25% | 1.33¢ |
| $49.99 | 4,000 | +33% | 1.25¢ |
Psychology: clean value laddering rewards larger commitment without whale-bait tiers ($99.99 deliberately absent at launch — this genre's LTV comes from breadth, and its absence is a trust signal). Guardrail: bonuses are permanent ladder structure, not rotating "sales."

### No-Ads — $5.99 (one-time)
Removes interstitials forever; rewarded video remains (it's opt-in value). Offered quietly in settings from Level 15, and contextually once after the 12th interstitial ("Prefer a quieter shop?"). Psychology: the audience's highest-conversion comfort purchase; buying the cozy fantasy in its purest form. Guardrail: interstitial frequency is never inflated to sell it — the cap schedule above is fixed and audited against the remote-config changelog.

### Merchant Pass — $4.99 / 4-week season
Structure in Section 7. Psychology: collection exclusivity (the seasonal catalog set) + endowed progress (tiers 1–2 pre-stamped for buyers, disclosed) + the completionist's calendar. Guardrails: fully completable free track; premium catalog enters the general box pool after 12 months (stated at purchase); no stamp sales — the pass cannot be "finished with money," only with play; purchasable retroactively on the final weekend with all earned tiers granted.

### VIP / Subscription
Deferred to post-launch (month 4+ test): **Shopkeeper's Club, $6.99/month** — daily premium box, 2x Rain Checks, exclusive monthly fixture finish, No-Ads included. Justification for deferral: subscriptions before habit stabilization cannibalize the pass and inflate refunds; test only on cohorts with D30 retention proof. Guardrail: cancel-anytime with full-period benefits; no content is ever subscription-exclusive beyond cosmetics + convenience.

### Limited Offers Policy
At most one pinned offer surface (the "Deals shelf" in the shop menu, diegetic and quiet). Personalization may select *which* honest offer appears, never its price for the same contents (no A/B price discrimination on identical SKUs within a storefront region). No offer countdown under 24 hours. No purchase flow ever interrupts play.

### Anti-Dark-Pattern Commitments
1. No fake discounts, invented anchor prices, or perpetual "sales."
2. No difficulty inflation to drive booster/bundle sales; band targets are audited monthly against the fail-rate telemetry and the remote-config changelog.
3. Stars (meta progress) are never purchasable; the shop cannot be bought.
4. No purchase prompts on fail screens or during Shelf Jam; rescue offers only surface the already-earned free/RV path first.
5. No countdowns under 24 h on real-money offers; no "last chance forever" copy.
6. Spend-awareness: monthly in-app receipt summary; a gentle check-in dialog at $99.99 cumulative/month with links to platform spend controls.
7. All odds (box rarities, pity timers) published in-app.
8. Interstitial caps are contractual UX: any experiment raising ad load beyond Section 8 caps requires explicit product-lead sign-off and a churn guardrail (Section 17).

### Projected Revenue Mix
Launch: **ads ~60% / IAP ~40%** (ads: 4–5 interstitials + 2–3 RV at blended $8–16 eCPM by geo; IAP led by starter pack, No-Ads, and pass). Month 6 target: **50/50** as pass attach (target 4–6% of MAU) and department-bundle cadence mature. ARPDAU band $0.09–$0.14 (Section 16); payer conversion target 2.2–3.5% of MAU; Merchant Pass renewal ≥55% season-over-season.

## 9. LiveOps Roadmap

### Weekly Cadence
- **Monday:** Ledger Goals reset; fixture-variant shop rotation; catalog "new stock" set enters boxes.
- **Wednesday:** Gold-Label Hour (18:00–22:00 local, double gold-label odds).
- **Friday 00:00 – Sunday 24:00:** Sunday Market ladder (percentile chests; cosmetic market-stall storefront dressing all weekend).
- Weekly content drop: 25 new levels appended to the frontier.

### Monthly Cadence
- One **flagship event** (9–10 days, mid-month): rotating between **Midnight Restock** — the night-shift ladder where the shop goes dark, goods glow in the dark, and levels run on lamplight boards with an exclusive "Nightshade" catalog set — and themed takeovers (see holidays).
- One **catalog family** release (24–30 goods across 3 sets) aligned to the newest department's fiction.
- One **community weekend** every 6–8 weeks: **Grand Opening** — a global star-drive where everyone's wins contribute to opening a new department/annex for all players, with personal contribution tiers (Bronze 30 stars / Silver 80 / Gold 160 / "Founding Merchant" 300 — plaque + skin + premium boxes). The department unlocks for the whole community when the global bar fills; personal tiers pay regardless.

### Holiday Events (annual beats)

| Window | Event | Theme mechanics |
| --- | --- | --- |
| Feb 7–16 | Sweetheart Shelf | Chocolates/flowers takeover; paired-goods bonus (matching two related sets in one level pays bonus slips) |
| Apr 10–19 | Blossom Market | Garden goods surge; planter fixtures; petal particles on pack-away |
| Jul 3–12 | Lemonade Stand Days | Summer sidewalk stand mini-board in front of the shop; citrus catalog |
| Oct 1–10 | **Harvest Week** | Autumn goods takeover, hay-and-lantern storefront, limited Orchard Pantry catalog |
| Dec 5–27 | Winter Wrap-Up | Gift-wrap variant: wrapped items everywhere; ribbon-cutting becomes ribbon-tying; snow-globe storefront |
| Dec 29–Jan 2 | Inventory Countdown | Year-end stocktake ladder; confetti stock-clearance boards; annual stats postcard |

### Special Themes
Seasonal storefront skins (remote-config skinnable, no client update): 4 seasonal bases + event overlays. Skin swaps re-dress storefront, ambient customers' outfits, window displays, and the main-menu lighting — the cheapest "the game changed" signal we own.

### Community Events
Grand Opening (above) is the tentpole. Support beats: community goal trackers on the loading surface, iOS Live Activity opt-in, and a post-event "thank you" window display listing top contributing guilds (Section 11).

### Content Pipeline (who makes what)
Per week: 25 levels (2 level designers + shared tech designer, bot-validated); per month: 1 catalog family = 24–30 goods models (2 3D artists at ~4 goods/day including LODs + a texture pass), 1 event configuration (LiveOps producer via event scheduler, no code), 1 skin refresh (1 environment artist, amortized). All event/economy parameters ship via remote config; a client release train every 3 weeks carries new mechanics only.

### Example 12-Week LiveOps Calendar (post-global-launch quarter, autumn)

| Week | Flagship / community | Weekly layer | Content drop |
| --- | --- | --- | --- |
| 1 | Season 3 "Autumn" Merchant Pass begins | Sunday Market | 25 levels |
| 2 | — | Market + Gold-Label Hour | 25 levels + Harvest catalog teaser |
| 3 | **Harvest Week** (9 days) | Market runs inside event | 25 levels + Orchard Pantry sets |
| 4 | Harvest finale weekend | Market | 25 levels |
| 5 | — (breather) | Market | 25 levels + fixture pack |
| 6 | **Midnight Restock** | Market | 25 levels + Nightshade set |
| 7 | — | Market + Gold-Label Hour | 25 levels |
| 8 | **Grand Opening: the Conservatory annex** (community) | Market paused final 48 h | 25 levels + annex fixtures |
| 9 | Season 4 "Winter" Pass begins | Market | 25 levels + winter skin |
| 10 | — | Market | 25 levels |
| 11 | **Winter Wrap-Up** begins | Market inside event | 25 levels + gift-wrap catalog |
| 12 | Winter Wrap-Up continues | Market | 25 levels + holiday window showcase |

### Future Expansion Hooks
The event scheduler treats every mechanic as a composable modifier (glow-dark, gift-wrap, paired-goods), so new events are configuration, not code; annex architecture (Conservatory, Rooftop Café) lets Grand Openings add meta real estate indefinitely without new departments; catalog families are authored 2 months ahead as the standing content buffer.

## 10. Meta Game

### Shop Empire
The out-of-level layer is the player's own store, growing from one warm Grocery corner into a five-department emporium: **Grocery → Bakery → Toys → Garden → Boutique**, plus community-built annexes. It is the reason a 3-minute puzzle habit becomes a 6-month residency.

### How Core-Loop Currency Feeds It
Every win pays 1–3 Merchant Stars (Section 5). Stars fund **renovation tasks** from a visible checklist of 4 per fixture group: rebuild shelving, hang signage, lay flooring, light the window, staff the counter. Each task plays a satisfying assembly animation in the same tidy-away language as the board — the meta *feels* like the core verb at furniture scale. Department totals (45/130/165/205/260 stars) pace ribbon-cuttings at day ~10/25/50/80 for engaged players. Stars are unbuyable; the empire is proof of play.

### Collection & Completion Structure
Three interlocking ledgers: (1) **Renovation** — tasks → fixture groups → departments → the full emporium (100% state exists and is celebrated, then annexes continue it); (2) **Product Catalog** — each department owns 3+ catalog families whose completed sets physically appear in that department's display cases; (3) **Ambience** — each department opening adds its ambient customers (the Bakery regular who always buys two croissants), whose presence is itself collection-shaped ("customers who now visit: 14/23"). The shop is simultaneously a trophy room, an album, and a diorama.

### Why It Multiplies Retention for This Audience
The 30–55, organization-loving player retains on *cumulative visible order* — a board win evaporates, but a relit sign persists. The meta converts every session into permanent, walkable evidence of time well spent (Endowed Progress compounding), gives the Decorator and Collector archetypes their primary loops, creates mid-horizon goals (this week's fixture group) that bridge daily play to monthly identity, and supplies the celebration peaks (ribbon-cuttings) that Peak-End memory needs. Design target: players who complete ≥1 renovation task/day show the strongest D30 cohort; the checklist is tuned so that is the normal engaged pattern.

### Ribbon-Cuttings & Sharing
Department openings are staged ceremonies: scaffolding drops, lights flick on shelf by shelf, scissors close on the ribbon, confetti, and 8–12 ambient customers stream in as the camera orbits once. A "shop postcard" (stylized storefront snapshot with the player's shop name) is offered to save/share — the organic-growth artifact (Section 11).

### Optionality
The meta is never a gate: levels progress regardless of star spending; stars accrue silently for board-only players; renovation prompts appear only at session end, never mid-flow; and a "just play" map path is one thumb-tap from anywhere. Target: ≥80% of WAU touch the meta weekly *by desire* — measured, not forced (`meta_touch_rate` in Section 16).

## 11. Social Features

### Phasing Overview
Launch light, deepen after habit proof. This audience uses social as *warm presence and light reciprocity*, not head-to-head pressure.

**Launch (v1.0):**
- **Sunday Market leaderboards** — percentile-framed ("Top 18% of merchants this week"), bracketed into 50-player pods matched by level frontier; no global ranks, no names shamed at the bottom.
- **Shop postcards** — one-tap share of the storefront (ribbon-cuttings, set completions, weekly ledger). The shareable moment is *pride in a place*, which travels well in family group chats — our organic engine.
- **Visit codes** — friends exchange 6-character shop codes to walk each other's stores (read-only diorama visit + "leave a compliment" sticker, from a fixed kind-only set).

**Post-launch (v1.2+):**
- **Merchant Guilds (L80+, 20 members)** — co-op only: shared Grand Opening contribution, weekly guild Ledger (collective wins), guild window-display plaque. No guild-vs-guild war mechanics at any point; internal leaderboard is optional-visible.
- **Gift system** — daily sendable wrapped mini-gift (30 coins or 1 slip cap/day) between friends; reciprocity without economy distortion.
- **Ghost shifts** — asynchronous replay of a friend's Clean Sweep on the same level ("Maya cleared this with 4 slots open"), opt-in, celebratory framing only.
- **Community competitions** — seasonal window-display contest: players dress their front window from owned fixtures; featured picks (editorial + report-tools moderated) appear in the in-game "High Street."

### Justification
Casual-sort players demonstrably use: async comparison, collective goals, and shareable pride artifacts; they abandon: real-time PvP, chat-heavy guilds, forced socialization. Everything above is asynchronous, opt-in, and kindness-constrained; nothing social is required for any progression, pass tier, or catalog set.

## 12. Visual Direction

### Art Style
Cozy-miniature realism: plump, toylike 3D goods with slightly exaggerated proportions and soft physically-based materials, arranged in a dollhouse-like shop diorama. Touchstones described in words: (1) a hand-built architectural model of a corner store, all warm wood and tiny brass fittings; (2) a storybook illustration of a village bakery at dusk, light pooling on cream walls; (3) product photography for artisanal preserves — kraft paper, string, letterpress labels. Goods must read at 9 mm on-screen height: silhouette-first modeling, one hero color per item, label text abstracted to friendly glyphs.

### Camera & Lighting
Fixed three-quarter portrait camera on the board (no free camera to manage); gentle 4% push-in at ≤6 items and during Shelf Jam; one slow orbit reserved for ribbon-cuttings. Global golden-hour key light through the storefront window with dust motes; evening sessions shift to lamplight (the day/night cycle follows the device clock — the shop is cozier when *you're* cozier). Baked GI + one realtime key for performance (Section 15).

### Animation Principles
Squash-and-stretch on pickup (8% squash, 120 ms), settle-wobble on placement, and the **tidy-away**: hop (100 ms, staggered 40 ms per item) → align → pack into the branded box (300 ms) → box slides off (400 ms, motion-blurred). Nothing overlaps sloppily: animations queue with 60 ms grace so cascades read as rhythm, not noise. All interpolation on custom ease curves; no linear motion anywhere player-visible.

### Particles & Juice Policy
Restraint as luxury: dust motes ambient; a soft paper-fleck puff on pack-away; petal/snow/leaf particles only during seasonal skins; confetti reserved exclusively for ribbon-cuttings and set completions (scarcity keeps peaks peaky). Screen shake: never. Reduced-motion mode swaps hops for cross-fades (Section 14).

### Feedback Hierarchy (every tap answers within 100 ms)
1. Touch-down on item: highlight + 8% squash + light haptic tick (≤50 ms).
2. Legal slot hover: slot glow + soft tick.
3. Placement: settle-wobble + placement tock + haptic.
4. Match imminent (pair + third in hand): pair pre-hop shimmer.
5. Tidy-away: full ceremony (audio Section 13).
6. Illegal action: gentle head-shake wobble + dull thud — information, never punishment.

### Engineered Satisfying Moments
The tidy-away pack; the last-three slow-motion finish; the box thud-and-shake before opening; the set assembling itself into the display case; fixture assembly on renovation spend; the ribbon-cutting orbit with customers streaming in; the nightly lamplight flick-on at 18:00 local; Harvest Week's first leaf-fall on the storefront.

### Color Palette
Warm shop neutrals with jewel accents. Families (hex anchors): Cream plaster #F6EFE3 / #EFE5D2; Honey oak #C89B6C and Walnut #7C5335; Brass #C9A227 / #A88621; Sage shelf-liner #8FAE8B; Berry accent #B4534B; Dusk blue (night mode) #3E4A63; Gold-label shimmer #E8C766. Goods carry saturated hero colors against the neutral set so match-reading is instant.

### UI Style & UX Principles
UI as shop stationery: cream cards, letterpress numerals, brass pin icons, subtle paper grain; buttons are "price tags." Principles: board readability outranks decoration; one primary action per screen; numbers always in context ("2 stars — enough for the awning") rather than raw; no red-badge storms (max 2 badges visible app-wide); every celebratory screen is skippable after 800 ms.

## 13. Audio Design

### Music Strategy
A lo-fi "shop radio" bed: brushed drums, warm keys, light vibraphone, ~72 BPM, mixed -18 LUFS under SFX. Three intensity layers (browse / focus / final-six) crossfade with board state rather than switching tracks. Seasonal radio playlists per storefront skin (Harvest gets acoustic guitar and distant geese; Winter gets sleigh-bell shaker, tastefully). Music is a bed, never a lead: the goods make the concert.

### Ambient Layer
The shop breathes: clock tick, occasional door bell as ambient customers drift in, muffled street sounds, rain on the window some evenings (cosmetic weather), floorboard creaks in Midnight Restock. Ambience ducks -6 dB during Shelf Jam so the creak of full shelves reads.

### ASMR Layer (the core-verb sound design)
Every good has a material voice, recorded foley-first: glass jars *clink-slide*, plush toys *fumf*, tin cans *tick-clack*, plants *rustle*, soap bars *thock* dryly. The signature tidy-away chain: item hops (3 material taps in rhythm) → paper rustle → box flap *fwip* → the soft "thock" of the packed box → cardboard slide with a low shelf resonance. Pickup/placement sounds pitch-vary ±4% per instance so 200 placements a session never fatigue. Haptics mirror audio at low intensity (tick on pick, tock on place, soft double-pulse on pack).

### Reward Sounds (variable-reward tiering)
Tiered so ears learn the hierarchy: common card flip = paper snap; rare = snap + short bell; gold-label = snap + bell + a two-note brass motif (used nowhere else). Box openings escalate: shake-rattle (contents hinted by material sounds — a *clink* box promises Preserves). Star gain = single warm chime; renovation task = tool-and-wood assembly riff (1.2 s); ribbon-cutting = scissors *snip*, crowd warmth, door bell chorus — the game's biggest audio moment, reserved for it alone.

### Failure & Win Sounds
Fail: the music simply exhales — a low, kind piano tone, shelves settle, no sting, no sad trombone; the retry button gets the brightest visual on screen. Win: ascending three-note shop-bell motif + the stamped-receipt *ka-chunk* as rewards print onto the result card.

### Emotional Progression Across a Session (Peak-End in audio)
Open: door bell + radio fade-in (arrival). Middle: focus layer, ASMR carries. Late board: final-six layer adds warm strings under the quickened pack tempo (peak support). Session end: if a task/ceremony closes the session, its motif resolves the radio's key; the app closes on a gentle door-bell-and-lights-off if backgrounded from the shop screen — the day ends *settled*.

### Mix Policy
Music-off players (the TV-second-screen majority) lose zero information: all gameplay states have SFX + haptic + visual redundancy. Separate sliders (music/SFX/haptics), remembered per device; auto-duck under system audio (podcasts/TV streaming) rather than fighting it; full mute mode remains 100% playable.

## 14. UX Design

### Menu Map & Navigation
```
        ┌────────── The Shop (home: walkable diorama) ──────────┐
        │            │             │             │              │
     Play (board) Renovate     Catalog       Stockroom       Menu sheet
     level flow   checklist    (sets/case)   (boxes/chest)   (settings, deals shelf,
        │                                                     pass, events, social)
     Win screen ──► next level / task / box  (one-thumb flow)
```
Bottom tab bar within thumb arc; every destination ≤2 taps from home; back always returns to the shop (one consistent mental anchor). No hamburger menus; the "menu sheet" slides from the bottom.

### Tutorial Flow (screen-by-screen, show-don't-tell)
1. **Cold open (0:00–0:15):** logo ≤2 s → live board, Level 1, two jam jars adjacent, third one slot away; ghost hand demonstrates one drag. No text.
2. **First match (0:15–0:40):** player drags; tidy-away plays full ceremony. Caption (only text so far): "Three of a kind pack themselves."
3. **First win (≈1:15):** 8-item board clears; win screen introduces star + coins + slip with icons, not paragraphs.
4. **First renovation (≈1:45):** checklist slides up, one task affordable; tapping it plays the assembly. Caption: "Your stars rebuild the shop."
5. **Levels 2–4:** each teaches by construction — parking (L2), digging a crate stack (L3), a deliberate near-jam rescued by an undo prompt (L4). One caption each, ≤7 words.
6. **First box (≈4:30):** third slip lands; box thuds in; player opens it and slots 3 cards. Contextual push-permission ask follows.
Skip logic: no skip for L1 (75 seconds, it *is* the game); returning players restoring a cloud save bypass all tutorials. Hint system thereafter: ghost hand only after 25 s of no legal-move progress, never sooner. Time-to-first-win ≤90 s; tutorial completion target ≥93%.

### Accessibility
- **Colorblind-safe by construction:** matching reads by object identity (shape/silhouette), never color alone; the fragile/heavy system adds icons (feather/anvil tags). A high-contrast slot-highlight option raises glow luminance.
- **Font scaling** to 135% without layout breaks; minimum tap target 44 pt.
- **Haptics toggle**, **reduced-motion mode** (hops→fades, no camera push), **left-hand mode** (mirrors HUD), and a **"calm shelves" toggle** that disables the Shelf Jam creak/push-in for anxiety-sensitive players (stakes stay, staging softens).
- All tutorial captions are plain text (no voice-over to subtitle); screen-reader labels cover every meta screen.

### One-Handed & Short/Long Session Support
Everything reachable with one thumb in portrait; drag physics tuned for 60–160 ms holds (couch-lazy verified). **Short session:** one level + one renovation tap = a complete satisfying unit in <3 minutes; the game auto-saves mid-board every move, so any interruption resumes exactly (a board survives a phone call). **Long session:** no fatigue walls — no energy, breather cadence (Section 6), and a gentle posture-break toast after 50 uninterrupted minutes ("The shop can mind itself a while") — a trust feature, remote-config removable never inflatable.

### Offline Support
Fully playable offline: the next 200 frontier levels, current boosters, stars, and renovation state are cached locally; wins, stars, slips, and task spends queue and sync on reconnect (server reconciles, client-optimistic). Requires connection: Delivery Box openings (server-rolled odds), events/leaderboards, pass claims, purchases — each shows a friendly "the courier needs signal" state rather than an error. Cloud save conflict rules in Section 15; ads absent offline naturally (no penalty, no makeup queue).

## 15. Technical Scope

### Engine & Rationale
**Unity 6 LTS with URP.** Rationale: best-in-class mobile 3D pipeline for the toylike goods aesthetic; Addressables for streaming monthly catalog families without app updates; mature ad-mediation and LiveOps SDK ecosystem; hiring liquidity for the team size below. Alternatives considered: Godot 4.x (attractive licensing, but weaker mobile ad/LiveOps tooling and 3D asset pipeline maturity for our art bar); Unreal (rendering overkill; app-size and iteration-speed penalties for a portrait puzzle). Decision holds unless Unity licensing terms materially change; the data layer below is engine-portable by design.

### Client Architecture
Strict separation: **simulation core** (pure C# board model — slots, items, mechanics, deterministic given seed + move list) / **presentation** (views subscribe to sim events; all juice lives here) / **meta services** (wallet, renovation, catalog, missions) / **platform shell** (ads, IAP, push, cloud save). The deterministic sim enables Clerk Bot validation, replay-based bug reports, ghost shifts, and server-side win verification for events. All tuning values load from remote config at session start with baked fallbacks.

### Data Structure Sketch (key models)
- `PlayerProfile` — ids, level frontier, wallet {coins, gems, slips, keys, stars, stamps}, streaks, settings.
- `LevelDef` (authored planogram) — shelf grid, slot map, item census, spawn order, mechanic placements, band, bot scores.
- `BoardState` (runtime) — slot occupancy, pending belts/timers, move list, seed.
- `RenovationState` — per department: task list, completed set, fixture variants equipped.
- `CatalogState` — per set: cards owned, duplicates count, completion timestamps; box pity counters.
- `SeasonState` — pass tier, stamps, premium flag; `EventState` — active event, score, percentile snapshot.
- `EconomyLedger` — append-only transaction log (source, sink, amounts) powering support tools and economy audits.

### Cloud Save & Conflict Resolution
Save = profile + ledgers, snapshotted server-side each sync (min every 60 s active). Conflict rule: highest `stars_lifetime` wins automatically (meta progress is the emotional asset); if divergence exceeds 2 hours of play or any real-money transaction, present a two-card chooser (device A/B with shop thumbnails, star counts, timestamps). Purchases always merge additively regardless of chosen branch. Anonymous accounts auto-bind to platform sign-in at first purchase or Level 20, whichever first.

### Analytics, Remote Config, LiveOps Tooling
- **Stack:** client events → in-house collector (schema-validated) → warehouse; Adjust for attribution; crash/ANR via Crashlytics; dashboards in Looker. GameAnalytics mirror during soft launch for sanity cross-checks.
- **Remote config / flags:** every number named "tunable" in this document; staged rollouts (1% → 10% → 50% → 100%); kill-switches per ad placement, per event, per mechanic.
- **LiveOps tools:** Planogram Editor (levels), Catalog CMS (goods/sets/odds), Event Scheduler (calendar, themes, reward tables), Offer console (SKU assembly with guardrail linting — e.g., it refuses star-selling SKUs by rule), and the Ops dashboard (fail-rate drift, economy alarms, ad-load per cohort).

### Performance Targets

| Target | Value |
| --- | --- |
| Min spec | Android 9 / 3 GB RAM / Adreno 610-class; iPhone 8-class |
| Frame rate | 60 fps flagship & mid; stable 30 fps min spec (never variable) |
| Install size | ≤160 MB initial; catalog families streamed (~8 MB/family) |
| Cold start → board | ≤6 s mid-tier; ≤9 s min spec |
| Level load | ≤1.5 s |
| Battery/thermal | ≤8%/hour mid-tier screen-on; dynamic resolution + 30 fps fallback on thermal throttle; no sustained CPU spikes in shop idle (diorama sleeps at 24 fps) |

### Team Size Estimate
Core through global launch: 1 game director, 1 producer, 1 product manager, 4 engineers (2 gameplay, 1 platform/ads, 1 backend/tools), 2 level designers, 1 economy/systems designer, 3 artists (2 goods/props 3D, 1 environment/UI), 1 animator, 1 audio (part-time contract), 1 QA lead + external device farm, 1 data analyst, 1 LiveOps producer (from beta), 1 UA manager (from soft launch) — **≈16 FTE at launch**, 18 in live operation.

## 16. Analytics Plan

### Event Taxonomy (snake_case; core set)

| Event | Key parameters |
| --- | --- |
| `session_start` / `session_end` | session_len_s, levels_played, last_event, slip_state |
| `level_start` | level_id, band, attempt_n, boosters_preselected |
| `level_complete` | level_id, duration_s, spare_slots, clean_sweep, stars_earned, save_me_used |
| `level_fail` | level_id, items_remaining, jam_duration_s, rescue_offered, rescue_taken |
| `shelf_jam_entered` | level_id, moves_elapsed, open_slots=1 flag |
| `booster_used` | type, source(coin/gem/earned), level_id, pre_or_mid |
| `delivery_box_opened` | box_n_lifetime, cards[rarity], pity_triggered, upgrade_rv_used |
| `catalog_set_completed` | set_id, days_since_first_card, gold_label_via |
| `renovation_task_completed` | dept, task_id, stars_spent, session_position |
| `department_opened` | dept, day_n, total_stars_lifetime |
| `rv_offer` / `rv_complete` | placement, level_id/context, reward |
| `interstitial_shown` | wins_since_last, cooldown_s, session_n |
| `iap_purchase` | sku, price_usd, first_purchase flag, trigger_context |
| `pass_tier_reached` | season_id, tier, premium flag |
| `event_score_submitted` | event_id, score, percentile |
| `push_opened` | template_id, state_matched flag |

### Funnels
1. **Install → habit:** install → `session_start` → first `level_complete` (≤90 s target) → tutorial complete (L4) → first box → second session same day (≥55%) → D1.
2. **Level funnel:** per-level start→complete/fail/quit; quit-without-fail is the loudest boredom signal (target <4% per level).
3. **Monetization funnel:** store view → SKU view → initiate → complete; starter-pack impression→purchase target 9–12%; No-Ads prompt→purchase 4–6%.
4. **Meta funnel:** win → star spend ≤2 sessions later (target ≥85% of stars spent within 48 h — hoarding signals meta apathy).

### KPI Targets (genre-appropriate bands)

| KPI | Band (target) |
| --- | --- |
| Tutorial completion | ≥93% |
| D1 / D7 / D30 retention | 46–52% / 19–23% / 8–12% |
| Avg session length | 12–18 min |
| Sessions/DAU | 3–4 |
| Ads/DAU | 6–9 (4–5 interstitial, 2–3 RV) |
| Save-me acceptance at Shelf Jam | 35–45% |
| Payer conversion (MAU) | 2.2–3.5% |
| Merchant Pass attach (MAU) | 4–6%; renewal ≥55% |
| ARPDAU | $0.09–$0.14 |
| Level fail rates | per band, Section 6 table |
| Meta touch rate (WAU) | ≥80% |
| Session end state | ≥55% end on win/box/task; <10% on fail |

### Difficulty Drop-Off Monitoring
Per-level dashboard: attempts, fail rate vs. band target, quit rate, save-me rate, booster rate, next-day return of players who failed 3+ times. Auto-alarms: fail rate >1.5x band for 48 h; D1-adjacent levels (frontier of median D1 player, ~L18–24) get tightest bands and daily review during soft launch. Remedy path: item-census remote config first, planogram patch second, band reclassification last (and the map's brass tags update honestly).

### Cohorts & LTV (brief)
Weekly install cohorts cut by store, geo, UA channel, and device tier. LTV modeled as retention-curve area × ARPDAU by cohort, projected to D180 with early anchors at D3/D7/D14; payer LTV separately (pass renewals compound). Soft-launch decisions use D30-observed / D180-projected ROAS (Section 20 gates). Guardrail metric reviewed alongside every revenue metric: D7 of the *non-paying* majority — the shop must stay worth visiting free.

## 17. A/B Testing Ideas

Each experiment: hypothesis → primary metric → guardrails (must not degrade beyond noise).

1. **Interstitial start level (15 vs 18 vs 21).** If we delay first interstitial to 18, D1 rises ~1.5 pts because the honeymoon protects the fragile early habit. Primary: D1. Guardrails: ads/DAU ≥6 by D7, ARPDAU −3% max.
2. **Endowed renovation (8% vs 12% vs 20% pre-built shop).** If the shop starts 12% built, session-1 renovation adoption rises vs 8% (more momentum) and beats 20% (which cheapens ownership). Primary: D1, meta touch rate. Guardrails: D7, task-completion depth.
3. **Save-me price (12 vs 15 gems).** If save-me costs 15, gem purchases rise without hurting rescue rate because RV remains the default path. Primary: gem sink rate, IAP. Guardrails: save-me acceptance ≥35%, fail-quit rate, D7.
4. **Slip cap (12/day vs uncapped).** If slips are uncapped, binge sessions lengthen but box value perception dilutes; we expect the cap to win on D7. Primary: D7, boxes/DAU. Guardrails: p90 session length ≤45 min, session count.
5. **Box pity (new card every 4th vs 5th box).** If pity tightens to 4, set-completion cadence hits the 2–3-day target and D30 rises via collection momentum. Primary: D30, sets/week. Guardrails: gold-label perceived value (survey), RV box-upgrade usage.
6. **Pair glint interval (8 s vs 14 s vs off).** If the glint pulses at 8 s, mid-level quits fall (Zeigarnik reinforcement) without feeling naggy. Primary: quit-without-fail rate. Guardrails: Clean Sweep rate (over-hinting deskills), session length.
7. **Star-double RV cap (3/day vs 5/day).** If cap rises to 5, meta pace inflates and ribbon-cuttings cheapen; we expect 3 to win on D30. Primary: D30, stars/day distribution. Guardrails: RV eCPM stability, task backlog health.
8. **Starter pack trigger (first Hard fail vs Level 20 fixed).** If triggered at the first felt need (fail), conversion rises ~2 pts because relevance beats schedule. Primary: starter conversion. Guardrails: pre-L20 churn, refund rate, sentiment (reviews mentioning "pushy").
9. **Merchant Pass price ($4.99 vs $6.99, new-cohort geo-split).** If $4.99 holds attach ≥4% where $6.99 drops below 3%, lifetime pass revenue favors $4.99 via renewals. Primary: season LTV. Guardrails: renewal rate ≥55%, free-track engagement.
10. **Tutorial caption count (4 captions vs zero-text).** If pure show-don't-tell (0 captions) matches 93% completion, we ship it globally (localization savings + elegance). Primary: tutorial completion, time-to-first-win. Guardrails: L5–8 fail rates (comprehension debt).
11. **Win screen flow (auto-advance 2.5 s vs tap-to-continue).** If auto-advance, levels/session rises but celebration savoring drops; hypothesis: tap-to-continue wins D7 (Peak-End needs a beat). Primary: D7. Guardrails: levels/session −5% max, interstitial pacing integrity.
12. **Sunday Market bracket size (50 vs 100 pods).** If 50, median percentile improves ("top 18%" feels achievable) and event participation rises. Primary: event participation, event-day D7 lift. Guardrails: top-chest payout economy load, sandbagging reports.
13. **Gold-Label Hour window (18:00–22:00 vs all-day Wednesday).** If the 4-hour window concentrates play, Wednesday DAU rises with no session-length loss; all-day dilutes the appointment. Primary: Wednesday DAU/sessions. Guardrails: quiet-hours push compliance, next-day retention.
14. **Fixture-variant pricing (coin-only vs coin+gem split).** If premium finishes cost gems, decorators convert to first purchase at higher rate without coin-economy distortion. Primary: decorator-archetype conversion. Guardrails: coin sink health (median balance <9,000), sentiment.

## 18. Expansion Ideas

**Next 3 months (post-global):**
1. Merchant Guilds v1 (Section 11) with guild Grand Opening multipliers.
2. Rooftop Café annex via community Grand Opening — new ambient space, coffee/pastry catalog families.
3. "Regulars" system v1: named ambient customers gain tiny storylines told through special orders they place.
4. Photo mode for shop postcards (angle presets, seasonal frames) to sharpen the organic-share engine.

**3–6 months:**
5. Weekly co-op "Stocktake" (guild members contribute wins to a shared oversized planogram board, async).
6. Cold-chain deepening: a refrigerated aisle fixture line with its own catalog and gentle-timer level family.
7. Window-display contest (editorial-moderated, Section 11) with seasonal "High Street" gallery.
8. Playable delivery-day boards: unload the truck itself (crate-heavy variant) as a Sunday-morning bonus mode.
9. Shopkeeper's Club subscription test (Section 8), payer-cohort gated.

**6–12 months:**
10. Second shop location ("the Harbor Kiosk"): a compact prestige-lite venue using mastered mechanics at Expert tuning, sharing the catalog but with its own renovation ledger.
11. Home-delivery meta thread: recurring NPC orders that bundle event participation into a light narrative calendar.
12. Creator-tools pilot: curated player-designed planograms (bot-validated server-side) featured in Overtime Shifts.
13. Localization deepening for JP/DE: region-flavored catalog families (bento sets, holiday markets) — same mechanics, local warmth.
14. Companion widget upgrades: interactive box-opening from the Android widget / iOS interactive Live Activity where policy allows.

## 19. Risks

| Risk | Why it could kill the game | Early-warning metric | Prevention / mitigation |
| --- | --- | --- | --- |
| Frustration spiral (clogged shelves feel unfair) | Core-loop trust is the product; unfair-feeling jams churn the exact patience-rich audience we court | Save-me acceptance <30% with fail rate above band; fail-then-quit-app >12% | Undo (3/level), adaptive ease after 2 fails, fails never cost meta progress, band audits every 48 h |
| Ad fatigue | 6–9 ads/DAU sits near genre ceiling; overshoot burns D7 and reviews | D7 of ad-heavy cohort −2 pts vs. median; "ads" in ≥8% of new reviews | Hard caps + never-list (Section 8), post-IAP 24 h grace, No-Ads priced accessibly, per-cohort ad-load tuning |
| Difficulty spikes at the frontier | One mis-tuned L20-band level can dent D1 across a whole install cohort | Any level >1.5x band fail target for 48 h; D1-frontier quit rate >6% | Clerk Bot gates pre-ship, remote-config census patches, daily soft-launch frontier review |
| Content exhaustion (levels or catalogs) | Veterans outrun the pipeline; collection "done" = D30 cliff | Frontier players >2% of DAU; sets-remaining per engaged player <2 | 25 levels/week discipline, Overtime Shifts, 2-month catalog buffer, seasonal set rotation |
| Economy imbalance (coin inflation / gem starvation) | Rich wallets kill booster sinks; starved wallets make save-me feel like a toll | Median coin balance >9,000 by D30; free save-me coverage <0.5/day | Ledger telemetry + monthly economy audit, rotating coin sinks, pity and earn caps as pressure valves |
| Market saturation / UA cost creep | Goods-sort CPIs are rising; undifferentiated creative pushes CPI past LTV | CPI >$1.90 sustained on scaling channels; CTR decay >20% month-over-month | Differentiate creative on tidy-away ASMR + ribbon-cuttings (ownable assets), UGC-style restock creatives, playable ads of L1 |
| Sensory habituation (tidy-away stops sparking) | The dopamine event dulling would hollow every loop above it | Declining haptic/audio-on rates; session length drift −15% at stable D-count | Pitch/timing variance built in, seasonal audio-visual reskins of the pack animation, new material voices per catalog family |
| Trade-dress complaints (goods resemble real brands) | A takedown wave or store flag could stall LiveOps content | Legal flags in art review; store policy notices | Original fictional brands only ("Maple & Sons"), legal pass in the catalog CMS workflow, per-region art review for JP/DE/BR |
| Binge burnout (no energy system) | Uncapped play can front-load novelty and shorten lifecycle | p90 session >45 min; D14 session-count decay >35% | Slip caps, breather cadence, posture-break toast, Overtime Shifts absorbing binge without burning authored levels |
| Loot-box regulatory drift (Delivery Boxes) | Odds-based rewards face tightening EU rules; store policy changes could force redesign | Regulatory trackers; platform policy updates | Odds published in-app already, no real-money box purchases (boxes come from play), pity floors, regional config switches |

## 20. Production Roadmap

| Phase | Duration | Team | Goals | Exit criteria |
| --- | --- | --- | --- | --- |
| Pre-production | 6 wks | 5 (director, PM, eng x2, artist) | Core-feel prototype spec, art target frames, sim-core architecture | Tidy-away feel approved on device; planogram format frozen |
| Prototype | 6 wks | 6 | 20 levels, pickup/pack juice, first haptics+audio pass | Kitchen-test: 8 of 10 external testers replay unprompted; median 3+ levels voluntarily |
| Vertical slice | 8 wks | 9 | 60 levels, renovation loop v1, boxes+catalog v1, Grocery art-complete | Slice D1 proxy (friends-and-family cohort) ≥40%; loop "fused" (≥70% of testers spend stars unprompted) |
| Alpha | 10 wks | 11 | 250 levels, all 8 mechanics, economy v1, pass v1, ads integrated, analytics live | Feature-complete; Clerk Bot pipeline operational; crash-free ≥99% |
| Beta | 8 wks | 13 | 450 levels, events (Sunday Market + 1 flagship), polish, performance to targets | Perf table met on min spec; store-ready builds; economy sim sign-off |
| Soft launch | 14 wks | 14 | 2–3 geos (e.g., PH/CA/NL), 3 KPI gates below, UA creative discovery | Scale gate passed 2 consecutive cohort-weeks |
| Global launch | 4 wks ramp | 16 | Featuring push, UA scale-up, LiveOps calendar live from day 1 | Stable ops at 10x soft-launch DAU; ARPDAU in band |
| Post-launch LiveOps | ongoing | 18 | Section 9 cadence; quarterly expansion beats (Section 18) | Quarterly: retention bands held, content buffer ≥6 wks |

### Soft-Launch KPI Gates (kill / iterate / scale)
- **Kill** (after 2 full iteration cycles): D1 <40% or D7 <14% or CPI >$2.20 blended with no creative outlier, or tutorial completion <85% unfixable.
- **Iterate:** D1 40–46% or D7 14–19% — focus order: frontier difficulty → session-end state shaping → box cadence; re-cohort every 2 weeks.
- **Scale:** D1 ≥46%, D7 ≥19%, D30 ≥8%, tutorial ≥93%, CPI ≤$1.50 (US-proxy Android), D7 ROAS ≥13%, D30 ROAS ≥42% with D180 projection ≥110%, crash-free ≥99.5%.

### Timeline & Headline Numbers
Pre-production start → global launch: **~13 months** (56 weeks including ramp), team ramping 5 → 16 FTE (18 in live ops). First-year content commitment post-launch: 1,300+ levels, 12 catalog families, 4 seasons, 6 holiday events, 4 Grand Openings. The bet remains the one on page one: the warmest, most respectful version of the goods-sort loop, where every tidy shelf builds a shop worth coming home to.
