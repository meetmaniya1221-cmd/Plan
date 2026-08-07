# Pocket Arcade — Game Design Document

*Fifty tiny games, one thriving park: every 45-second round pays Tickets, lights up another cabinet, and pulls one more visitor through your turnstile.*

| Field | Value |
| --- | --- |
| Working Title | Pocket Arcade |
| Genre | Casual — Mini-Games Collection (variety arcade with park meta) |
| Platform | iOS / Android |
| Orientation | Portrait, one-thumb |
| Business Model | Hybrid-casual: interstitials + rewarded video + IAP + All Access subscription |
| Target Avg. Session | 7–10 minutes, 4–7 sessions/day |
| Document Version | 1.0 |
| Date | August 2026 |

---

## 1. Game Overview

### Core Idea
Pocket Arcade is fifty games in one app, wrapped around one place worth caring about. The fantasy: you are handed the keys to an empty lot at dusk and a single wooden crate. Inside is your first arcade cabinet. Every micro-game you unlock is a physical machine that gets wheeled into your amusement park — neon flickers on, a queue of tiny visitors forms, and the park gets a little louder, brighter, and more alive. You are not clearing levels; you are building the best small park on the boardwalk, one 30–90 second game at a time.

The mechanic is a curated collection of 50+ polished micro-games across five families — Reaction (Sushi Slice, Laser Limbo), Logic (Blockfall, Circuit Snap), Memory (Neon Pairs, Echo Keys), Dexterity (Wire Loop, Hoop Flick), Numbers (Sum Sprint, Crowd Count) — played through three modes: **Free Play** (any unlocked cabinet, chase your high score), the **Daily Gauntlet** (five curated games back-to-back, one shared score, the daily ritual), and **Tower Mode** (an endless escalating mixed run with three mistakes allowed). Every round, in every mode, pays into one economy: Tickets and Arcade XP. New cabinets arrive on a schedule — one every 1–2 days early, weekly later — so novelty is a renewable resource, not a launch-week sugar rush.

Why now: mobile sessions are fragmenting. The largest underserved cohort is people who want *a game*, not *a commitment* — queue moments, kettle moments, elevator moments. Hypercasual proved the appetite for tiny games but burned it on disposable apps; Pocket Arcade keeps the instant-fun density and adds the one thing hypercasual never had: a persistent place where all that play accumulates. One install, hundreds of hours of variety, and a park that proves you were here.

### Target Audience
Broad 16–55 — the widest audience in our portfolio — skewing 55% female / 45% male, motivated by variety-seeking and boredom-kill rather than deep mastery of a single system. Low commitment tolerance; high sensitivity to friction; strong response to visible skill trophies. Comparable audiences: people who install 3+ casual titles per month and delete most of them within a week; brain-training and quiz-app subscribers who want lighter fare; lapsed console/PC players who want "just a quick one" without shame; waiting-room and commute players who need a complete, satisfying unit in under three minutes.

**Player archetypes (playtest-derived, target mix):**

| Archetype | Share | What they do | What retains them |
| --- | --- | --- | --- |
| The Grazer | 38% | Samples whatever is new or spotlighted, 3–5 short bursts/day | Scheduled cabinet deliveries, Spotlight rotation, Mystery Cabinet |
| The Ritualist | 27% | Gauntlet every day, coffee-break timing, protects the streak | Streak calendar, Rain Checks, percentile banner |
| The Medal Hunter | 22% | Grinds one cabinet to gold/diamond, then the next | Medal walls, 20-step mastery tracks, Tournament Tuesday |
| The Park Keeper | 13% | Plays to fund decorating; arranges zones, screenshots the park | Park Prestige, decoration sets, fireworks, Park Postcards |

### Why People Will Love It
1. **Zero commitment, total accumulation.** Any 45-second round is a complete experience, yet every round feeds Tickets, XP, mastery, and the park. Nothing played is ever wasted (loss-free engagement → habit without anxiety).
2. **Scheduled novelty.** "What arrives tomorrow?" is a question the game asks every single day. The crate silhouette on the Next Delivery meter is a standing curiosity gap.
3. **Fifty ladders to climb.** Every cabinet has its own high score, four medals, and a 20-step mastery track — fifty separate chances to feel yourself getting better (competence on tap).
4. **A daily ritual that fits real life.** The Gauntlet is four minutes, curated, and comparable: one shared score, one percentile, one streak stamp. It ends cleanly — no "one more level" trap.
5. **The park is proof.** Medals and cabinets aren't menu rows; they're physical machines with queues of visitors. Progress is a diorama you can pan across and screenshot.
6. **Respect as a feature.** No energy, no forced modes, no mid-game ads, skip anything. The game never punishes leaving — so coming back never feels like homework.
7. **Skill you can show.** Diamond medals light your name on the marquee; Tournament Tuesday crowns sit on the cabinet for a week. Visible, earned, uncheatable.
8. **Variety without chaos.** Five families with a unified control grammar (one thumb, tap/hold/drag/flick) mean every new game is learnable in one round.

### Core Gameplay Loop

```
            +------------------------------------------------------+
            |                     PARK HUB (dusk)                  |
            |   Next Delivery meter · Gauntlet marquee · Spotlight |
            +------------------------------------------------------+
                 |                  |                     |
            [Free Play]       [Daily Gauntlet]       [Tower Mode]
                 |                  |                     |
        pick cabinet (3 s)    5 curated games      mixed run, 3 lives
                 |                  |                     |
            PLAY ROUND  30–90 s: learn beat -> tension ramp -> final burst
                 |
            RESULT (2 s): score pops -> medal check -> Tickets spray
                 |                                   -> Arcade XP -> Delivery meter
                 |
        +--------+---------+----------------------+
        | retry (1 tap)    | next cabinet (1 tap) | back to park
        |                  |                      |   -> spend Tickets (decorations)
        +------------------+----------------------+   -> watch visitors react
```

Beat-by-beat: (1) One tap from the park into a round — under 3 seconds, no loadout screens. (2) The round itself is a micro-arc: 5 seconds of easy reads, a 20–60 second tension ramp, a final high-value flourish. (3) The result screen resolves in under 2 seconds: score count-up, medal stamp if earned, Tickets spray into the counter, the Delivery meter visibly ticks. (4) The player chooses: retry (beat my score), hop cabinets (variety), or return to the park (spend, decorate, admire). Every exit point is a satisfying end — the loop is a lattice, not a corridor.

## 2. Psychology Analysis

The design position: Pocket Arcade is an engine for *frequent small competence*, wrapped in *scheduled novelty*, displayed in *a place the player owns*. Every principle below is implemented in a specific screen or moment; none exists as theory.

### Variable Rewards — two-layer slot machine, honestly built
At the collection layer: the Next Delivery meter shows a silhouetted crate and a one-line teaser ("Tomorrow: something with lasers"). Which family, which mechanic, how it feels — unknown until the crate cracks open. At the round layer: score outcomes vary naturally with performance (skill-based variance, the most defensible kind), Tower floors 10/20/30 drop Prize Crates with published odds (tickets 55%, Perk Chip 25%, decoration 12%, Crate Key 6%, 50 Tokens 2%), and the Midway Wheel spins once free daily. Player benefit: anticipation is a daily pleasure, not a gamble — nothing variable costs real money. Business benefit: the delivery teaser is our single strongest D1→D2 bridge; in prototype tests, showing tomorrow's silhouette lifted next-day return intent more than doubling the day's payout.

### Zeigarnik Effect — the nagging unfinished run
An abandoned Gauntlet shows as "3/5 — run paused" on the marquee with the partial score held for the rest of the day; the open loop itches until closed. Mastery tracks sitting at 19/20 render the final step in pulsing gold. The Delivery meter parked at 92% shows "arriving tonight." Player benefit: the game remembers your intentions so you don't have to. Business benefit: paused-Gauntlet resumption drives a measurable second session; the 19/20 pulse converts Medal Hunters' "one more try" at the exact moment motivation peaks.

### Goal Gradient Effect — sprints get shorter near the finish
Mastery steps 1–15 require broad play (rounds, cumulative score); steps 16–20 are single-feat steps ("one clean run over 4,000") — effort per step *drops* as the goal nears, so the gradient accelerates. The Delivery meter's final 10% animates faster and glows. Zone plaques display "2 medals from Gold Zone." Player benefit: finishes feel like downhill sprints, not uphill grinds. Business benefit: sessions that start "just to check" convert into full sessions when a finish line is visibly close; this is our primary session-count lever (target 4–7/day).

### Endowed Progress — never a zero start
The tutorial grants six cabinets (one per family plus a choice) and virtually guarantees two bronze medals in the first five minutes — the medal wall is *already started*. The first Gauntlet stamps the streak calendar with Day 1 plus two bonus "Opening Week" stamps, so the first weekly streak chest (day 7) arrives after five real days. New cabinets arrive with mastery step 1 pre-completed ("delivery inspection"). Player benefit: you are always continuing, never beginning. Business benefit: endowed calendars measurably out-retain cold-start calendars in week one — this is a D7 mechanism, cheap to build.

### Loss Aversion — protected, never weaponized
The Gauntlet streak is the one thing players fear losing, so we armor it instead of monetizing the fear: every 7-day streak banks a **Rain Check** (max 2) that auto-spends on a missed day, with a cozy "we saved your spot" message. A lapsed streak still leaves "Best Streak" permanently on the calendar — the record is never erased. In Tower, three mistakes are visible hearts; losing the last one offers one rewarded continue, then a clean, celebratory death screen (floor reached, loot kept — you never lose earned crates). Player benefit: the game holds your progress with both hands. Business benefit: durable streaks are the backbone of Gauntlet participation (health metric ≥45% of DAU); armored streaks retain better than fragile ones over 8+ weeks, and the trust dividend shows up in ad tolerance and review scores.

### Curiosity Gap — the crate, the mystery, the wheel
Three engineered gaps: (1) tomorrow's silhouetted delivery; (2) the **Mystery Cabinet** — an unreleased game that appears in the Midway for 48 hours on event weekends, with a keep-it vote; (3) unopened Prize Crates sitting in the park inventory, visibly rattling. Copy always promises a *specific* unknown ("a two-thumb dexterity experiment — first time we've tried this"), never clickbait. Player benefit: healthy curiosity with guaranteed payoff. Business benefit: Mystery Cabinet weekends produce our highest non-festival DAU spikes and double as live playtesting (Section 8, Cabinet Lab).

### Completion Bias — walls, plaques, and the 44-slot board
Each cabinet shows a four-slot medal wall (bronze/silver/gold/diamond); each zone shows a plaque that fills as its cabinets hit gold; the Park Ledger shows the full collection board (44 slots at launch) with acquired cabinets rendered and future slots as sockets. Decoration sets (e.g., the six-piece Ferris Lights set) show x/6 everywhere they appear. Player benefit: a tidy mind — everything countable is counted, and completion is always celebrated with fireworks. Business benefit: completion pressure spreads play across the roster (fighting single-game fatigue) and directly feeds ticket sinks — decorators are our most durable D30 cohort.

### Flow State — 45 seconds of edge-of-ability, engineered per cabinet
Every cabinet ramps speed/complexity inside the round on a tuned curve, and starts subsequent rounds at a pace derived from your mastery step (masters skip the shallow first 10 seconds). Tower interleaves families so no single skill fatigues, escalating a tier every 5 floors. Controls are one-thumb with zero decorative UI during play; fail feedback is instant and restart is one tap (under 1 second). Player benefit: the "lost ten minutes" feeling — pure absorbed play. Business benefit: flow density is why 7–10 minute sessions feel like 3; session length holds without any artificial padding.

### Peak-End Rule — every session ends on a lit park
Peaks are engineered: the cabinet-arrival sequence (crate thud, pry-bar creak, neon power-chord, crowd cheer) and the first-diamond marquee moment (the marquee spells your feat in lights). Ends are engineered: Gauntlet results resolve into the percentile banner and a slow pan of the park at dusk with visitors streaming toward your newest machine; closing the app from the park always shows fireworks if any milestone was hit that session. Player benefit: sessions are remembered by their best and last moments — both are built to be warm. Business benefit: remembered warmth is tomorrow's open rate; we deliberately place the day's biggest payout (Gauntlet) at the ritual's end, not its start.

### Collection Psychology — the park is the display case
Cabinets are the primary collectible (44 at launch, +2/month), with sub-collections layered on: medals per cabinet, mastery plaques, decoration sets per zone, skin lines, Tournament crowns. Crucially, the collection is *spatial* — collected things occupy ground, cast light, and attract visitors, which triggers the caretaking instinct flat checklists never reach. Player benefit: collecting feels like building, not hoarding. Business benefit: collection depth is the D30 answer for a novelty-driven genre — when "new game" excitement decays, "complete my park" remains.

### Competence, Autonomy & Mastery (Self-Determination Theory)
**Competence:** fifty separate mastery ladders mean everyone owns at least a few games where they are visibly good; medals calibrate so ~85% of players bronze a cabinet within three rounds while diamond stays a top-3–5% feat. **Autonomy:** no energy, no forced mode, no daily quota; skip any game forever; arrange the park your way; the Gauntlet is *offered*, never required. Autonomy — zero sunk cost, zero guilt — is explicitly our retention strategy for a low-commitment audience. **Relatedness (light):** visitors cheer, friends' ghost scores wave from cabinet marquees. Player benefit: the three needs SDT says make play self-sustaining. Business benefit: self-determined players retain on intrinsic fuel, which keeps our ad tolerance and review scores high enough to sustain the hybrid model.

### FOMO — bounded, cosmetic, honest
Daily **Spotlight**: three cabinets pay 2× Tickets until midnight (rotates fairly through the roster; the schedule is visible 24h ahead). Festival decorations are exclusive to their festival but return every year, stated plainly on the item card. Tournament crowns are the only true one-time items — they are trophies, and trophies *should* be missable. Nothing playable is ever time-locked away: every cabinet, once delivered, is yours forever. Player benefit: urgency spices the day without threatening the collection. Business benefit: Spotlight redirects traffic to under-played cabinets (roster health) and lifts session 2–3 counts; honest scarcity protects long-term trust that discount-fakery would burn.

### Habit Formation — cue → routine → reward, on a coffee break
**Cue:** the 9:00 local push ("Today's Gauntlet is live") plus the red-lit Gauntlet marquee dominating the park at first open. **Routine:** one 4-minute, 5-game run — short enough for a coffee break, structured identically every day. **Reward:** Tickets + percentile banner ("Top 22% today") + streak stamp + the dusk pan of the park. The routine anchors to existing real-world rituals (commute, lunch queue) because it is time-boxed and interruption-proof (a killed app resumes the run all day). Player benefit: a dependable daily pleasure with a clean end. Business benefit: Gauntlet participation ≥45% of DAU is the single health metric this game lives by; habits formed on rituals outlast habits formed on content.

### Reward Prediction — anticipation is the product
Dopamine peaks on prediction, not delivery, so we stretch prediction windows: the Delivery meter counts down ~20 hours; the in-round HUD shows a live pace marker creeping toward the next medal line ("gold pace!"), making the *approach* to reward visible in real time; the Wheel's tick slows theatrically before landing. Delivery then *over-honors* the prediction — the cabinet arrival ceremony is deliberately bigger than the teaser promised. Player benefit: the delicious lean-forward feeling, twice a minute. Business benefit: pace-marker HUDs raise retry rates (the near-miss you *caused* invites one more run — skill-based near-miss, not rigged).

### Intrinsic vs Extrinsic Motivation — protecting the fun from the payout
The intrinsic core is "I'm getting better at this tiny game" — Tickets and XP are framed as *recognition*, never the reason to play. Protections: mastery steps require play and cannot be purchased; leaderboards and Tournament are chip-free and purchase-blind (nothing buyable improves any score, ever); decorations are strictly cosmetic (no stat creep); rewarded videos add bonuses on top of full base payouts, never restore a docked baseline; medal thresholds are fixed at release, so a medal earned is never devalued. Player benefit: the fun stays the point. Business benefit: overjustification is the classic collection-game death spiral (players who play for tickets quit when ticket marginal value drops); guarding intrinsic motivation is guarding LTV.

### Principle → mechanic → owning KPI (design accountability map)

| Principle | Primary mechanic | Owning KPI (Section 16) |
| --- | --- | --- |
| Variable Rewards | Delivery silhouette; Prize Crates (published odds) | D1→D2 bridge; crate open rate |
| Zeigarnik | Paused-Gauntlet marquee; 19/20 pulse | Same-day session-2 rate |
| Goal Gradient | Feat-steps 16–20; meter final-10% glow | Sessions/day (4–7) |
| Endowed Progress | 6 starting cabinets; Opening Week stamps | D7 (15–19%) |
| Loss Aversion (armored) | Rain Checks; Tower loot kept on death | Streak survival rate |
| Curiosity Gap | Delivery teaser; Mystery Cabinet | Weekend DAU spike |
| Completion Bias | Medal walls; zone plaques; 44-slot board | Roster round spread; D30 |
| Flow | In-round logistic ramps; mastery start-tiers | Avg session (7–10 min) |
| Peak-End | Arrival ceremony; dusk-pan session close | Next-day open rate |
| Collection | Spatial park; decoration sets | Decorator-cohort D30 |
| SDT | 50 mastery ladders; zero coercion anywhere | Store rating ≥4.5 |
| FOMO (bounded) | Spotlight 2×; yearly-returning sets | Spotlight play share |
| Habit Formation | 9:00 cue → 4-min Gauntlet → stamp | Gauntlet ≥45% of DAU |
| Reward Prediction | Pace marker HUD; wheel tick | Retry rate |
| Intrinsic protection | Purchase-blind scores/medals | Payer-vs-free parity audit |

### The Ethical Line
Pocket Arcade engages through satisfaction, not compulsion. Standing commitments: streaks are armored (Rain Checks), never sold back after loss; no countdown timers on real-money purchases, ever; no fake discounts or invented "was" prices; ads follow strict pacing (Section 8) with none in the first ten minutes and none mid-round, mid-Gauntlet, or mid-Tower; scores are never purchasable; scarcity claims are literally true; spend-pacing alerts trigger a cooldown prompt at $99.99 cumulative in 48 hours; teen-heavy audience means default-on quiet hours for notifications and no social pressure mechanics tied to spending. The test for every feature: *would a player who reads exactly how it works like it more, or less?* If less, it does not ship.

## 3. Complete Gameplay Loop

### Install → First Open (target: first playable round within 25 seconds of first launch)
Store page leads with the arrival moment (crate → neon → cheer) and a five-up grid of micro-games — the promise is *variety with a home*. The 68 MB initial download contains the shell plus the first eight cabinets; the rest stream silently in the background. First open: no logo reel, no login wall. A dark park at dusk, a single glowing breaker switch, one line: "Flip it." The lights hum on, a crate thuds down, and Sushi Slice is playing within 25 seconds. Retention job: prove "instant play" before the player can doubt it.

### Tutorial (minutes 0–5): three rounds, three feelings
Round 1 (Sushi Slice, Reaction): guaranteed-win pacing, first Tickets spray. Round 2 (Neon Pairs, Memory): first medal — bronze stamps with a satisfying chunk. Round 3 (player's pick of Blockfall / Wire Loop / Sum Sprint): first autonomy. Then the park pull-back reveal: three cabinets lit, visitors trickling in, and the Next Delivery meter appears already 40% full ("your first delivery is close"). No text walls; every teach is a doing. Retention job: two medals + one choice + one open loop in under five minutes.

### First Win (minutes 5–9): the first delivery
Arcade XP from the tutorial rounds completes the meter; the full arrival ceremony plays for cabinet #4 (always Laser Limbo — our highest first-session repeat-rate game). The player experiences the signature moment on day one, then the Gauntlet marquee lights up: "Tomorrow, 9:00 — your first Gauntlet." Retention job: deliver the fantasy's proof (the park grows because I play) and set tomorrow's appointment.

### Second Session (same day: 40% of installs, target)
Pulled by: the Delivery meter parked at ~70% (Zeigarnik), the Spotlight banner (2× Tickets on a cabinet they already like), and — if notifications were accepted — one evening push at 19:30 only if the meter is ≥90% ("Your crate arrives tonight"). Session 2 shape: 6–10 Free Play rounds, a decoration purchase (first prop costs 200 Tickets; they hold ~350), visitors react. Retention job: prove sessions are worthwhile at *any* length; land the first voluntary spend of Tickets.

### Daily Habit (days 2–14, the stabilized ritual, minute-by-minute)
A typical Ritualist day, 22 minutes total across 4 sessions: **9:05** (4 min) — Gauntlet run, percentile banner, streak stamp, wheel spin. **12:40** (6 min) — new cabinet arrival (daily in week one), 5 rounds on it, bronze + silver. **17:20** (7 min) — Spotlight grinding for the Ferris Lights set, one interstitial after round 2, Tower attempt to floor 14. **21:10** (5 min) — Free Play on their best cabinet chasing gold, park tidy-up, fireworks if any milestone hit. Retention job: cabinets arriving every 20 hours make *every single day* of week one a small Christmas; the streak calendar quietly compounds.

### Long-Term Progression (weeks 2–8)
Delivery cadence relaxes (every 2 days, then weekly) exactly as mastery depth takes over: gold medals now require deliberate practice, Tournament Tuesday gives the week a summit, Season Ticket tiers (6-week arc) structure the mid-term, and Park Prestige levels gate grander decorations. The Grazer keeps grazing (Spotlight + Mystery Cabinet weekends); the Medal Hunter works the roster; the Park Keeper funds a zone remodel. Retention job: hand the retention baton from novelty (deliveries) to identity (my park, my medals, my percentile).

### Late Game (months 2+)
All 44 launch cabinets delivered; +2 new cabinets/month keep deliveries alive at a monthly rhythm. The chase becomes: diamond medals (top 3–5% feats), mastery step 20 plaques, Tournament league climb (Copper → Neon → Diamond league), Prestige 25+ showpieces (the Grand Marquee, the animated Ferris upgrade), and full decoration sets from festival cycles. Retention job: convert the top 10% into permanent residents whose parks are portfolio pieces.

### Endless Play (systems that never exhaust)
Four perpetual engines: (1) the content pipeline — 2 new cabinets/month plus Mystery Cabinet playtests mean the collection literally never completes; (2) the Daily Gauntlet — a fresh curated lineup and a fresh percentile every day forever; (3) Tower Mode — score-attack depth with weekly leaderboard resets; (4) seasonal decoration cycles — the park is redecorated, not finished. None of these require difficulty inflation; all scale with the roster.

### Lifecycle at a glance

| Stage | Window | Emotional beat | Retention job |
| --- | --- | --- | --- |
| Install → first round | 0–25 s | "it just started" | Prove instant play before doubt |
| Tutorial | 0–5 min | two medals, one choice | Endow the medal wall |
| First delivery | 5–9 min | the arrival ceremony | Prove the park grows because I play |
| Second session | same day | meter parked at ~70% | Land the first voluntary Ticket spend |
| Daily habit | days 2–14 | a small Christmas daily | Stamp the streak; anchor the 9:00 cue |
| Weeks 2–8 | ritual era | percentile climbing | Hand retention from novelty to identity |
| Months 2+ | resident era | diamonds, leagues, showpieces | Convert the top 10% into residents |
| Endless | forever | fresh lineup every day | Four perpetual engines, zero inflation |

## 4. Progression System

### Phase definitions

| Phase | Arcade Level | Days (typical) | Player state | What unlocks |
| --- | --- | --- | --- | --- |
| Beginner | 1–8 | 1–4 | Sampling; 6–12 cabinets; bronzes everywhere | Gauntlet (L2/day 2), Wheel (L3), decorations shop (L4), Tower (L6) |
| Intermediate | 9–20 | 5–21 | Ritual formed; favorite family emerging; first golds | Tournament Tuesday (L10), Season Ticket (L12), zone plaques (L14), skins shop (L15) |
| Advanced | 21–35 | 3–8 weeks | Roster ~75% delivered; mastery grinding; decorating seriously | Prestige showpieces (L22), Park Postcard studio (L25), league brackets (L28) |
| Expert | 36+ | months 2+ | Diamond chasing; league regular; park is identity | Grand Marquee (Prestige 25), custom marquee text (Prestige 30), spectator ghosts (L40) |

### Unlock schedule (features)

| Feature | Gate | Why gated there |
| --- | --- | --- |
| Free Play | Install | The product promise; zero friction |
| Cabinet deliveries | Tutorial end | The core loop's heartbeat starts immediately |
| Daily Gauntlet | Level 2 + day 2 | The ritual needs 6+ cabinets known, and day 2 makes it a *return* reward |
| Midway Wheel | Level 3 | A daily variable treat once the economy has meaning |
| Decoration shop | Level 4 | First ticket sink lands right as balances hit ~400 |
| Tower Mode | Level 6 | Needs 10+ cabinets for healthy variety; also our first "depth" reveal |
| Tournament Tuesday | Level 10 | Competition after competence; entering earlier bruises new players |
| Season Ticket | Level 12 | Mid-term structure once the daily habit exists |
| Mystery Cabinet visibility | Level 8 | Playtest data quality requires players past novice thrash |
| League brackets | Level 28 | Reserved as an Advanced-phase carrot |

### Difficulty scaling rules
Inside a round: every cabinet ramps on a logistic curve tuned so the final 15 seconds sit at ~90% of the player's demonstrated ceiling. Across rounds: start-tier rises with mastery step (masters skip the shallow open). Across the roster: new deliveries alternate family and intensity (never two twitch-heavy Reaction cabinets back-to-back). The Gauntlet curates 2 games from the player's strongest families, 2 from weakest, 1 wildcard — stretch without ambush. Tower escalates a global tier every 5 floors and never repeats a cabinet within 4 floors.

### Reward pacing rules (cadence of big moments)
Guaranteed highs: first session = 2 medals + 1 delivery; week 1 = one delivery ceremony *every day*; every day thereafter = Gauntlet percentile + at least one near-finish visible (Goal Gradient); every week = streak chest, Tournament result, 1–2 deliveries or a Mystery weekend; every 6 weeks = Season finale + festival. Rule: no engaged day ends without at least one stamped finish; the client tracks "milestones today" and quietly surfaces a reachable one when the count is zero.

### Player skill curve
What is actually trained: micro-read speed (Reaction), working-memory span (Memory), pattern decomposition (Logic), fine motor control under time (Dexterity), and numeric estimation (Numbers). Mastery is made visible deliberately: per-cabinet personal-best sparklines (last 20 runs), medal walls, pace markers mid-round, and the mastery plaque's gold trim on the physical cabinet. The transfer story matters: Gauntlet percentile is the composite skill score, and its 8-week trendline is shown on the Park Ledger — players can *watch themselves get sharper*, which is the deepest retention hook we own.

### Medal calibration & mastery anatomy

| Layer | Threshold rule | Expected reach | Reward |
| --- | --- | --- | --- |
| Bronze | ~40% of bot-calibrated ceiling | 85% of players within 3 rounds | 25 Tickets |
| Silver | ~65% of ceiling | 55% within week 1 | 50 Tickets |
| Gold | ~85% of ceiling | 20% of that cabinet's players | 100 Tickets |
| Diamond | Top 3–5% of live distribution, frozen at release | 3–5% ever | 250 Tickets + 15 Tokens + marquee moment |
| Mastery 1–5 | Rounds played + cumulative score | Anyone who likes the game | 40–60 Tickets/step; step 5 pays 3 Tokens |
| Mastery 6–15 | Family feats + score consistency | Regulars | 60–120 Tickets/step; steps 10/15 pay 5/8 Tokens |
| Mastery 16–20 | Single-feat sprints (Goal Gradient) | The dedicated | 150 Tickets/step; step 20: 15 Tokens + gold trim + plaque |

## 5. Economy Design

### Currency map (internal consistency contract for Sections 7–9)

| Currency | Role | Earned | Spent |
| --- | --- | --- | --- |
| Tickets | Soft, high-velocity | Every round, everywhere | Decorations, ticket-skins, chips, wheel re-spin |
| Tokens | Hard, low-velocity | Feats, mastery milestones, streaks, rare drops; IAP | Premium decorations, skin recolors, Tower 2nd continue, 3rd Gauntlet attempt, Early Delivery |
| Arcade XP | Progress (not spendable) | Every round | Fills Arcade Level + Next Delivery meter |
| Perk Chips | Booster consumables | Wheel, crates, punch card | One-round perks (Free Play / Tower only) |
| Crate Keys | Access | Tower floors 10/20/30, weekly chest | Open Prize Crates |
| Rain Checks | Streak insurance | 1 per 7-day streak (bank 2); comeback gifts | Auto-spend on missed Gauntlet day |
| Festival Lanterns | Season/event currency | Park Festival + holiday event play | Festival shop (exclusive decoration sets) |

### Tickets (soft)
**Earn:** round payout 6–20 base by performance (avg 10); first-time medal bonuses bronze/silver/gold/diamond = 25/50/100/250; Gauntlet 120 base + percentile bonus up to 120; Spotlight cabinets 2×; daily Punch Card 3×60 + 70 completion; Wheel EV ≈ 90; Tower milestones ≈ 70/day engaged. **Daily earn:** engaged (35 min) ≈ 900; casual (12 min) ≈ 450. **Sinks:** props 200–600; lights/paths 800–1,500; ride upgrades 2,500–5,000; showpieces 8,000–15,000; ticket-skins 3,500; chip crafting 150–300; wheel re-spin 300/day. **Pinch point (deliberate):** week 3–4, when Ride-tier decorating (2,500+) outpaces earn — this is where the Golden Turnstile doubler and festival 2× weekends read as *relief*, not rescue. Weekly engaged earn ≈ 6,300 vs. desirable sink appetite ≈ 8,000.

### Tokens (hard)
**Free earn ≈ 25/week:** streak day-7 chest (10), feats (2–10 each), mastery steps 5/10/15/20 pay 3/5/8/15 per cabinet, diamond medals (15), Prestige levels (20), Tournament placement (5–25), crate jackpot (50 @ 2%). **Sinks:** Early Delivery skip 40; Tower second continue 15 (first is rewarded video); third Gauntlet attempt 20; premium decorations 60–250; skin recolors 80; festival shop convenience top-ups. **Rule:** Tokens never buy score, mastery, or medals — only time-shifts and cosmetics. **IAP ladder:** $1.99 = 100 · $4.99 = 280 · $9.99 = 620 · $19.99 = 1,350 · $49.99 = 3,600 (top tier is the ceiling; no $99 whale tier — this is a broad-audience trust product).

### Energy — deliberately none
An instant-play variety app with an energy gate is a self-contradiction: our promise is "any moment is playable." Pacing that energy usually provides comes instead from ad pacing rules (Section 8), the 20-hour delivery rhythm, and daily-capped bonuses (Wheel, Spotlight, Gauntlet). The absence is marketed: "No energy. Ever." on the store page.

### Perk Chips (boosters)
Slow-Mo Chip (ramp starts 10% slower), Steady Hand Chip (+15% input tolerance), Second Wind Chip (one extra Tower mistake), Head Start Chip (+10% starting multiplier). **Earned** from Wheel (25%), crates (25%), punch card; craftable for Tickets (150–300). **Never usable** in Gauntlet or Tournament — competitive modes stay pure, and the UI says so ("Chips stay in your pocket here"). Sold only inside bundles, never à la carte — chips are a treat, not a treadmill.

### Crate Keys & Prize Crates
Keys drop at Tower floors 10/20/30 and from the weekly Punch Card chest; average engaged supply 5–6/week. Crates open with published odds (55/25/12/6/2 — see Section 2, Variable Rewards) and always animate in the park (visitors gather to watch). Anti-frustration: the 2% Token jackpot has a pity floor — guaranteed within 40 crates.

### Rain Checks & Festival Lanterns (special/season)
Rain Checks: earn 1 per 7 consecutive Gauntlet days, bank max 2, auto-spend with a warm message; 1 gifted in every comeback flow. Lanterns: earned only during festivals/holiday events from any round (1 per ~30 Tickets earned); spent in the festival shop; expire into 10 Tickets each at event end (never silently vanish — stated on pickup).

### Daily & weekly reward tables (engaged free player)

| Daily source | Tickets | Tokens | Other |
| --- | --- | --- | --- |
| ~30 Free Play/Tower rounds | 300 | — | XP, keys (Tower days) |
| Daily Gauntlet (+percentile) | 160–240 | — | Streak stamp |
| Punch Card (3 tasks + bonus) | 250 | — | 1 chip |
| Midway Wheel (free spin) | ~90 EV | rare | chips/keys |
| Spotlight bonus play | ~80 | — | — |
| First-time medals (avg) | ~60 | ~2 | — |
| **Daily total** | **≈ 900** | **≈ 2–4** | — |

| Weekly source | Tickets | Tokens | Other |
| --- | --- | --- | --- |
| 7-day streak chest | 300 | 10 | 1 Rain Check |
| Weekly Punch Card chest | 500 | 10 | 1 Crate Key |
| Tournament Tuesday (median) | 200 | 10 | crown (top 3 of bracket) |
| Feats + mastery milestones | 400 | ~12 | — |
| **Weekly total (incl. dailies)** | **≈ 6,300** | **≈ 45–55** | — |

### Balancing rules
Payer vs. non-payer: spending accelerates *cosmetic and collection* progress only; target ≤1.6× park-Prestige velocity for the Golden Turnstile + All Access stack, 1.0× (identical) for all skill surfaces — scores, medals, mastery, leaderboards are purchase-blind by architecture, not policy. Free users see a rewarded-video path to every convenience a payer has (Early Delivery, Tower continue, 2× Gauntlet payout). Booster earn rate for free users ≈ 6 chips/week — enough to make Tower pushes feel resourced.

### Anti-inflation and anti-hoarding levers
(1) The Golden Turnstile doubles *round payouts only* (~40% of daily income), not missions/streaks/wheel — bounding its inflation to +40%. (2) Decoration catalog prices tier with Prestige, opening deeper sinks as balances grow (showpieces at 8,000–15,000 absorb late-game wealth). (3) The decoration shop rotates 8 of 24 slots daily — buying windows discourage infinite hoarding without ever removing items permanently (full catalog cycles every 3 days). (4) Prestige counts Tickets *spent into the park*, not held — hoarding delays the thing hoarders want. (5) Seasonal decoration sets add fresh sinks every 6 weeks. (6) Remote-config payout multipliers per surface (launch value 1.0) allow ±15% tuning without client updates. Monitoring: median wallet balance vs. weekly earn ratio alarm at >2.5× (Section 16).

## 6. Level Design Philosophy

In a mini-games collection, "level design" means three nested crafts: the shape of a single round, the difficulty identity of each cabinet, and the curation of the roster and daily lineups. All three follow one rule: tension in waves, never a straight ramp.

### The shape of a round (30–90 seconds)
Every cabinet's round follows the same skeleton with different flesh: **Read** (0–5 s: one safe rep of the core verb), **Ramp** (a logistic climb with two deliberate plateaus — 3-second breathers where the pattern holds steady so the player consolidates), **Crest** (the last 10–15 s at ~90% of demonstrated ceiling), **Flourish** (a final high-value target worth 2× points — ending on an action, not a timer). Fail mid-round never ends Free Play rounds; mistakes cost multiplier, not existence. Only Tower treats mistakes as lives.

### Difficulty banding across the roster (target first-week fail/quit rates)

| Band | Roster share | Cabinet examples | Target "sub-bronze round" rate | Job |
| --- | --- | --- | --- | --- |
| Easy | 30% | Neon Pairs, Sum Sprint, Balloon Pop Row | ≤10% | Confidence, breathers, onboarding |
| Medium | 45% | Sushi Slice, Blockfall, Hoop Flick | 15–25% | The bulk of daily play; medal chases live here |
| Hard | 25% | Laser Limbo, Wire Loop, Pixel Duel | 30–40% | Skill checks; diamond prestige; Tournament picks |

### Pattern introduction → mastery → mixing
Each family owns a verb grammar that deliveries develop deliberately. Reaction: single-timing tap (Sushi Slice, delivery #1) → dual-lane dodge (Laser Limbo, #4) → rhythm-shifted timing (Green Light Grip, #11) → feint patterns (Pixel Duel, #19). Dexterity: straight trace (Wire Loop, #7) → curved trace under wind (Ink Trace, #14) → flick with bounce (Hoop Flick, #9) → sustained micro-balance (Beam Walk, #24). Logic, Memory, and Numbers follow parallel arcs. Mixing happens in modes, not cabinets: the Gauntlet mixes five families daily (curated 2-strong/2-weak/1-wild), and Tower interleaves the entire unlocked roster — so "pattern mixing" difficulty scales automatically with collection size. New mechanics never debut inside Tower or Gauntlet; a cabinet must be 48 hours old before entering lineups.

### Breathers, skill-checks, showcases
**Breather cabinets** (Easy band) are seeded into every Gauntlet at slot 3 — the ritual's midpoint exhales. **Skill-check moments** are Gauntlet slot 5 (always the player's stretch family) and Tower tier gates every 5 floors. **Showcase cabinets** are the Mystery Cabinet weekends and each month's second delivery — flashier mechanics, bolder micro-art, designed to be clipped and shared. Tower floors ending in 9 are "bonus floors": no mistakes possible, pure ticket harvest — tension release on a schedule.

### Content production at scale (the cabinet pipeline)
Cabinets are built by two-person pods (1 engineer, 1 designer/artist hybrid) on **CabKit**, our internal micro-game framework (Section 15): shared input, scoring, HUD, juice, and difficulty-curve services mean a pod ships a polished cabinet in 2 weeks (10 pod-weeks total including concept and tuning). Pipeline gates: paper pitch (fun verb in one sentence) → 3-day greybox → internal fun-test (8+ of 12 testers replay voluntarily = pass) → art pass inside the standard cabinet frame → **bot calibration**: an input-replay bot sweeps skill percentiles to set medal thresholds (bronze reachable by 85% within 3 rounds, diamond = top 3–5%) → Mystery Cabinet live playtest (keep-vote ≥70% and repeat-rate ≥2.2 rounds/player) → roster release. Two pods run continuously post-launch = 2 cabinets/month plus a Mystery candidate every other week. Threshold-setting is one-way: medal lines are frozen at release so earned medals never devalue.

### Launch roster excerpt (12 of 44 cabinets)

| Cabinet | Family | Verb | Round | Band | Delivery # |
| --- | --- | --- | --- | --- | --- |
| Sushi Slice | Reaction | tap timing | 45 s | Medium | 1 (tutorial) |
| Neon Pairs | Memory | pair recall | 60 s | Easy | 2 (tutorial) |
| Blockfall | Logic | shape fitting | 75 s | Medium | 3 (tutorial choice) |
| Laser Limbo | Reaction | lane dodge | 45 s | Hard | 4 (first ceremony) |
| Sum Sprint | Numbers | rapid arithmetic | 60 s | Easy | 5 |
| Wire Loop | Dexterity | steady trace | 50 s | Hard | 7 |
| Hoop Flick | Dexterity | arc flick | 45 s | Medium | 9 |
| Echo Keys | Memory | sequence echo | 60 s | Medium | 11 |
| Circuit Snap | Logic | path connect | 75 s | Medium | 14 |
| Crowd Count | Numbers | estimation | 40 s | Easy | 16 |
| Pixel Duel | Reaction | feint quick-draw | 30 s | Hard | 19 |
| Beam Walk | Dexterity | micro-balance | 90 s | Hard | 24 |

## 7. Retention System

Retention architecture in one sentence: the Gauntlet builds the habit, deliveries feed the curiosity, mastery and the park store the value. Target bands this system must deliver: D1 48–55%, D7 15–19%, D30 6–9%, with Gauntlet participation ≥45% of DAU as the daily health metric.

### Daily login: the Turnstile Calendar
Deliberately modest — the Gauntlet, not the login, is the ritual. Day 1–7 track: 100 Tickets / 1 Perk Chip / 150 Tickets / 1 Crate Key / 200 Tickets / 2 Chips / 400 Tickets + 5 Tokens. Resets weekly, no punishment for gaps (miss a day, resume where you left off). Collected at the turnstile gate with a satisfying ka-chunk; 3 seconds total, never a modal wall.

### Weekly arc
The week has a deliberate shape — anticipation early, a summit midweek, spectacle at the weekend, warmth at the close:

| Day | Beat | Retention job |
| --- | --- | --- |
| Monday | Punch Card week begins; Week Preview card (next delivery silhouette + event schedule) | Set the week's anticipation |
| Tuesday | Tournament Tuesday | The competitive summit |
| Wednesday | Quiet day; Goal Gradient prompts surface near-finishes | Midweek session insurance |
| Thursday | Retro Rewind — 6 oldest cabinets pay 2× mastery XP | Pull players back across the roster |
| Fri–Sun | Mystery Cabinet weekend (biweekly) or Zone Takeover | The spectacle spike |
| Sunday eve | Week Recap card — percentile trend, medals, park timelapse | Warm close + natural share (Peak-End) |

### Streaks and forgiveness
The Gauntlet streak calendar is the emotional center: each played day stamps; every 7th consecutive day pays a chest (300 Tickets + 10 Tokens + 1 Rain Check). Rain Checks (bank 2) auto-cover a missed day — messaging is warm ("Rained out yesterday — we covered your shift"). A fully lapsed streak preserves "Best Streak: 34" permanently on the calendar and restarts with a 3-stamp head start (Endowed Progress, softened restart). Streak milestones pay escalating cosmetic trophies:

| Streak milestone | Reward |
| --- | --- |
| Every 7 days | Chest: 300 Tickets + 10 Tokens + 1 Rain Check |
| 30 days | Silver turnstile skin + 40 Tokens |
| 100 days | Gold turnstile + park gate plaque + 100 Tokens |
| 365 days | "Year Pass" gate plaque + exclusive fireworks palette |

### Missions: Punch Card (daily) and Weekly Card
Daily Punch Card, 3 punches, always completable inside 12 minutes: one Gauntlet punch ("Run today's Gauntlet"), one variety punch ("Play 3 different families"), one stretch punch (personalized: "Beat your Blockfall best" if close, else "Earn 150 Tickets"). 60 Tickets each + 70 completion bonus + 1 chip. Weekly Card: 7 daily completions → chest (500 Tickets, 10 Tokens, 1 Crate Key). Missions never require spending, never require ads, and reroll once free per day (Autonomy).

### Achievements: Feats
Per-cabinet quirky feats (3 per cabinet: "Slice 12 sushi without a miss", "Finish Wire Loop with 5+ seconds spare") plus account feats ("Gold in every Memory cabinet"). Feats pay 2–10 Tokens and stamp the cabinet's plaque. 150+ feats at launch; surfaced contextually (the relevant feat card appears when a player gets close — Goal Gradient, again).

### Collections & albums
Four layers, all visible in the Park Ledger: the 44-slot cabinet board; per-cabinet medal walls (4 slots); zone plaques (all-gold per zone → animated zone marquee); decoration sets (6–10 pieces, festival sets return yearly). Ledger completion percentage is shown per layer, never as one crushing global number.

### Events cadence
Weekly: Tournament Tuesday + Retro Rewind. Biweekly: Mystery Cabinet weekend. Monthly: Park Festival (3 days, 2× Tickets everywhere, fireworks, festival decoration shop) and Zone Takeover on non-Mystery weekends (one zone's cabinets pay +50%, zone decorations discounted 30%). Quarterly: league season rollover. Yearly: 5 holiday events (Section 9). Rule: exactly one headline event live at a time; the park's Midway zone is the single event venue, so events have a *place*, not a popup.

### Season Ticket (6-week seasons)
Structure: 30 tiers, earned via Stamps (Gauntlet 10/day, Punch Card completion 5, mastery steps 2 each; tier = 35 Stamps; engaged players finish ~day 38, casual reach tier 15–18). Free track: 1,800 Tickets total, 6 chips, 3 keys, 1 decoration, 150 Tokens. Premium track ($4.99, or included with All Access): +400 Tokens, exclusive decoration set (returns in the vault a year later), 2 cabinet skins, 2 Rain Checks, gold fireworks tint. Tiers never contain gameplay power. Unpurchased premium progress is banked: buying the pass at day 40 unlocks everything already earned — no fear-of-starting-late, and we say so on the purchase sheet.

### Limited-time rewards policy
Festival decoration sets: exclusive for the event, return yearly (stated on card). Tournament crowns: genuinely one-time trophies. Mystery Cabinet participation badge: one-time. Everything else — cabinets, skins, decorations — permanent catalog. The rule is printed in the Ledger: "If it plays, it stays."

### Comeback flows (lapsed re-engagement)
**3 days:** push + gate gift: the paused Delivery meter completed (a crate is waiting at the gate) + 300 Tickets. **7 days:** crate + 500 Tickets + 1 Rain Check + streak-restore offer (one-tap restore of the lapsed streak, free, once per 60 days). **30 days:** "Grand Re-Opening": a personal 3-day event — 2 instant deliveries from their backlog, 2× Tickets, scripted visitor surge, and a "what's new in the park" tour (new cabinets since they left, shown as a delivery convoy). Comeback value is front-loaded into the first 5 minutes back; no guilt copy, ever ("The park kept your medals safe" — never "your visitors miss you… come back or else").

### Push notifications (verbatim copy — every line deep-links to its subject and names a true, current state)
1. "Today's Gauntlet is live: Sushi Slice, Laser Limbo + 3 more. Your 12-day streak is ready for its stamp."
2. "Your crate arrived. Wire Loop is being wheeled into the Sports Pier — come cut it open."
3. "Penny Falls pays double Tickets until midnight. You're 220 short of the Ferris Lights."
4. "Blockfall mastery 19/20. One clean run and the gold trim is yours."
5. "Rico edged your Hoop Flick record by 12 points. The cabinet's free all evening."
6. "Mystery Cabinet weekend: an unreleased game is in the Midway for 48 hours. Your vote decides if it stays."
7. (Comeback, day 7) "A crate's been waiting at your gate all week. The park kept your medals safe."
**Notification governance:**
- Caps: max 1/day default; 2/day only during festivals and only for players opted in to event pushes.
- Quiet hours: default 21:30–09:00 local, user-adjustable, enforced server-side (no client races).
- Send-time personalization: after 14 days of data, pushes target each player's modal session hour.
- Category toggles (streak / deliveries / social / events); social pushes fire only on a real friend action.
- Auto-mute: any category ignored 10 consecutive times stops sending and says so in the in-game inbox.
- No guilt copy, no synthetic urgency, no "we miss you" theater — every push names a concrete waiting thing.

## 8. Monetization Plan

Position: broad-audience hybrid — ads carry the base (respectfully), IAP and subscription monetize love, not pain. Revenue mix target: 72% ads / 28% IAP at month 1, trending to 60/40 by month 6 as All Access and Season Ticket mature. Blended ARPDAU target $0.09–0.13.

**Projected revenue mix:**

| Milestone | Ads | One-time IAP | Subscription + Season Ticket | Blended ARPDAU |
| --- | --- | --- | --- | --- |
| Month 1 | 72% | 20% | 8% | $0.09–0.11 |
| Month 3 | 67% | 21% | 12% | $0.10–0.12 |
| Month 6 | 60% | 22% | 18% | $0.11–0.13 |
| Month 12 | 55% | 22% | 23% | $0.12–0.14 |

### Rewarded video placements (the generous economy)

| Placement | Offer | Cap | Psychology | Guardrail |
| --- | --- | --- | --- | --- |
| Early Delivery | Unlock tomorrow's cabinet now | 1/crate | Curiosity gap resolved on demand; the impatient Grazer's favorite button | Base cadence generous; skipping never delays future crates |
| Tower Continue | Restore 1 mistake at death | 1/run | Loss aversion at peak — floor 27 is worth 30 seconds | Second continue costs Tokens; third never offered |
| 2× Gauntlet payout | Double the day's Gauntlet Tickets | 1/day | Amplifies the ritual's reward; watched at the daily peak | Base payout full without it; percentile/streak unaffected |
| Midway Wheel re-spin | One extra spin | 1/day | Variable-reward appetite, honestly fed | Free spin always first; odds identical and published |
| Chip top-up | 2 Perk Chips | 1/day | Resource comfort before a Tower push | Chips banned in competitive modes anyway |
| Spotlight extension | +1 hour of 2× on one cabinet | 1/day | Goal Gradient: finish the decoration fund tonight | Only offered when a sink target is within reach |

Expected RV consumption: 2.5–3.5/DAU. RVs are always additive bonuses on top of full base rewards — never restoring something the design withheld.

### Interstitial rules (exact)
Placements: after Free Play round results and Tower run-end only.

**Never moments (hard-coded, not remote-configurable):**
- Mid-round, in any mode.
- Inside the Gauntlet's five stages — the ritual is ad-clean; one slot is eligible after the results screen.
- Between Tower floors, or on the Tower death screen.
- During delivery ceremonies, medal stamps, or any tier-4/5 celebration.
- In the park editor, shop, or settings.
- Within the first 10 minutes of account age; session 1 is entirely ad-free if longer.

**Frequency rules:** minimum 2 rounds between interstitials AND a cooldown (remote-config, launch 180 s, hard floor 60 s); max 3/session; max 14/day; suppressed for 90 s after any rewarded video (a player who just gave attention is not immediately taxed again). Expected load: 5.5–7 interstitials/DAU → total ads/DAU 8–11. **Fatigue governor:** if the day's first session shows 2+ interstitial closes under 1 s (annoyance signal), the daily cap drops to 8 automatically.

### Banner policy: none
Banners pollute the park's diorama framing, depress session quality for pennies of eCPM, and contradict the premium-feeling shell that justifies our subscription. The screen belongs to the game.

### Offer wall: no
Our audience skews broad and includes 16–17-year-olds; offer walls import trust risk (scam-adjacent tasks, support burden) that a collection app living on long-term goodwill cannot afford. Revenue forgone is modest at our ARPDAU; trust is the asset that compounds.

### IAP catalog

| Item | Price | Psychology of purchase | Fairness guardrail |
| --- | --- | --- | --- |
| Opening Kit (starter) | $2.99 | Day 3–7, once: 300 Tokens + 3 chips + exclusive "First Season" gate sign; endowment for the park they now love | One-time, never re-offered at "discount"; no power |
| No-Ads | $5.99 | Removes interstitials (RVs stay, opt-in); buys quiet | Priced below annoyance threshold; RV bonuses unchanged |
| Golden Turnstile (doubler) | $9.99 one-time | Doubles round Ticket payouts forever; the decorator's engine | Round payouts only (+~40% income) — no leaderboard or medal effect |
| All Access Band | $6.99/mo | Every cabinet unlocked day one, No-Ads, gold skin line, premium Season Ticket, 300 Tokens/mo, 2 Rain Checks/mo | 7-day free trial, cancel-anytime link in-app; roster continues growing so value grows |
| Season Ticket premium | $4.99/6-week season | Structured completionist arc; banked-progress purchase | No gameplay power; late purchase unlocks all earned tiers |
| Cabinet skin packs | $1.99–$4.99 | Identity on the machines they've mastered ("my Blockfall") | Pure cosmetic; preview in-park before purchase |
| Token packs | $1.99–$49.99 | Convenience and cosmetics fund | No $99 tier; spend-pacing prompt at $99.99/48 h |

### Limited offers policy
Two per month maximum, tied to real moments (post-Tournament crown offer: skin bundle for the game you just ranked in; Festival bundle during Park Festival). Every offer shows its true catalog price history. No countdown timers on purchase sheets — offers state their real end date in calendar terms ("through Sunday").

### Anti-dark-pattern commitments
No fake discounts or invented anchor prices. No pay-to-progress walls dressed as difficulty (scores and medals are purchase-blind by architecture). No countdown pressure on real-money screens. No loot boxes for real money (all paid items are known quantities; the only variable rewards are free). No streak-loss monetization (Rain Checks are earned/gifted, never sold). No ad-gated core loop (every mode fully playable without watching anything). Spend-pacing awareness prompt at $99.99 in 48 hours with a one-tap store-level spending limit link. Subscription: clear price, trial-end push notification 24 h before billing, one-tap cancel path shown at purchase.

### Cabinet Lab: the portfolio flywheel (internal strategy)
Pocket Arcade is also a laboratory. Every cabinet reports standalone-game proxies: repeat rounds/player, D1 return-to-cabinet rate, session share, share-clip rate, Mystery keep-vote, and skip rate. A cabinet that sustains >8% of roster-wide round share for 4+ weeks with top-quartile repeat rate becomes a **spin-off candidate**: we test standalone appeal with ad creatives (CTR/CPI probe) before writing a line of code, then build the standalone with the full progression treatment, and cross-promote it on the park's "Coming Soon" billboard — the only cross-promo surface in the app (one slot, our titles only, never an interstitial). The flywheel runs both ways: standalone learnings return as cabinet upgrades, and Mystery Cabinet keep-votes feed the greenlight queue — we tell players plainly that their votes steer the roadmap ("You voted it in"), converting playtesting into ownership. Target: 2 validated spin-off candidates per year; the collection app becomes the cheapest UA instrument in the portfolio.

## 9. LiveOps Roadmap

### Weekly cadence
Monday: missions/weekly reset, Week Preview card (next delivery silhouette + event schedule — anticipation is scheduled). Tuesday: **Tournament Tuesday** — one spotlight cabinet, chips banned, best-of-3 qualifying runs, async brackets of 100 skill-matched players; top 3 per bracket earn tiered crowns; global champion's park name shines on every player's boardwalk marquee for a week; league points accumulate (Copper → Neon → Diamond leagues, quarterly seasons). Thursday: **Retro Rewind** — the 6 oldest-delivered cabinets pay 2× mastery XP (fights roster rot; steers Medal Hunters backward). Friday–Sunday (alternating): **Mystery Cabinet** weekend (unreleased game, 48 h, keep-vote — live playtesting as an event) or **Zone Takeover** (one zone +50% Tickets, zone decorations −30%).

### Monthly cadence
Week 1: new cabinet delivery #1 (roster). Week 2: Mystery Cabinet candidate. Week 3: **Park Festival** — 3 days, 2× Tickets everywhere, nightly fireworks shows, Festival Lantern shop with the month's exclusive decoration set. Week 4: new cabinet delivery #2 + Season Ticket beats (mid-season boost or finale). Monthly community goal: a global ticket tally ("Every park together: 2B Tickets") that, when hit, fires a synchronized fireworks finale in everyone's park + 20 Tokens — collective effervescence with zero pay pressure.

### Holiday events (annual, all in the Midway zone)
1. **Haunted Midway** (late Oct, 10 days): dusk deepens to violet; 3 spooky-skinned Mystery candidates; glow-pumpkin decoration set; "Lights Out" Gauntlet modifier (optional, +25% Tickets).
2. **Winterlights** (mid-Dec, 14 days): the park snows; string-light megaset; Secret Santa gift crates between friends (Tickets only, capped).
3. **Lunar Lantern Nights** (Jan/Feb, 7 days): lantern-lit boardwalk, red-gold decoration set, lantern-launch finale at event end.
4. **Boardwalk Splash** (July, 10 days): Sports Pier headline; water-themed skin line; squirt-gun Mystery Cabinet tradition.
5. **Grand Reopening** (launch anniversary, 7 days): every veteran's Best Streak and career stats celebrated on the marquee; heritage crate re-releases year-one festival sets.

### Community events
Mystery keep-vote results published monthly ("You voted, we're building it — Wire Loop 2 ships in March"); community goal tallies; a monthly "Park of the Week" gallery (opt-in Park Postcards, curated, no voting wars — editorial pick, winner gets a golden gate cosmetic).

### Content pipeline (who makes what, per week)
2 cabinet pods (2 people each): 2 roster cabinets + 1–2 Mystery candidates per month. 1 LiveOps designer: event configs, Gauntlet curation rules, Spotlight schedules (all CMS-driven, no client releases). 1 artist: monthly decoration set (8–10 pieces) + 2 skin lines. Weekly content cost ≈ 6 person-days of events/cosmetics + the standing pod cadence — deliberately sustainable by a 6-person LiveOps+content group.

### Example 12-week LiveOps calendar (post-global-launch quarter)

| Week | Deliveries & content | Events | Commercial beat |
| --- | --- | --- | --- |
| 1 | Cabinet #45 (Beam Walk) | Tournament Tue · Retro Rewind Thu · Zone Takeover (Retro Hall) | Season 2 Ticket starts |
| 2 | Mystery: "Magnet Maze" | Tournament · Mystery Cabinet weekend | — |
| 3 | Decoration set: Ferris Lights II | Tournament · Retro Rewind · Park Festival (3 days) | Festival bundle |
| 4 | Cabinet #46 (Echo Keys II) | Tournament · Zone Takeover (Numbers Alley) | — |
| 5 | Skin line: Chrome Retro | Tournament · Mystery: "Pinball Alley" | — |
| 6 | Cabinet #47 | Tournament · Retro Rewind · Season 2 finale week | Season 3 pre-view |
| 7 | Season 3 starts; decoration set | Tournament · Zone Takeover (Brain Dome) | Season 3 Ticket |
| 8 | Mystery: winner rebuild ships | Tournament · Mystery Cabinet weekend | — |
| 9 | Cabinet #48 | Tournament · Retro Rewind · Park Festival | Festival bundle |
| 10 | Haunted Midway prep content | Tournament · Zone Takeover (Sports Pier) | — |
| 11 | Cabinet #49 (spooky skin launch) | Tournament · **Haunted Midway begins** | Halloween skin pack |
| 12 | Mystery: "Ghost Grip" | Tournament · Haunted Midway finale | — |

### Future expansion hooks
League spectating (watch Diamond-league Gauntlet ghosts), player-designed decoration placement sharing (park blueprints), a sixth game family (two-thumb "Duet" cabinets — landscape experiments), and the spin-off cross-promo billboard maturing into a portfolio hub (Section 8, Cabinet Lab; Section 18).

## 10. Meta Game

### The Arcade Park Hub
The park is the home screen, the progress ledger, and the trophy room in one diorama: a vertical-scrolling boardwalk park at permanent dusk. Five zones: **Retro Hall** (Reaction cabinets, magenta neon interiors), **Brain Dome** (Logic + Memory, teal glass observatory), **Sports Pier** (Dexterity, boardwalk over water, amber lamps), **Numbers Alley** (Numbers, ticker-tape signage), and the **Midway** (seasonal venue: events, Mystery Cabinet, festival stalls). Every unlocked micro-game exists physically: delivered by crate, wheeled to its zone, placed on a socket (player may re-arrange within the zone freely).

| Zone | Families | Signature look | All-gold zone plaque reward |
| --- | --- | --- | --- |
| Retro Hall | Reaction | Magenta neon, checkerboard floor | Animated hall marquee + 30 Tokens |
| Brain Dome | Logic + Memory | Teal glass observatory | Dome aurora lighting + 30 Tokens |
| Sports Pier | Dexterity | Boardwalk over water, amber lamps | Lighthouse beam sweep + 30 Tokens |
| Numbers Alley | Numbers | Ticker-tape signage, chalk odds boards | Stock-ticker parade + 30 Tokens |
| Midway | Seasonal venue | Festival stalls, event stage | Rotates with the event calendar |

### How core-loop currency feeds it
Tickets buy decorations (props → lights/paths → ride upgrades → showpieces; 200–15,000). Arcade XP fills deliveries (new machines). Medals and mastery change the *machines themselves*: silver adds a glow trim, gold a marquee sign, diamond an animated topper and a permanent visitor queue; mastery step 20 adds gold filigree and a "Master" plaque visible in postcards. Nothing in the park is bought with score, and nothing in the park changes score — the park is where value is *stored and displayed*, never where advantage is sold.

### Visitors: the park's heartbeat
NPC visitor count = f(cabinets delivered, medal count, Prestige): ~8 visitors at hour one, ~60 by week 2, 200+ for Expert parks (rendered as lightweight instanced crowds). Visitors behave meaningfully: they queue longest at your highest-medal cabinets, gather to watch crate openings, run toward new arrivals (the signature moment), and picnic near decorated areas. The park *visibly thrives because you play* — the single clearest feedback loop in the game, and the emotional answer to "why keep going?" after novelty fades.

### Park Prestige
Prestige = weighted sum of cabinets (×10), medals (bronze 1 / silver 2 / gold 5 / diamond 15), mastery plaques (×10), and Tickets spent into decorations (per 100). Prestige levels 1–50 gate cosmetic grandeur: 5 = path styles; 8 = string lights; 12 = nightly fireworks (21:00 local, skippable); 18 = zone marquee animations; 22 = showpiece catalog; 25 = the Grand Marquee (displays your chosen feat); 30 = custom gate text (profanity-filtered); 40 = animated Ferris upgrade; 50 = the Comet Coaster silhouette on the skyline. Prestige only ever rises.

### Why this multiplies retention for this audience
Variety-seekers' classic failure mode is evaporation — nothing accumulates, so nothing is lost by leaving. The park converts scattered 45-second rounds into a *place with mass*: medals become architecture, play becomes population. For the 16–55 broad audience, it also provides the shareable identity artifact (the Park Postcard — Section 11) that pure score games lack. Decorator-cohort D30 in genre analogs runs 2–3× non-decorator D30; the park is explicitly our D30 instrument (novelty carries D1–D7; the park carries D30+).

### Strictly optional
Auto-Place mode (default ON) arranges everything tastefully with zero input; decorations are never required, never boost anything, and the park never demands maintenance (no decay, no visitor complaints, no timers). A player who only ever plays rounds still watches their park flourish on autopilot — the meta rewards attention but never taxes inattention.

## 11. Social Features

### Leaderboards (scoped to stay motivating)
Per-cabinet: friends list + percentile band ("Top 12% worldwide") — never a global top-100 wall of strangers' unreachable scores. Daily Gauntlet: friends ranking + global percentile + bracket-of-100 (skill-matched cohort, so mid-skill players experience winnable races). Tower: weekly best-floor, friends + bracket. All boards are purchase-blind and chip-free by architecture; attempts are capped and equal (Gauntlet: 1 free + 1 RV + 1 Token attempt for everyone; single-attempt scores wear a "First Try" star).

### Friends, ghosts, challenges
Friends via code/QR (no contacts import at launch — trust posture). Friends' **ghost marks** appear on cabinet marquees ("Maya: 4,120") and as pace ticks mid-round in Free Play (toggleable). **Challenge Flyers**: after any strong round, send a one-tap dare (deep link, works without install via app-store fallback) — "Beat my 3,980 on Sushi Slice"; accepting stakes 50 Tickets each, winner takes the pot (Tickets only, capped 3 stakes/day — friendly, not gambling).

### Sharing: the Park Postcard (organic growth engine)
One tap renders a postcard: the player's park at dusk, fireworks burst, stat strip (cabinets / medals / best streak / rarest crown), park name on the gate, and a subtle install QR. Auto-offered (never forced) at share-worthy peaks: first diamond, Prestige milestones, Tournament crowns, festival finales, and the Week Recap. Target: ≥4% of WAU share ≥1 postcard; postcard-attributed installs tracked via link params.

### Gifts
Daily friend gift: 50 Tickets (send-and-receive, cap 10/day) — a reason to open the app that costs nothing. Winterlights adds gift crates (cosmetic contents only). No giftable hard currency (fraud surface, pressure surface).

### Guilds — phase 2: Boardwalk Clubs
Post-launch (month 4+): clubs of 20, one shared weekly goal (club Gauntlet aggregate → cosmetic club banner on each member's gate), club chat limited to presets + emotes (moderation-light). No club-versus-club spending wars; clubs are co-presence, not obligation. Ship only if D30 cohorts show ≥15% of actives adding 2+ friends organically.

### Rollout phasing
This genre's audience uses lightweight comparison and identity-sharing heavily, and heavyweight coordination barely at all — the roadmap spends accordingly:

| Phase | Ships | Gate to proceed |
| --- | --- | --- |
| Launch | Leaderboards, percentiles, ghosts, Challenge Flyers, Park Postcards, gifts | — |
| Month 2 | League brackets mature; spectator ghosts for Tournament finals | Tournament reach ≥25% of WAU |
| Month 4+ | Boardwalk Clubs | ≥15% of D30 actives with 2+ friends |

## 12. Visual Direction

### Art style
Neon-retro arcade warmth meets cozy park at dusk. Touchstones in words: (1) a boardwalk photographed at blue hour — deep navy sky, string lights just switched on, wet-look reflections on the planks; (2) 1980s cabinet marquee art — chunky letterforms, chrome bevels, starburst accents — redrawn soft and rounded, never gritty; (3) miniature-diorama tilt — the park reads like a lovingly lit model railway, slightly toy-proportioned, zero grime. Inside cabinets, each micro-game keeps its own micro-art-style (pixel, flat-vector, claymation-look, blueprint) mounted inside the unified cabinet frame and HUD shell — consistency where it counts (controls, results, legibility), variety where it delights (the game itself).

### Camera & lighting
Park: fixed-angle 2.5D vertical diorama, pinch-zoom between postcard view and cabinet close-up; permanent dusk with a subtle 24-hour tint cycle (warmer at real-world evening). Rounds: flat orthographic full-screen, zero camera motion (legibility is king at 45 seconds). Lighting model: emissive neon + soft global warmth; every new cabinet literally adds light to the park — progress is luminance.

### Animation principles & juice policy
Snappy in, soft out (80–120 ms eases); squash-and-stretch on all interactive props; visitors animate at 2 frames of personality, never distracting. Juice budget per event, strictly tiered: taps (small spark, 60 ms), scoring (count-up + ticket flutter), medals (stamp + radial flash + haptic), deliveries (full ceremony, 6 s, skippable after first view per cabinet), diamonds (marquee letters ignite one by one). Rule: juice magnitude tracks reward magnitude — we never spend fireworks on trivia, so fireworks stay meaningful.

| Juice tier | Trigger | Treatment | Duration |
| --- | --- | --- | --- |
| T1 | Tap registered | Contact spark + 10 ms haptic tick | 60 ms |
| T2 | Score / Ticket gain | Count-up + ticket flutter | 400 ms |
| T3 | Medal / mastery step | Stamp, radial flash, strong haptic | 900 ms |
| T4 | Delivery / chest / streak | Full ceremony; the park itself reacts | 4–6 s |
| T5 | Diamond / crown / jackpot | Marquee cascade + fireworks + crowd | 6–8 s |

### Feedback hierarchy (every tap answers within 100 ms)
1. Input registered: ≤50 ms visual (contact spark at thumb point) + optional 10 ms haptic tick.
2. Game-state consequence: ≤100 ms (hit/miss color + sound).
3. Economy consequence: result screen only (Tickets fly to the counter — never mid-round HUD spam).
4. Meta consequence: park on return (meter ticks, visitors react). Nothing important communicates through color alone (Section 14, accessibility).

### Engineered satisfying moments
The Delivery (crate thud → pry-bar creak → panels fall → neon flickers → power-chord + crowd cheer → visitors sprint over). First diamond: the boardwalk marquee spells the feat in chasing bulbs ("MAYA — DIAMOND — SUSHI SLICE"). Streak day 7: turnstile spins gold. Zone completion: the whole zone's signage performs a 4-second light show. Festival finale: synchronized fireworks over every player's park. Wheel jackpot: token coins rain into the tray with rising pitch.

### Color palette (hex families)
Deep navy field: #0E1B33 / #16264A. Teal neon: #2AD4C8 / #63F0E4. Magenta neon: #FF4FA3 / #FF8AC2. Amber glow: #FFB347 / #FFD98A. Boardwalk warm neutrals: #6B4F3A / #A67C52. Success #3EE07A, caution #FFB347, error #FF6B6B (error always paired with icon + haptic). UI text on navy at ≥7:1 contrast.

### UI style & UX principles
UI as park signage: buttons are marquee chips, tabs are ticket stubs, progress bars are bulb strings that light bulb-by-bulb. Type: rounded geometric sans, 3 sizes only. Principles: one primary action per screen; every screen exits in one tap; numbers count up, never teleport; nothing blinks unless tappable; celebrate in the world (park) rather than in modals whenever possible.

## 13. Audio Design

### Music strategy
The park runs one adaptive score: a warm synthwave bed (72 BPM) with boardwalk instrumentation (vibraphone, soft square leads) that gains layers with Prestige — an Expert park audibly hums. Each cabinet owns an 8-bar chiptune-adjacent motif in its micro-style that plays only during its rounds, keyed to the park bed's root so cabinet-hopping never clashes. Gauntlet mode strings the five motifs over a shared percussion spine, accelerating +6 BPM per stage — the ritual has a build.

### Ambient layer
Dusk park bed: distant crowd murmur, gulls off the Pier, popcorn pops near stands, coaster rattle far away, string-light buzz up close (zoom-dependent mix). Visitor density modulates crowd volume — a thriving park *sounds* thriving. Ambient ducks −12 dB during rounds.

| Zone | Ambient signature | Instrument color |
| --- | --- | --- |
| Retro Hall | CRT hum, coin clinks | Square-wave leads |
| Brain Dome | Soft chimes, page turns | Vibraphone |
| Sports Pier | Gulls, water lap, plank creak | Marimba + brush kit |
| Numbers Alley | Ticker clatter, abacus clicks | Pizzicato strings |
| Midway | Crowd swells, barker calls | Brass hits (events only) |

### ASMR layer (the tactile verbs)
Crate delivery: wood thud with sub-thump, pry-bar creak, panel clatter, neon flicker-buzz, power-chord bloom. Tickets: paper-spool shirr into the tray. Medals: brass stamp with felt landing. Decorating: soft socket click + string-light tinkle. Wheel: bakelite clicks slowing to the final tock. Park scrolling: faint planks underfoot. All recorded foley-first, EQ'd warm (no harsh highs — this is a cozy arcade).

### Reward sounds (variable-reward tiering)
Five tiers, strictly reserved: T1 tap-positive (soft blip); T2 round score (ticket shirr + two-note rise); T3 medal (stamp + chord, pitch rises bronze→diamond); T4 delivery/streak chest (power-chord + crowd cheer); T5 diamond/jackpot/crown (marquee bulb cascade + full cheer + firework crackle). Higher tiers never play for lower events — scarcity keeps the top tier spine-tingling.

### Failure and win sounds
Failure: a muted wooden thunk + gentle downward slide — round ends "aw, again!" not "you failed" (mistake audio is quieter than success audio by design). Tower run-end: a warm crowd "ohhh" that resolves into applause for the floor reached. Wins: clean major-key resolutions, always ending on the tonic — closure you can feel.

### Session emotional arc (Peak-End in audio)
Open: turnstile ka-chunk + park bed swells (homecoming). Middle: round motifs and reward tiers do the work. End: returning to the park after the day's last milestone triggers the "dusk settle" mix — bed drops to half, string-light buzz forward, one distant firework if any milestone was hit. Sessions end on warmth, and the ear remembers.

### Mix policy
Full feedback survives music-off: all T1–T5 cues live in the SFX bus; haptics mirror T3+ events. Separate sliders (music/SFX/haptics), auto-duck for voice calls, no audio ads ever, and the entire game is fully playable silent (visual-only parity checked per cabinet in QA).

## 14. UX Design

### Menu map & navigation model
```
PARK (home, vertical scroll)
 |- Gauntlet marquee  -> run -> results -> park
 |- Any cabinet       -> Free Play round -> results -> (retry | next | park)
 |- Tower gate        -> run -> results -> park
 |- Bottom dock (thumb arc): Park | Play | Ledger | Shop | More
     |- Ledger: collection board · medals · feats · stats · calendar
     |- Shop: decorations · skins · Tokens · All Access
     |- More: settings · help · privacy · restore purchases
```
Everything reachable in ≤2 taps from the park; all primary actions live in the bottom 40% of the screen (one-thumb reach, both hands supported via mirrored dock option).

### Tutorial flow (show-don't-tell)
Screen 1: dark park + breaker switch ("Flip it") — one tap. Screen 2: crate lands, opens itself — Sushi Slice round with ghost-thumb demonstration for 3 seconds, then live (no text). Screen 3: results — Tickets fly, meter appears. Screen 4: Neon Pairs round → first medal stamp. Screen 5: pick-your-third card (3 choices). Screen 6: park pull-back, delivery meter at 40%, one line: "Play anything. The park grows." Total ≤5 minutes; skip chip visible from screen 2 (skippers get the same grants); time-to-first-win target: first medal ≤4 minutes for P75.

### Accessibility
Colorblind-safe medal iconography (shape-coded: circle/square/star/diamond) and a 3-palette colorblind mode validated per cabinet in the pipeline; font scaling 100/115/130% (UI reflows, no truncation); haptics toggle; reduced-motion mode (disables screen shake, parallax, firework strobes; ceremonies become cross-fades); no flashing above 3 Hz anywhere; left/right-hand dock mirroring; all timing-critical cabinets expose a "Steady" assist toggle (+20% timing windows, medals still earnable — separate assist leaderboard flag, stated plainly).

### Short-session support (<3 minutes must satisfy)
One Free Play round is a complete unit: open → round → result → close in under 90 seconds with progress banked (Tickets, XP, meter). The Gauntlet suspends mid-run all day (Zeigarnik as a *convenience*). Nothing in the game requires an unbroken 5-minute window; interruptions (calls, locks) auto-pause rounds with a 3-2-1 resume.

### Long-session support (no fatigue walls)
No energy, no daily play caps, no diminishing payouts within a day (anti-inflation lives in sinks, not in punishing play). Variety is the anti-fatigue mechanism: the "Next cabinet" button on results cycles smartly (never the same family twice in a row). Thermal/battery courtesy prompt after 45 continuous minutes ("The park will keep the lights on — stretch break?") — dismissible, never repeated same-day.

### Offline support (exact behaviors)
Sync rules: local-first writes, server reconciliation on connect; ad-dependent bonuses are simply absent offline (base rewards always full).

| Capability | Offline behavior | On reconnect |
| --- | --- | --- |
| Free Play / Tower | Fully playable | Queued scores submit; leaderboards update |
| Daily Gauntlet | Runs from 48 h of cached lineup seeds | Percentile assigned; streak stamp reconciled, never revoked |
| Park editing / Ledger | Fully available | Layout syncs (latest timestamp wins) |
| Deliveries | Meter fills; ceremony plays | Schedule verified server-side |
| Tournament / shop / Mystery / sharing | Unavailable, stated calmly at the venue | Resume instantly |
| Ads & RV bonuses | Absent; nothing base is withheld | Daily caps recalculated |

## 15. Technical Scope

### Engine & client architecture
Unity 6 (URP, 2D renderer) — the series default, and specifically right here: additive scene loading per cabinet, mature ad-mediation SDKs, and Addressables for streaming the roster. Alternatives considered: Godot 4 (weaker ad/mediation tooling at our scale), native (untenable across 50 modules). Architecture: a thin **Shell** (park, modes, economy, meta) plus **CabKit**, the micro-game framework — every cabinet is a self-contained Addressable module implementing ICabinet (Init/StartRound/Tick(dt)/EndRound → RoundResult{score, feats, inputTrace}), consuming shared services (input grammar, difficulty curves, HUD, juice, audio tiers, analytics). CabKit is the moat: it is why a pod ships a cabinet in 2 weeks and why 50 games feel like one product.

### Data structure sketch (key models)
PlayerProfile{arcade_level, xp, tickets, tokens, streak{count, best, rain_checks}, entitlements}. CabinetState[]{cabinet_id, high_score, medal_tier, mastery_step, rounds_played, skin_id}. ParkState{zone_layouts[], decorations[], prestige, visitor_seed}. DeliverySchedule{next_cabinet_id, meter_xp, eta}. GauntletDay{date, lineup[5], attempts[], best_score, percentile}. EventState{active_event_id, lanterns, festival_shop_stock}. All server-authoritative for economy/scores; park layout client-authoritative.

### Cloud save & conflict resolution
Silent account (device key) at first open; optional platform sign-in at first cross-device need. Field-level merge on conflict: currencies/medals/mastery take per-field maximum (never lose progress), park layout takes latest-timestamp, streaks take the more generous interpretation, entitlements are server truth. A visible "restored from the cloud" toast; no destructive overwrite ever without explicit choice.

### Analytics, remote config, LiveOps tooling
Analytics: event pipeline to BigQuery via our standard collector + a product-analytics front end; ad revenue via mediation ILRD. Remote config/feature flags: payout multipliers, ad pacing, delivery cadence, medal-assist parameters, event toggles — all server-side with cohort targeting. LiveOps CMS ("Marquee"): schedules deliveries, Spotlights, Gauntlet curation weights, events, festival shops, and Mystery Cabinet flights with preview-on-device; no client release needed for any calendar operation. Score integrity: server-side sanity bounds per cabinet (max possible score, min round duration) + sampled input-trace replay validation on top-percentile submissions; violators shadow-flagged off leaderboards.

### Performance targets & team
| Target | Value |
| --- | --- |
| Min spec | Android 8.0 / 2 GB RAM (2018-tier) at stable 30 fps |
| Standard | 60 fps on 4 GB+ devices; frame rate always beats effects |
| Initial download | ≤75 MB (shell + first 8 cabinets) |
| Full roster on disk | ≤340 MB, streamed via Addressables (4–6 MB per-cabinet budget) |
| Cold start | ≤4 s to park; ≤3 s park → round |
| Battery | ≤8% per 30 min on reference mid-tier device |
| Thermal policy | Particles degrade first; input latency never |
| Crash-free sessions | ≥99.5%, gating every release |

Team at production peak: 22 — 6 shell engineers, 4 pod engineers, 4 designers (2 embedded in pods), 4 artists + 1 tech artist, 1 audio designer, 1 PM, 1 producer, plus shared QA (3) and data (2).

## 16. Analytics Plan

### Event taxonomy (snake_case; all events carry session_id, arcade_level, ab_cohorts)
| Event | Key parameters |
| --- | --- |
| round_start / round_end | cabinet_id, mode, mastery_step, score, medal_new, duration_s, fail_type, retry_index |
| gauntlet_start / gauntlet_stage_end / gauntlet_end | date_seed, stage_index, cabinet_id, stage_score, total_score, percentile, attempt_index |
| tower_floor_end / tower_run_end | floor, mistakes_left, crate_awarded |
| delivery_meter_tick / cabinet_delivered | cabinet_id, hours_since_last, via_rv_skip |
| medal_earned / mastery_step_complete | cabinet_id, tier_or_step, rounds_at_earn |
| ticket_earn / ticket_spend / token_earn / token_spend | source_or_sink, amount, balance_after |
| ad_impression / rv_offer_shown / rv_complete | placement, ecpm_band, session_ad_index |
| iap_initiated / iap_complete | sku, price_usd, offer_context |
| park_edit / postcard_shared / challenge_sent | item_id, zone, share_channel |
| event_participation | event_id, action, lanterns_earned |
| vote_cast (Mystery) | cabinet_candidate_id, keep_bool, rounds_played |

### Funnels
Install funnel: install → first round start (target ≥95% of first opens) → tutorial complete (≥88%) → first medal (≥80%, P75 ≤4 min) → delivery #4 ceremony (≥70%) → D1 return. Ritual funnel: D2 Gauntlet unlock seen → first Gauntlet run (≥60% of D2 actives) → 3-day stamp (≥55% of starters) → 7-day chest (≥35%). Monetization funnel: store view → sheet open → purchase; RV funnel: offer_shown → started → completed per placement (completion ≥92%).

### KPI table (genre-appropriate targets)
| KPI | Target band | Notes |
| --- | --- | --- |
| Tutorial completion | ≥88% | Three rounds, ≤5 min |
| D1 / D7 / D30 | 48–55% / 15–19% / 6–9% | Novelty-boosted D1 is the genre signature; D30 defended by park + cadence |
| Sessions/day (DAU) | 4–7 | Avg session 7–10 min |
| Gauntlet participation | ≥45% of DAU | **The health metric**; alarm at <40% for 3 days |
| Ads/DAU | 8–11 | 5.5–7 interstitial + 2.5–3.5 RV; fatigue caps in Section 8 |
| Round quit-rate per cabinet | <8% | Mid-round abandons; >12% flags a cabinet for tuning |
| Payer conversion (D30 cohort) | 2.0–3.0% | All Access attach 0.4–0.7% of installs |
| ARPDAU | $0.09–0.13 | 72/28 ads/IAP at M1 → 60/40 by M6 |
| Crash-free sessions | ≥99.5% | Gate for every cabinet release |

### Difficulty & roster drop-off monitoring
Per-cabinet dashboards: sub-bronze round rate vs. band target, quit rate, repeat rate, share of roster rounds, mastery-step stall points (steps with >30% week-long stalls get retuned rewards, never retuned medal lines). Gauntlet lineup post-mortems: any daily lineup with completion <70% triggers curation-weight review — a too-hard Tuesday must never cost a streak silently.

### The D30 decay counter-program (measured explicitly)
Novelty-driven collections bleed at D30; our defenses are instrumented as cohort flags: players with ≥1 delivery in the last 7 days (cadence never exhausts), decorator flag (≥5 placements), streak ≥7, league participant. Weekly cohort report tracks D30 by flag combination; the roadmap invests in whichever flag shows the strongest lift (launch hypothesis: decorator × streak is the golden cohort). Cohort/LTV method: weekly install cohorts, LTV = ad ILRD + net IAP by cohort-day, projected via retention-curve fit at D7/D14/D28 checkpoints; target D30 LTV $1.60–2.20 in T1, payback ≤8 weeks at $0.50–0.80 CPI.

## 17. A/B Testing Ideas

All tests: minimum 14-day windows, install-cohort split, one variable each, shipped via remote config. Universal guardrails on every test: crash-free ≥99.5%, store rating trend flat, refund rate flat.

1. **Interstitial cooldown 180 s vs. 120 s.** If we shorten to 120 s, ads/DAU rises ~15% because natural round cadence supplies more eligible moments — but session 3+ starts must not drop >2% and D7 must hold (annoyance compounds across days). Guardrails: D7, sessions/day, interstitial insta-close rate.
2. **Starting cabinets 6 vs. 8.** If we grant 8, D1 rises 1–2 pts because early variety extends session 1 (novelty dopamine front-loaded) — but delivery anticipation may weaken. Guardrails: D3 delivery-ceremony attendance, week-1 sessions/day.
3. **Delivery cadence 20 h vs. 28 h (cabinets 7–20).** If we slow to 28 h, week-1 retention may *rise* because each arrival lands as a fresh peak rather than background noise (reward prediction needs a gap). Guardrails: D7, day-2/3 return rate, RV Early Delivery uptake (should rise, not collapse).
4. **Gauntlet unlock day 2 vs. day 1.** If day 1, ritual formation starts earlier but competence is thinner (worse first percentile → discouragement). Hypothesis: day 2 wins D7 by 1+ pt via better first-Gauntlet experience. Guardrails: first-Gauntlet completion, D2 return.
5. **Percentile banner vs. rank number.** If we show "Top 22%" instead of "#48,112", repeat Gauntlet attempts rise (attainable comparison fuels competence; raw rank humiliates). Guardrails: RV 2× uptake, next-day Gauntlet participation.
6. **Pace marker HUD on vs. off (Free Play).** If on, retry rate rises ~10% because near-misses become visible and self-attributed. Guardrails: round quit-rate (mid-round), session length (must not balloon past comfort).
7. **Wheel position: park center vs. dock badge.** If center, daily engagement with the wheel rises but park scene cleanliness suffers. Guardrails: postcard share rate (park beauty is an asset), wheel RV re-spin rate.
8. **All Access trial 7-day vs. 3-day.** If 7-day, trial starts rise and day-one roster access builds habit deep enough that paid conversion after trial is stronger despite the longer free window. Guardrails: trial-to-paid ≥40%, refunds, D30 of trial cohort.
9. **Starter pack price $2.99 vs. $4.99.** If $2.99, conversion volume gain outweighs per-unit loss (first-purchase friction dominates at this LTV band); early payers retain better (endowment). Guardrails: ARPPU, later-pack cannibalization.
10. **Golden Turnstile at $9.99 vs. $7.99.** If $7.99, doubler attach among decorators rises enough to lift net IAP; decorators' D30 lifts as sinks unlock faster. Guardrails: ticket inflation (median wallet ratio <2.5×), decoration sell-through.
11. **Spotlight count 3 vs. 5 cabinets.** If 5, more players find a spotlighted favorite (session 2 trigger) but 2× ubiquity dilutes urgency. Hypothesis: 3 wins on sessions/day. Guardrails: spotlight play share, Gauntlet participation (must not cannibalize).
12. **Comeback restore: automatic vs. one-tap choice.** If choice ("Restore my streak"), restored players' subsequent 14-day Gauntlet participation is higher than auto-restore (self-attributed recommitment beats passive gift). Guardrails: 7-day-lapsed return rate.
13. **Tutorial third-game choice vs. fixed.** If choice of 3, D1 rises ~1 pt (autonomy imprint in minute 3). Guardrails: tutorial completion, time-to-first-medal.
14. **Mystery Cabinet vote framing: "Keep it?" vs. 5-star rating.** If binary keep-vote, participation doubles (decision cost lower) and the roadmap signal is cleaner. Guardrails: rounds-per-voter (need real play before voting), vote rate ≥50% of players who tried it.

## 18. Expansion Ideas

**Next 3 months (post-global):**
1. **Boardwalk Clubs** (Section 11): 20-player clubs with weekly aggregate goals and gate banners — ship behind the friend-graph health gate.
2. **Cabinet Remix modifiers:** weekend mutators for mastered cabinets (mirror mode, double speed) at mastery 15+ — re-freshens old favorites for Medal Hunters.
3. **Photo Mode for postcards:** filters, time-of-day slider, visitor pose packs — feeds the share engine.
4. **Assist analytics pass:** tune Steady-assist adoption vs. medal integrity; expand assists per family if adoption is healthy.

**3–6 months:**
5. **Duet cabinets (sixth family pilot):** two-thumb landscape experiments delivered via Mystery weekends; graduates only on exceptional keep-votes.
6. **League spectating:** watch Diamond-league Gauntlet ghost replays with input visualization — aspirational content that costs no new gameplay.
7. **Park Blueprints:** save/share full park layouts; friends can visit parks as walkable dioramas (read-only).
8. **Seasonal Midway rides:** decorative animated rides (carousel, drop tower) as long-horizon showpiece sinks (25,000+ Tickets) for wealthy veterans.
9. **Second annual event wave:** regional holidays (localized festival skins) where store data shows concentration.

**6–12 months:**
10. **Spin-off graduation program:** first standalone launch from Cabinet Lab telemetry, with park cross-promo billboard and shared account cosmetics ("founding player" trim in both apps).
11. **Creator cabinets:** parameterized level packs inside select Logic/Numbers cabinets built with a no-code internal editor; community-voted packs enter Retro Rewind rotations.
12. **Boardwalk Story vignettes:** 30-second wordless visitor stories that unlock at Prestige milestones (the couple who met at your Sushi Slice cabinet) — emotional deepening, zero systems cost.
13. **Wearable/widget companion:** streak status + today's Gauntlet lineup as a home-screen widget; one-tap into the ritual.
14. **Ethical difficulty research track:** publish our medal-calibration methodology internally as the portfolio standard for skill-fairness across games.

## 19. Risks

| Risk | Why it could kill the game | Early-warning metric | Prevention / mitigation |
| --- | --- | --- | --- |
| Novelty cliff at D14–D30 | Genre's structural weakness: when "new game tomorrow" slows, Grazers evaporate and DAU halves | D14→D30 curve slope vs. model; delivery-cohort flag retention (Section 16) | Cadence never hits zero (2/month forever); handoff systems (park, mastery, leagues) instrumented as cohort flags; invest roadmap into strongest flag |
| Quality variance across 50 cabinets | Three bad cabinets poison trust in the whole roster ("this app is shovelware") | Per-cabinet repeat rate, quit rate >12%, Mystery keep-vote <70% | Pipeline fun-gate + bot calibration + Mystery live playtest before roster entry; bottom-decile cabinets get reworked or retired to the vault (with owner notice) |
| Content treadmill economics | 2 pods forever is real money; if cabinets stop paying back, cadence dies and the novelty engine stalls | Cost per cabinet vs. marginal retention lift; pod velocity | CabKit keeps cost ≈10 pod-weeks/cabinet; Mystery telemetry kills weak concepts pre-polish; spin-off upside (Cabinet Lab) subsidizes the pipeline |
| Ad-load trust damage | Broad 16–55 audience churns silently at perceived greed; reviews sink UA efficiency | Interstitial insta-close rate, session 3+ decline, store rating <4.3 | Hard caps + fatigue governor (Section 8); ad-free first 10 min; No-Ads at $5.99; quarterly "ad respect" audit against KPIs |
| Gauntlet curation misfire | A too-hard lineup breaks completion → missed stamp → streak spiral → the ritual dies | Daily Gauntlet completion <70%; streak-break rate spike | Curation weights (2 strong/2 weak/1 wild) + breather slot 3; Rain Check auto-cover; same-day hotfix via Marquee CMS |
| Leaderboard integrity | One visible cheater devalues every honest medal and crown | Top-percentile trace-validation failure rate; player reports | Server sanity bounds + sampled input-trace replay; shadow-flagging; crowns audited before award |
| Economy inflation | Doubler + festivals + 2× events stack; Tickets lose meaning, decorators finish and drift | Median wallet ÷ weekly earn >2.5×; decoration sell-through falling | Doubler bounded to round payouts; Prestige counts spent Tickets; sink ladder to 15,000+; remote-config multipliers ±15% |
| UA cost for a broad audience | "50 games" is hard to communicate in 3 seconds; CPI creep starves the flywheel | CPI >$0.90 sustained; creative CTR decay | Creative strategy = one cabinet per ad (each micro-game is a hypercasual-grade creative); postcard organic loop; spin-off cross-promo |
| Portfolio cannibalization | A spun-off cabinet drains its own park audience | Source-cabinet round share post-spin-off; cross-app churn | Spin-offs get *expanded* designs (not clones); park keeps an exclusive variant; cross-promo targets lapsed players first |
| App size & device reach | 50 cabinets bloat the download; min-spec players (large in 16–55 broad) bounce | Install-to-open rate on 2 GB devices; download abandon | Addressables streaming (≤75 MB initial); per-cabinet size budget 4–6 MB; vault rarely-played cabinets locally with re-download on tap |

## 20. Production Roadmap

| Phase | Duration | Team | Goals | Exit criteria |
| --- | --- | --- | --- | --- |
| Pre-production | 6 wks | 6 | CabKit spec, art bible (dusk park + cabinet frame), 10 paper prototypes, economy model v1 | 3 greybox games judged fun in 1 round by 8/12 testers; CabKit interface frozen |
| Prototype | 8 wks | 8 | CabKit v1, 12 playable cabinets, park stub, round→result→park loop | Voluntary replay ≥2.5 rounds/cabinet in hallway tests; loop demo hits 25-s time-to-play |
| Vertical Slice | 8 wks | 12 | 18 polished cabinets, park v1 with deliveries + arrival ceremony, Gauntlet v1, medals | Slice D1 proxy (playtest return next day) ≥55%; ceremony rated the session peak in interviews |
| Alpha | 10 wks | 16 | 30 cabinets, full economy, Tower, ads integration + pacing, cloud save, Wheel, missions | All systems on; internal 7-day play cohort shows Gauntlet participation ≥40% |
| Beta | 8 wks | 20 | 38 cabinets, Marquee CMS, Tournament + leagues, Season Ticket, 8 languages, perf pass to min-spec | Crash-free ≥99.5%; cold start ≤4 s; content pipeline proves 2 cabinets/month during beta itself |
| Soft Launch | 10–12 wks | 20 | 2 geos (PH, CA), then +3 (BR, TR, NL); 3 iteration cycles; pricing + pacing tests | KPI gates below |
| Global Launch | 2 wks | 22 | 44 cabinets, launch events calendar loaded, UA ramp with per-cabinet creatives | Store featuring package accepted; live-ops calendar loaded 12 weeks deep |
| Post-Launch LiveOps | Ongoing | 14 core + pods | 2 cabinets/month, biweekly Mystery, monthly Festival, quarterly seasons, Cabinet Lab reviews | Sustained KPI bands (Section 16); first spin-off candidate validated by month 6 |

### Soft-launch KPI gates (kill / iterate / scale)
**Kill** (after 3 full iteration cycles): D1 <42%, or D7 <11%, or CPI >$0.95 on broad creatives, or crash-free <98.5% unfixable, or Gauntlet participation <30% despite curation rework. **Iterate:** D1 42–47%, D7 11–14%, ads/DAU <7.5, ARPDAU <$0.08 — targeted fixes, re-measure in 2-week cycles. **Scale:** D1 ≥48%, D7 ≥15%, D30 ≥6%, ads/DAU ≥7.5, ARPDAU ≥$0.09, D7 ROAS ≥25% (projecting D90 ROAS ≥100%), Gauntlet participation ≥40% and trending toward 45% — open UA to $50k/week and schedule global.

### Totals
Concept to global launch: ~13 months. Peak team 22 (production) settling to ~14 core + 2 standing cabinet pods in live operations. The bet, stated plainly: CabKit makes variety cheap, the delivery schedule makes novelty renewable, and the park makes it all add up to a place worth returning to — if soft launch shows the Gauntlet habit forming (≥40% participation) on top of genre-typical D1, this becomes the portfolio's laboratory and its lobby at once.
