# Contraption Lab — Game Design Document

*Place parts, press PLAY, and watch your hypothesis come true — a hands-off physics contraption puzzle where failure is data, elegance is the high score, and every solution is signed by its inventor.*

| Field | Value |
| --- | --- |
| Working Title | Contraption Lab |
| Genre | Physics contraption puzzle (build-and-run) |
| Platform | iOS 15+ / Android 8.0+ |
| Orientation | Portrait-first; auto-landscape for oversized builds |
| Business Model | Premium-leaning hybrid: level-pack IAP + light, consent-first ads |
| Target Avg. Session | 12–16 minutes |
| Document Version | 1.0 |
| Date | August 2026 |

## 1. Game Overview

### Core Idea
Contraption Lab is the scientist fantasy in a pocket. Every level is a bench experiment: a goal pinned to the wall — "Get the Star Ball into the goal beaker," "Light the bulb," "Pop all balloons" — and a limited tray of physical parts: ramps, planks, springs, balloons, fans, dominoes, pulleys, magnets, seesaws, rubber bands, comedic TNT, water buckets, gears. The player arranges and rotates parts in the scene, presses PLAY, and then does the thing almost no mobile game allows: nothing. The simulation resolves hands-off. The real game happens between runs, in the player's head — hypothesize, test, observe, revise.

The design bet is that the most durable puzzle engagement comes from self-authored experiments, not authored difficulty. In a match-3, the game asks a question and grades your answer. In Contraption Lab, the player asks the question. That inversion powers everything downstream: failure becomes an instrument reading instead of a punishment, star ratings reward elegance (solve under the level's "Elegance Par" part count) instead of speed, and every level ships with multiple valid solutions by design — the machine you build is provably yours.

Why now: short-form "satisfying machine" video is a top share category across TikTok and Reels, deterministic 2D physics is cheap to run on five-year-old phones, and the 25–44 puzzle audience is loudly fatigued by energy gates and forced timers. A premium-leaning contraption game with a built-in replay-GIF pipeline arrives with its own distribution engine: the wins are inherently watchable.

### Target Audience
- **Demographics:** 20–45, gender-balanced (target 48–52% either way), global English-first with EU/JP/KR localization at launch. Above-median disposable income; premium-tolerant (has paid $3–15 for an app before).
- **Motivation profile:** the tinkerer/engineer brain — hypothesize → test → revise is the fantasy itself. Tolerant of thinking time (minutes staring at a tray is play, not friction); intolerant of forced timers, lives, and interruptions mid-thought.
- **Player archetypes:** *The Engineer* (wants the clean, minimal machine), *The Optimizer* (replays for Elegance Par and leaderboard rank), *The Comedian* (wants the TNT-and-rubber-duck absurd solution and the share button), *The Curator* (fills the Invention Lab gallery and completes Rube's Classics sets).
- **Comparable audiences** (audiences, not designs to copy): buyers of premium logic-puzzle apps, sandbox/builder players who watch engineering YouTube, brain-training subscribers who want play rather than homework, and lapsed console players who keep one "thinking game" on their phone.

### Why People Will Love It
1. **Failure never punishes.** A failed run ends with instrument readings ("Ball reached 61% of the way to the beaker"), an instant reset, and every part exactly where you left it. Pressing PLAY is always safe, so curiosity never has a tax.
2. **The solution is theirs.** Every level clears validation only if our solver bots find 3+ distinct solution families. Two friends compare screenshots and see different machines — autonomy that single-solution puzzles cannot offer.
3. **Elegance Par turns "done" into "beautiful."** One star to solve, two at par, three under par. The Optimizer gets an intrinsic, replayable challenge with zero new content cost.
4. **Every new part is a toy first.** The fan, the magnet, the TNT — each arrives in a sandbox-flavored showcase level that begs "what happens if...?" before any test of skill.
5. **The slow-mo payoff.** When the win becomes physically inevitable, the game auto-drops into slow motion for the final three interactions, confetti physics bursts, and the run loops as a shareable GIF. The peak is engineered, every time.
6. **No timers, no energy, no move limits.** Thinker sessions are sacred; the business model sells more game, never relief from artificial pain.
7. **Cleverness becomes permanent.** Winning solutions auto-save as blueprint cards in a personal Invention Lab gallery with stats — parts used, chain length, air-time records. The player's history is a museum of their own ideas.
8. **Physics comedy is a feature.** The unintended solution — balloon-lifted TNT nudging a seesaw at the last frame — is celebrated with its own "Absurd" ghost reel, not patched out.

### Core Gameplay Loop (30–90 seconds per iteration)

```
[ READ GOAL ]        [ STUDY TRAY ]        [ HYPOTHESIZE ]
"Ball into beaker" -> ramps? spring? -----> "spring launches it
                                             over the gap..."
                                                   |
                                                   v
[ NEXT LEVEL or ]                          [ PLACE and ROTATE ]
[ SAVE and SHARE ]                          drag, snap, nudge, dial
        ^                                          |
        |                                          v
[ SLOW-MO REPLAY ] <---- WIN ---- [ PRESS PLAY: hands-off sim runs ]
  confetti, stars,                                 |
  blueprint card                              NOT YET
                                                   |
                                                   v
                       [ OBSERVE THE DATA: where did energy die? ]
                                                   |
                                                   v
                       [ TWEAK ONE VARIABLE ] --(instant reset,
                                                 parts persist)--> PLAY
```

**Beat-by-beat:** (1) Read the goal — 3 seconds, always one sentence. (2) Scan the tray — the part list *is* the riddle. (3) Form a hypothesis — the private moment the whole game protects. (4) Place and rotate — snap grid plus fine-nudge arrows and a rotation dial; median placement action under 2 seconds. (5) Press PLAY — simulation starts within 0.5 s; the player's hands leave the screen. (6) Watch — 5–20 s of consequence. (7a) Win: auto slow-mo on the final three interactions, star ceremony, blueprint card saved. (7b) Not yet: run ends with observed facts, reset is instant (0.2 s), parts stay placed, and the loop re-enters at step 3. Total loop overhead (everything that is not watching physics) stays under 5 seconds — this is the Flow contract in Section 2.

**Orientation rationale:** portrait-first because gravity is vertical — machines are tall, drop-fed, and one-thumb buildable, and portrait is where casual-puzzle sessions actually happen (couch, commute, queue). Landscape auto-rotates for wide sandbox canvases and Rube's Challenge chain builds, where horizontal real estate earns its cost. Both orientations share one layout system (Section 14).

## 2. Psychology Analysis

The intellectual heart of Contraption Lab is a single reframe: **every press of PLAY is a self-made experiment, so every outcome — win or fail — is information the player wanted.** Each principle below is expressed through parts, runs, stars, blueprints, and the Lab. Nothing here is generic; if a mechanic ever stops serving the principle, the mechanic changes.

### Competence — the Hypothesis → Test → Revise Loop (deepest system)
Self-Determination Theory's competence need is usually served by difficulty curves; here it is served by *epistemics*. The player forms a theory ("the fan will push the balloon into the dominoes"), runs the experiment, and reads the result. Design commitments that keep failure feeling like data, not judgment: the fail state has **no fail banner, no red X, no sad sound** — the run simply ends and a readout appears ("Chain reached 4 of 6 interactions · Ball peaked 0.8 m short"); reset is instant and parts persist, so the cost of a wrong theory is zero; the scrubber lets players replay their own failure in slow motion to diagnose it, turning even losses into watchable evidence. Player benefit: the scientist fantasy is real — they are visibly getting smarter. Business benefit: fail-heavy levels stop being churn points; our target is that levels with 8+ median runs show *no worse* next-day return than 3-run levels, because runs are the content (early-warning metric in Section 16).

### Autonomy — Multiple Valid Solutions (the anti-frustration core)
Single-solution puzzles generate a specific fatigue: "guess the designer's answer." Contraption Lab's level pipeline enforces **solution plurality** — every level must yield ≥3 distinct solution families under bot search (Section 6), the tray always carries at least 2 more parts than any known solution needs, and goals are regions, not pixel targets. The player's felt experience: "my weird idea worked." Post-completion ghost reels (most elegant / most absurd / most popular) prove plurality socially — never shown beforehand, so they celebrate diversity without spoiling. Player benefit: no dead-end resentment. Business benefit: plurality is the D7 engine — players return to a game that respects their ideas, and it is the precondition for every social feature in Section 11.

### Mastery & Elegance Optimization
Beating Elegance Par (3 stars = fewer parts than par) is the intrinsic endgame. It converts finished levels into open problems — "I solved it with 7; par is 6; can I do 4?" — with no content cost. The Invention Lab tracks personal records (fewest parts, longest chain, longest air-time) so mastery is *visible and owned*. The Weekly Blueprint leaderboard (Section 7) scales this to the world: same puzzle, thousand solutions, ranked purely by part count. Player benefit: a self-chosen ladder that never demands payment. Business benefit: 3-star chasing is our replay engine — target 30–40% of D30-retained players re-enter previously solved levels weekly.

### Curiosity Gap — "What Happens If...?"
Each of the 13 launch parts is a curiosity engine with unknown behavior on arrival: does the magnet attract the Star Ball or the gears? Does TNT pop balloons or launch them? New parts debut in **showcase levels** — half-built machines with the new part pre-placed and one obvious PLAY button — so the first encounter is observation, not test. The tray itself is a standing curiosity gap: showing players a rubber band and a bucket of water implies a question the brain must answer. Player benefit: the itch of a good experiment. Business benefit: part unlocks are our content cadence (one new part every 3–5 levels through level 45) and the single strongest session-return trigger in early game — the notification "New in the tray: the Magnet" is written for exactly this itch.

### Insight — Seeded "Aha" Spikes
Roughly every 7th level hides a non-obvious trick shot: a balloon that can lift a plank *into becoming* a ramp mid-run, a water bucket that doubles as a counterweight, dominoes that can fall backward if struck from above. Insight (the restructuring "aha") produces the strongest single-event positive affect in puzzle play, and it is only possible when the game allows unusual part uses — another reason plurality is sacred. We instrument for it: an "aha signature" is a solve within 3 runs *after* 6+ prior runs, and levels are tuned so 15–25% of solvers hit that signature. Player benefit: the story they tell a friend. Business benefit: aha moments are the top predictor of organic sharing in playtests — the share prompt appears strongest (subtly larger card) on aha-signature wins.

### Flow State
Flow needs clear goals, immediate feedback, and challenge-skill balance. Contraption Lab's flow is the **iterate loop under 5 seconds of overhead**: reset 0.2 s, median tweak 1–2 s, PLAY-to-first-contact under 1.5 s. Nothing interrupts iteration — no ads between runs ever, no popups mid-level, autosave is silent. Difficulty bands (Section 6) hold solve pressure inside the flow channel: early levels 1–3 runs, late free-arc levels 5–10 runs with visible partial progress each run. Player benefit: the 20-minute session that feels like 5. Business benefit: session length 12–16 min at 2–3 sessions/day is the KPI spine, and it is bought entirely with uninterrupted iteration.

### Reward Prediction — the Split-Second Before the Chain Completes
Dopamine peaks at *anticipation*, not delivery. The engineered moment: when the simulation's forward-solver determines the win has become ballistically inevitable (ball in terminal arc toward the beaker), the game stretches that anticipation — auto slow-mo engages on the final three interactions, widening the 0.8-second pre-win window to ~2.5 seconds, with a warm tape-slowdown audio effect. The player's prediction ("it's going in... it's going in...") gets room to breathe before confirmation. Player benefit: the best moment in the game, every time it is earned. Business benefit: this window is the share moment — the GIF exporter records exactly this segment, which is why our share target (≥2% of wins) is credible.

### Peak-End Rule
Sessions are remembered by their peak and their end, so both are manufactured: the **peak** is the slow-mo chain completion above; the **end** is the blueprint card ceremony — the winning run loops as a GIF while the card stamps into the Invention Lab with its stats (parts used vs. par, chain length, air-time). Because players naturally stop after a win, the last memory of nearly every session is "my machine, working, saved." Exit surveys in prototype testing target ≥70% of players describing their last session with the word "satisfying" or a synonym. Business benefit: Peak-End quality is the D1 driver — first-session end is always a win (Section 3 guarantees it by level design).

### Variable Rewards — Honest Variance
The simulation is deterministic; the *variance is in the player's imperfect model of it*. That is the honest form of a variable reward: outcomes surprise because physics is richer than prediction, not because the game rolled dice against you. Layered on top: which 3 community ghosts you receive after a win (elegant/absurd/popular — the absurd reel is a genuine slot-machine of comedy), daily chest cogs (30–60 range), and the aha spikes above. We deliberately refuse randomized *power* (no random boosters, no gacha) — variance lives in observation and cosmetic delight only. Business benefit: surprise without distrust; the absurd ghost reel alone drives measurable next-level starts (target: 55% of ghost viewers start another level within 60 s).

### Zeigarnik Effect
Unfinished machines occupy the mind. The game preserves interrupted work perfectly: leave mid-build and the level resumes with every part placed, the tray badge shows an untested new part, and the level map marks "in progress" benches with a faint, animated pendulum. The comeback notification leans on this directly: "Level 41: the beaker is still empty. Your parts are exactly where you left them." Player benefit: returning feels like walking back into your workshop, not starting over. Business benefit: open loops are the same-day second-session driver — target 45% of D1 players returning same day, most to an in-progress bench.

### Goal Gradient Effect
Effort accelerates near the goal. Micro: the run readout shows goal progress ("87% of the way — the closest yet"), so each iteration feels like closing distance, and near-miss runs (goal progress ≥90%) trigger a subtle heartbeat audio cue that reliably produces "one more tweak." Macro: chapter crests fill 10 levels at a time with the final two levels' map nodes visually larger; Rube's Classics sets show "4 of 5 complete." Player benefit: momentum they can feel. Business benefit: near-miss runs are our best predictor of session extension; we tune hard levels to produce a ≥90% partial-progress run within the first 4 attempts.

### Endowed Progress
Showcase levels hand the player a half-built machine — 60% of the contraption pre-placed, visibly working, waiting for their 40%. New chapters open with the first level's star already staged ("Chapter crest: 1/30 stars banked" from the intro level). The Inventor Pass begins at tier 1 of 30 pre-cleared with a welcome cosmetic. Player benefit: every new context begins with evidence of momentum. Business benefit: endowed starts raise chapter-entry completion — target 92% completion of each chapter's first level within one session of unlocking it.

### Completion Bias
Small closable loops everywhere: 3 daily missions with a chest, the 7-box weekly Lab Notebook, per-chapter 30-star crests, Rube's Classics sets with visible checkboxes, per-part mastery badges (use the seesaw in 15 wins). One rule keeps it healthy: **nothing punishes an unclosed loop** — missions expire without shame, crests wait forever. Player benefit: tidy satisfaction on top of open-ended play. Business benefit: completion scaffolding converts "I'll play one level" into 12–16 minute sessions without a single timer.

### Collection Psychology
The collection is the player's own output: blueprint cards in the Invention Lab (Section 10), each a replayable machine with stats — plus part skins, gallery frames, and Rube's Classics set plaques. Curated collections beat granted ones: players arrange their gallery shelves, pin a "masterpiece" card, and the collection literally cannot contain duplicates because no two machines are identical. Player benefit: a museum of their own cleverness — deeply identity-expressive for the engineer archetype. Business benefit: gallery depth correlates with pack purchase (more benches, more cards); collection visibility is why cosmetic monetization works without power.

### Loss Aversion — Deliberately Defused, Carefully Aimed
This game *removes* most loss: no lives, no streak-breaking level failure, no part consumption, resets are free. What remains is aimed at gentle stakes only: the Lab Streak (daily play) carries automatic forgiveness — one missed day per week is auto-bridged ("Weekend Off" rule) — and personal records ("longest chain: 14") can be beaten but never lost. We never threaten the player's creations: blueprints are permanent, even for uninstalled packs. Player benefit: safety is the foundation of experimentation. Business benefit: trust converts — premium-tolerant players buy from games that never held their progress hostage; this is a stated pillar of the store listing.

### FOMO — Capped and Honest
Weekly events create real timeliness (Weekly Blueprint leaderboards close Sunday 23:59 UTC), but nothing is forever-gone: closed Blueprints move to the **Archive Shelf** two weeks later (playable, ghosts intact, no leaderboard), and Inventor Pass cosmetics return to the vault shop two seasons later at the same price. No countdown timers on any purchase, ever. Player benefit: events feel alive without dread. Business benefit: honest scarcity sustains event participation (target 35% of WAU entering Weekly Blueprint) without the churn spike that hard-FOMO games show at streak loss.

### Habit Formation (cue → routine → reward)
**Cue:** the Daily Tinker — one fresh remix level each day — surfaces via a morning push (respecting quiet hours) and a home-screen widget showing today's goal beaker, empty. **Routine:** solve the Daily Tinker (2–4 min), then 1–3 campaign levels while the mind is warm. **Reward:** daily chest (30–60 cogs, doubler-eligible), a new blueprint card, and the streak flame ticking up. The routine is engineered to fit coffee-length windows — a complete satisfying unit in under 3 minutes exists every day. Business benefit: this is the D7→D30 bridge; Daily Tinker participation is the single KPI we most expect to predict D30 (hypothesis tracked from soft launch).

### Intrinsic vs. Extrinsic Motivation — Crowding-Out Protection
The core motivations (competence, autonomy, curiosity, elegance) are intrinsic, and the design explicitly protects them: stars and cogs never gate progress; cogs buy only cosmetics and never solutions; the leaderboard rewards recognition (Gold Frame cosmetic) rather than cash-equivalent prizes; hints reveal one ghost part placement — help, never the whole answer — so the finish still belongs to the player. We never pay players to do what they already love (no "reward" for pressing PLAY), because overjustification would corrode the engine. Business benefit: intrinsically motivated players are the long-tail — our LTV concentrates in months 2–6 pack buyers who are still playing for the puzzle, not the pellet.

### The Ethical Line
Contraption Lab builds engagement on satisfaction, not compulsion, and commits to specific guardrails: no energy, lives, or move limits; no fail punishment; no countdown pressure on real-money purchases; no fake discounts or fake scarcity (vault returns are scheduled and stated); streak forgiveness is automatic; notifications are capped (max 1/day, 4/week) with quiet hours and per-category opt-outs; interstitials never interrupt thought (post-chapter only, 3-minute cooldown, none in the first session, permanently removed by any purchase); spend-pacing awareness flags unusually rapid repeat purchases for a cool-down confirmation; and the hint system is designed so the player always completes the machine themselves. If a metric can only be moved by violating one of these, the metric target changes, not the guardrail.

## 3. Complete Gameplay Loop

### Stage 1 — Install (store page → first open) · Retention job: prove the fantasy in under a minute
Store page leads with a 15-second slow-mo chain video ending in the confetti burst and the line "Your machine. Your solution." First open: no login wall, no age-gate friction beyond legal minimum, no permission dialogs. Cold start under 8 s to the workbench. **Time-to-fun target: the first PLAY press within 40 seconds of first open** — achieved because Level 0 is a showcase: a complete machine already built, one glowing PLAY button. The player's first act is watching physics succeed. Emotional beat: "oh, this is going to be satisfying."

### Stage 2 — Tutorial (Levels 0–3, minutes 1–6) · Retention job: transfer authorship fast
Level 0: press PLAY, watch a finished machine work (15 s). Level 1: the same machine minus one ramp — the player places one part, one rotation, PLAY (60–90 s). Level 2: two parts, first "wrong" hypothesis is *expected and designed for* — the readout appears, teaching failure-as-data before pride is involved. Level 3: three parts, first free choice between two workable approaches, planting the plurality flag early. No text walls; every instruction is a ghost-hand demonstration. Skippable for veterans after Level 1 ("I'll figure it out" button). Tutorial completion target: ≥88%.

### Stage 3 — First Win Ritual (Level 1, ~minute 2) · Retention job: imprint the Peak-End loop
First unaided solve triggers the full ceremony at miniature scale: slow-mo on the final interaction, confetti, star stamp, and the game's most important sentence: "Invention saved to your Lab." The gallery is seeded with entry #001. Emotional beat: ownership. From here every win grows the museum.

### Stage 4 — Second Session (same day, hours later) · Retention job: 45% same-day return
Pulls that operate without pressure: the in-progress bench (Zeigarnik — parts still placed on the level they left), the untested new part badge (dominoes unlock at Level 4, seesaw at 7), and one respectful push only if a level was left mid-build (never on day 0 before 4 hours of quiet). The Daily Tinker unlocks at Level 5, giving tomorrow's cue today. Emotional beat: "I know exactly what I want to try."

### Stage 5 — Daily Habit (days 3–14, stabilized) · Retention job: the D7 bridge
The stabilized 13-minute session, minute-by-minute: **0:00–0:30** open to the Lab, streak tick, chest glance. **0:30–3:30** Daily Tinker (one remix level, always solvable in ≤6 runs). **3:30–10:30** campaign: 2–3 levels or one hard bench, iterating freely. **10:30–12:30** one meta beat — claim missions, view ghosts on yesterday's solve, arrange a gallery shelf, check Weekly Blueprint rank. **12:30–13:00** exit on a win (levels are paced so a win lands in the final third; if the player is mid-struggle, the Daily Tinker or a breather level is one tap away). 2–3 such sessions/day is the KPI band; nothing in the design demands more than one.

### Stage 6 — Long-Term Progression (weeks 2–8) · Retention job: D30 at 7–10%
The free arc (The Garage, Levels 1–60) completes around week 3–5 for engaged players. Week 2 opens Weekly Blueprint (Level 20 gate) — the global elegance ladder becomes the Optimizer's main dish. Sandbox (starter canvas, Level 30) and Community Lab browsing (Level 35) open lateral play. Themed pack purchase decisions land here (Physics Carnival first, $2.99) — by design *after* the player has felt 40+ levels of respect. Rube's Classics sets give the Curator 4–6 week arcs. Emotional beat: "this is my thinking game now."

### Stage 7 — Late Game (months 2+) · Retention job: convert retention into identity
Packs (Clocktower, Space Lab) each add 40 levels plus a new gadget behavior (timed switches in Clocktower; low gravity in Space Lab). Full sandbox and Community Lab publishing (Level 50) turn consumers into creators — target 4% of M2 players publishing at least one level. The Invention Lab crosses 100 cards; elegance re-runs of old chapters (3-starring the Garage) become a self-directed project. Inventor Pass seasons (8 weeks) provide cosmetic arcs and weekly bonus levels.

### Stage 8 — Endless Play (the systems that never exhaust)
Four renewables: (1) Weekly Blueprint — one level, thousand solutions, every week forever; (2) Community Lab — player-built levels, curated weekly, effectively infinite; (3) Rube's Challenge monthly — open-canvas longest-chain building with community voting; (4) elegance optimization — par-chasing across every level ever shipped. None consume authored content faster than a 2-designer pipeline produces it (Section 9).

## 4. Progression System

### Phase Definitions
- **Beginner (Levels 1–15, days 1–3):** 6 parts available (ramp, plank, dominoes, seesaw, spring, balloon). Player state: learning that failure is free; solving in 1–4 runs. Unlocks: Invention Lab (L5), Daily Tinker (L5), Elegance Par display (L6), ghost reels (L8).
- **Intermediate (Levels 16–35, days 3–14):** parts through fan, rubber band, pulley, water bucket. Player state: forming multi-part hypotheses, first par-chasing replays. Unlocks: Weekly Blueprint (L20), starter sandbox (L30), Community Lab browse (L35), Inventor Pass offer (day 3+ and L15+, whichever is later).
- **Advanced (Levels 36–60, weeks 2–5):** magnet, gears, TNT arrive — continuous forces and timing. Player state: reading energy flow at a glance; 3-starring old chapters; first pack decision. Unlocks: full sandbox + Community Lab publishing (L50), Rube's Challenge entry (L40).
- **Expert (packs + live content, months 2+):** two-stage goals, gadget switches/timers (Clocktower), modified gravity (Space Lab). Player state: creator, competitor, curator; plays Weekly Blueprint at top-percentile part counts.

### Unlock Schedule
| Unlock | Gate | Why gated there |
| --- | --- | --- |
| Ramp, plank | L1 | Pure gravity routing — the readable foundation |
| Dominoes | L4 | First chain-timing toy; makes runs longer and more watchable |
| Invention Lab + Daily Tinker | L5 | Gallery starts once there are 5 cards to admire; habit cue after commitment |
| Elegance Par display | L6 | First 5 levels stay judgment-free — competence before evaluation |
| Seesaw | L7 | First energy-transfer mechanism; pairs with dominoes |
| Ghost solution reels | L8 | Plurality is provable only once players have solutions to compare |
| Spring | L10 | First stored energy; doubles hypothesis space |
| Slow-mo scrubber (manual) | L12 | Diagnosis tool arrives when failures get interesting |
| Balloon | L13 | First anti-gravity; comedy begins |
| Inventor Pass offer | Day 3 + L15 | Never sell identity before the player has one |
| Fan | L17 | First continuous force field |
| Weekly Blueprint | L20 | Competition only after ~40 solves of confidence |
| Rubber band | L21 | Tension and slingshots; precision era |
| Pulley | L25 | Two-body thinking |
| Water bucket | L29 | Mass + fluid comedy; counterweight trick space |
| Starter sandbox | L30 | Reward for finishing half the Garage; creativity outlet |
| Magnet | L34 | Action at a distance — biggest "what if" of the arc |
| Community Lab (browse) | L35 | UGC lands once taste is formed |
| Gears | L39 | Transmission puzzles; mechanical literacy check |
| Rube's Challenge | L40 | Open-canvas building for proven tinkerers |
| TNT | L45 | The comedy capstone; demolition logic |
| Full sandbox + UGC publishing | L50 | Creators graduate near arc completion |

### Difficulty Scaling Rules
Difficulty rises through *hypothesis depth*, never through precision demands or part starvation: (1) more interacting parts per solution (2 → 5 across the Garage); (2) longer causal chains (median winning chain 3 interactions at L10, 7 at L50); (3) energy budgets that require one clever reuse (the aha seed); (4) tolerance floors — goal regions never shrink below 1.5 ball-widths, and any solution failing only by <5% tolerance is flagged in validation and the level is retuned. The tray always carries ≥2 surplus parts so pruning is part of the puzzle but scarcity never is.

### Reward Pacing (cadence of big moments)
Every level: slow-mo + card. Every 5th level: breather with a spectacle machine (pure watching joy). Every 10th: chapter crest ceremony + interstitial-eligible pause + a "Lab upgrade" cosmetic (new bench backdrop element). Every new part (3–5 levels): showcase level + tray fanfare. Weekly: Blueprint rank reveal Sunday. Seasonal: pass finale cosmetic set. Big-moment rule: no more than 9 levels may pass without a novel *system* moment (part, mode, or event unlock) through L60.

### Player Skill Curve — What Is Actually Trained
The trained skill is **causal reading**: predicting energy flow through a machine before running it. Visible mastery metrics: median runs-to-solve (falls from 3.5 at L1–10 to a *designed* 6–9 at L45+ even as complexity triples — players are solving far harder problems at similar iteration counts), first-run goal progress (rises from ~40% to ~70% by L60), and the Lab's personal records. Mastery is made visible in the gallery: card stats let a player compare their L12 self (9 parts, 4 interactions) to their L55 self (5 parts, 11 interactions).

## 5. Economy Design

### Design Stance
One spendable soft currency, one season currency, one help token — and deliberate absences. Payers get **more game, never faster game**: level packs are content, cosmetics are identity, and nothing purchasable touches simulation outcomes. All real-money prices are stated in USD directly.

### Currency-by-Currency
**Cogs (soft currency).** Earn sources: level first-clears (20 + 10/star; a 3-star first clear pays 50), star-improvement replays (pay the star delta only), Daily Tinker (30 + stars), daily missions (3 × 20), daily chest (30–60, RV-doublable), streak day-7 bonus (50/week), Weekly Blueprint participation (100) + rank bonuses (top 1% 500 / top 10% 250 / top 50% 100), Lab Notebook weekly completion (150), Community Lab voting (3 × 10/day cap). Sinks: part skins 400–1,200 (animated 2,000–2,500), gallery frames 300–800, nameplates 250, bench backdrops 1,500, sandbox decor sets 500–2,500, Blueprint ink colors 200. **Cogs are never sold for money and never buy progress or hints.**

**Hard currency: none — deliberately.** A gem layer exists to obfuscate prices and enable impulse laddering; our premium-tolerant 25–44 audience punishes exactly that with churn and 1-star reviews. Direct USD SKUs keep every purchase legible ("$2.99 = 40 levels"), which is the trust that makes a $14.99 bundle conceivable at all.

**Energy: none — deliberately, with the math.** Energy converts engagement into appointment anxiety; our sessions are 12–16 min of *thinking*, and interrupting thought is the one unforgivable act in this genre. LTV case: energy IAP contributes <3% of revenue in comparable thinky-hybrid titles, while unforced sessions raise D30 by an estimated +1.5–2.5 pts and feed the share pipeline (each 1,000 DAU at a 2% share rate and 3.5% install-per-share yields ~25–35 organic installs/day at $0 CPI — worth more than energy revenue by week 6, and it compounds through store-review velocity).

**Ghost Hint tokens (the booster analog).** Grant one ghost part placement — a silhouette of where the "most popular" solution family puts a single part — help without solving. Earn: 1 per rewarded video (cap 2 per level, 5/day), 3 bundled with each level-pack purchase, 1 in the day-7 login slot, comeback gifts. Sink: consumed on use. Hoard cap: 5 held. Free-user daily earn ceiling exists so hint dependence stays a choice, not an economy: target ≤18% of completions hint-assisted (alert at 25%).

**Volts (season currency, Inventor Pass).** Earn (all players, free or paid): daily missions (10/day), Daily Tinker (5), weekly bonus levels (40 each, 2/week, pass-exclusive play but Volt value mirrored into a free weekly mission), Lab Notebook (50/week), event participation (25–75). Season: 8 weeks, 30 tiers × 50 Volts = 1,500; an engaged 5-day/week player finishes in week 7. Sink: tier claims only. Volts zero out at season end (stated in-UI from day 1 — no surprise expiry).

**Tickets, keys, chest-gacha: none — deliberately.** No random-reward containers of any kind; Section 2's variable-reward stance is honest variance only. Event entry is always free (Weekly Blueprint, Rube's Challenge, Community Lab all open-entry) because gated competition would tax the autonomy the game sells.

### Daily Reward Table (engaged free player, day ~14)
| Source | Cogs | Volts | Notes |
| --- | --- | --- | --- |
| Login stipend | 20 | — | Scales 10→30 across week arc |
| Daily Tinker | 30–60 | 5 | Always ≤6-run solvable |
| Daily missions (3) | 60 | 10 | E.g., "beat par once," "use a pulley in a win" |
| Daily chest | 30–60 | — | RV doubler eligible (one ad, opt-in) |
| Campaign first-clears (~2) | 60–100 | — | Falls off post-L60; replaced by packs/events |
| **Typical daily total** | **200–300** | **15** | Casual day: ~90 cogs |

### Weekly Reward Table
| Source | Cogs | Volts |
| --- | --- | --- |
| Weekly Blueprint (participate + median rank) | 200 | 50 |
| Lab Notebook (7 boxes) | 150 | 50 |
| Streak day-7 bonus | 50 | — |
| Bonus levels (pass holders) | 80 | 80 |
| **Engaged weekly total (incl. dailies)** | **~1,700–2,300** | **~230** |

### Balancing Rules
- **Payer vs. non-payer progression ratio: 1.0 by definition** on the free arc — packs add breadth, not speed. The only payer conveniences are +3 hint tokens per pack and pass cosmetics.
- **Sink pressure:** first positive pinch lands day 4–6 (wallet ~1,000 cogs, first coveted skin 400–700) — early enough to make cogs meaningful, late enough to never feel like a wall. Mid-term pressure from the weekly rotating cosmetic shelf (6 items, 2 rotate daily) and seasonal vault returns.
- **Earn/sink target:** engaged players afford 2–3 mid-tier cosmetics/week if they spend nothing else; wallet median at D30 target 1,500–3,000 cogs (alert if p50 exceeds 5,000 — inflation — or falls under 400 — starvation).

### Anti-Inflation and Anti-Hoarding Levers
(1) Cog faucets are fixed-rate (no stacking multipliers beyond the single chest doubler); (2) price bands are remote-config tunable (launch values above) with new sink tiers (animated skins, decor sets) shipped each season ahead of earned-balance growth; (3) hint tokens hard-cap at 5; (4) daily chest does not bank — unopened chests convert to 10 cogs, removing stockpile anxiety while capping hoards; (5) star-delta payment on replays prevents replay farming; (6) Community Lab voting cog cap (30/day) prevents UGC farm loops. Pinch points are monitored via wallet-percentile dashboards (Section 16) and adjusted by adding *sinks players want*, never by cutting earned faucets after the fact — a stated player-facing promise.

### Pinch Points at a Glance
| Phase | Currency | Designed pinch | Designed response |
| --- | --- | --- | --- |
| Day 4–6 | Cogs | Wallet ~1,000 vs. first coveted 400–700 skin | First meaningful spend decision; teaches cogs matter |
| Week 2–3 | Ghost Hints | Hard levels L31+ meet the 5-token cap | RV placement earns its keep; pack tokens gain visible value |
| Week 3–5 | Content | Garage arc nears completion | The pack decision lands on a bed of demonstrated respect (demo bench live) |
| Week 6–7 | Volts | Pass tier 26–30 requires consistent (not heroic) play | Completable at 5 days/week — pressure without a second job |
| Month 2+ | Cogs | Animated skins (2,000–2,500) + decor sets outprice weekly earn | Long-horizon saving goals for the Curator; inflation valve |

Every pinch resolves through play or a transparent purchase of *more game* — never through waiting, and never through a purchase that touches simulation outcomes.

## 6. Level Design Philosophy

### First Principles
1. **Protect solution plurality.** A level ships only if the automated solver finds ≥3 distinct solution families (clustered by part-set and energy path). If bots converge on one family, the level is redesigned, not shipped.
2. **Goals are regions, never points.** Beaker mouths, bulb switches, and balloon clusters are ≥1.5 ball-widths of tolerance. We test hypotheses, not thumb precision.
3. **The tray is generous.** Always ≥2 parts beyond any known solution's need. Choosing what *not* to use is the puzzle; scarcity never is.
4. **Par rewards elegance, not clairvoyance.** Elegance Par = the median bot family's part count minus one — reliably beatable by insight, not by finding the designer's secret answer.
5. **Comedy is load-bearing.** Every band includes levels where the *funny* solution is fully viable. The Absurd ghost reel needs a supply chain.

### Difficulty Curve Shape
Waves, not a ramp. Each 10-level chapter runs: 2 warm levels using known parts → 1 showcase (new part, half-built) → 2 mastery levels isolating the new part → 3 mixing levels (new part × old parts, tension rises) → 1 breather spectacle → 1 chapter skill-check (the wave crest). Tension is measured in *median sim runs to solve*; between chapters the crest resets ~30% lower so relief is felt.

### Banding and Target Solve Pressure
| Band | Levels | Median runs to solve | Players needing a hint | First-run goal progress |
| --- | --- | --- | --- | --- |
| Easy | 1–10 | 1–3 | <4% | ~40% |
| Medium | 11–30 | 3–6 | 6–10% | ~55% |
| Hard | 31–60 | 5–10 | 10–16% | ~65% |
| Expert (packs) | 40/pack | 8–15 | 12–18% | ~70% |

"Fail rate" per run is meaningless here (failing runs are the game); the churn-guard metric is **abandon-without-solve**: alert if >3.5% of players who start a level neither solve it nor return within 48 h.

### Pattern Introduction → Mastery → Mixing (the named patterns)
- **Feed the Fall** (gravity routing; L1–6): ramps and planks steer a drop. Mixed forever after.
- **Delay Line** (dominoes as timing; introduced L4, mastered L5–6, mixed from L8).
- **Counterweight** (seesaw L7, pulley L25): mass trades. Signature mix: seesaw-launched water bucket, L31.
- **Stored Energy** (spring L10, rubber band L21): loading and releasing. Mix: spring-fed Delay Line, L14.
- **Fluid & Float** (balloon L13, water bucket L29): buoyancy and pour physics. Mix: balloon-lifted plank-becomes-ramp, L23 (a seeded aha).
- **Field Play** (fan L17, magnet L34): continuous forces, mid-air redirects. Mix: fan-suspended ball dropped by cutting power via domino on the switch, L41.
- **Transmission** (gears L39): rotation chains driving lifts. Mix: gear-wound rubber band, L48.
- **Demolition Comedy** (TNT L45): clearing, launching, popping. Mix: TNT-as-propulsion, L52; the Garage finale L60 is a 9-interaction machine using any 5 of the 13 parts — by validation, at least 6 families solve it.

### Special Level Types
- **Breather levels** (every ~5th: L5, 9, 15, 19...): near-guaranteed 1–2 run solves with maximal spectacle — long chains, big confetti. They reset tension and feed the gallery with flashy cards.
- **Showcase levels** (each new part): 60% pre-built machine; the new part's behavior is observed before it is tested. Endowed progress + curiosity in one shape.
- **Skill-check levels** (chapter ends: L10, 20...): combine the chapter's patterns; gate nothing (next chapter opens regardless after 3 attempts — pressure without walls), award the chapter crest.
- **Aha levels** (~every 7th): seeded non-obvious trick (double-use parts, backward dominoes). Validated so the straightforward family also exists — the trick is a reward, not a toll.

### Production Pipeline at Scale
Levels are authored in the same in-engine editor that ships as sandbox/Community Lab (one toolchain, three users: designers, players, LiveOps). Cadence: 2 level designers produce 10–14 validated levels/week at steady state (a 40-level pack ≈ 4 weeks authoring + 2 weeks polish). Validation stack: (1) Monte-Carlo solver bots (placement search over tray space, ~50k sims/level, cloud-parallel, <20 min) verify solvability, count solution families, and set par; (2) tolerance-fragility sweep (±2% position jitter must not break any family); (3) 8-player human playtest for fun and aha confirmation; (4) soft-launch telemetry re-tunes par and tray via remote config without client updates. Community Lab levels pass the same bot validation before featuring — UGC inherits the quality bar for free.

## 7. Retention System

### Daily Login — the Lab Stipend
No login-for-loot theater; a quiet stipend on first open (cogs scaling 10→30 across the week arc) plus the real daily draw: the **Daily Tinker**, one hand-tuned remix level per day (≤6-run solvable, always one comedy-viable family). Day-7 slot adds 50 cogs + 1 Ghost Hint token. The login screen is the Lab itself — walking in *is* the reward cue.

### Weekly Arc — the Lab Notebook
Seven stamp boxes, one per themed daily task (Monday "use a seesaw in a win," Thursday "beat par anywhere," Saturday "watch one Absurd ghost"...). Completing all 7 pays 150 cogs + 50 Volts. Boxes fill retroactively from natural play where possible — the Notebook records a week well spent rather than assigning homework.

### Streaks — the Lab Streak (with forgiveness)
Counts days with ≥1 sim run. Rewards at 3/7/14/30/60/100 days (cosmetic-tier: ink colors, a brass streak gauge for the gallery at 30, the "Perpetual Motion" animated frame at 100). Forgiveness is automatic and layered: one missed day per calendar week auto-bridges ("Weekend Off" rule, stated in UI); a second miss offers a free repair if the player returns within 72 h (one tap, no ad, no fee — the repair itself is the comeback hook). Streak loss can never remove earned rewards. Guardrail: streaks gate zero progression content.

### Missions
- **Daily (3):** always completable inside 15 minutes; at least one is a "creative constraint" ("win using ≤4 parts," "win with a balloon involved") because constraints spark hypotheses — dailies are level-replay fuel, not chores. 20 cogs + Volts each; chest on 3/3.
- **Weekly:** the Lab Notebook above, plus one **Elegance Contract**: "take any 3 old levels to 3 stars" (100 cogs + 25 Volts) — the pointed nudge back into par-chasing.

### Achievements — "Firsts and Records"
~90 at launch, all flavored as lab milestones: First Flight (ball airborne >3 s), Chain Reaction (10+ interactions), Minimalist (win 3 parts under par), Demolition Expert (5 TNT wins), Archivist (50 blueprint cards), Featured Inventor (Community Lab feature). Achievements pay titles and gallery plaques, not currency — they are identity, immune to farming.

### Collections and Albums — Rube's Classics
Themed solution-challenge sets that direct creativity across the whole catalog: *Spring Loaded* (win 10 levels using a spring), *The Long Way Round* (5 wins at 2× par or more — absurdity as a discipline), *Airborne* (cumulative 60 s of ball flight), *Silent Running* (3 wins using no stored-energy parts), *Full Tray* (win using every offered part once). Completing a set mounts a brass plaque in the Lab and unlocks a themed skin. Sets rotate seasonally; completed sets never expire. This is collection psychology pointed at *replaying old content in new ways* — pure retention at zero content cost.

### Events Cadence (named)
| Event | Cadence | Format |
| --- | --- | --- |
| **Weekly Blueprint** | Weekly (Mon–Sun) | One level, global elegance leaderboard by part count — same puzzle, thousand solutions. Rank cosmetics: Gold Frame top 200, Silver top 5%. |
| **Community Lab** | Weekly feature (Wed) | Player-built sandbox levels curated and featured; creator credited on the level card; players vote (cog-capped) for next week's slate. |
| **Rube's Challenge** | Monthly (10 days) | Open canvas, all parts: build the LONGEST working chain. Community voting in categories (Longest, Funniest, Most Beautiful). |
| **One-Part Wonder** | Bi-weekly (48 h) | Three micro-levels, each solvable with exactly one part — extreme elegance sprint; par is always 1. |
| **Moonshot Weekend** | Monthly (Sat–Sun) | Low-gravity modifier across 5 remix levels; every hypothesis breaks charmingly; Absurd reel harvest event. |
| **The Absurdies** | Quarterly | Community award show: players nominate and vote the funniest replays of the quarter; winners enter the permanent Hall of Absurdity. |

### Season Pass Structure — the Inventor Pass
8-week seasons, 30 tiers, free + paid ($4.99) tracks. Free track: cogs, ink colors, 1 skin, all Volt sources. Paid track: the season cosmetic set (e.g., Season 1 "Brass & Steam": brass gears, pressure-gauge springs, rivet planks), rubber-duck TNT skin at tier 15 (the shareable), animated bench backdrop at tier 30, and 2 weekly bonus levels (16/season). No gameplay power on either track; tiers are never purchasable with money — the pass is a companion, not a second job (completable at ~25 min/day, 5 days/week).

### Limited-Time Rewards — honestly limited
Event cosmetics state their return policy at grant time: seasonal items return to the vault shop after two seasons at the same price; rank frames (Gold/Silver) never return — they are records, not merchandise, and the UI says so.

### Comeback Flows
- **Lapsed 3 days:** push referencing their actual open bench (see copy below); on return, a "welcome back" chest (100 cogs) and the Daily Tinker queued.
- **Lapsed 7 days:** the Lab has visibly gathered a thin layer of dust; one wipe gesture clears it (a small tactile hello), pays 150 cogs + 1 hint token. No guilt copy — the Lab missed you, nothing decayed.
- **Lapsed 30 days:** "Rube's Letter" — a warm note summarizing their museum ("14 inventions, longest chain 11, the Garage 68% complete"), 300 cogs, 3 hint tokens, streak reset gracefully to a fresh start bonus (first 3 days pay double stipend). Nothing was lost while away — stated explicitly; it is our loudest trust signal.

### Push Notifications — value-first, capped
Caps: max 1/day, max 4/week, quiet hours 21:30–09:30 local (remote-config tunable), every notification deep-links to its subject, per-category opt-outs (Progress, Events, Community, Comeback) offered *in the first settings visit*, not buried. Example copy (verbatim):
1. *"Level 41: the beaker is still empty. Your parts are exactly where you left them."* (open bench, lapsed 2+ days)
2. *"Weekly Blueprint closes tonight. Your 9-part solve sits at #312 of 20,114 — par is 6."* (event entrant, Sunday afternoon)
3. *"New in the tray: the Magnet. It pulls. It repels. It holds grudges."* (part unlocked but untested, next morning)
4. *"Your invention 'Two Fans, No Faith' just entered the Absurd reel for Level 23."* (player's ghost selected for community reels)
5. *"Rube's Challenge voting is open — 4,180 chains await judgment. Yours is entry #88."* (challenge participant, voting phase)
6. *"The Community Lab featured 'Balloon Cathedral' by Meri_K. Six parts, forty seconds of flight."* (Community Lab browser, Wednesday feature)
7. *"Your streak's Weekend Off has you covered — the Lab reopens whenever you do."* (missed day auto-bridged; anti-anxiety message, max once/month)

## 8. Monetization Plan

### Model Summary
Premium-leaning hybrid, respect-first: a generous 60-level free arc, content IAP as the spine, cosmetics as identity, ads as consent-only assists. Target mix at maturity: **IAP 65% / ads 35%** (IAP split: level packs 55%, Everything Bundle 20%, Inventor Pass 20%, No-Ads + Welcome Kit 5%). ARPDAU target band $0.09–0.16 (model $0.12); payer conversion by D30: 3.5–6% (model 4.5%); LTV deliberately concentrated in pack buyers (~70% of IAP revenue from ~30% of payers buying 2+ SKUs).

### Rewarded Ads (every placement, with psychology)
| Placement | What it grants | Psychology | Guardrails |
| --- | --- | --- | --- |
| **Ghost Hint** | Reveals ONE ghost part placement (silhouette from the most popular solution family) | Competence-preserving help: the player still builds and finishes the machine — relief without robbery of the aha | Cap 2/level, 5/day; never offered before run 4 of a level; hint never shows the full solution; pack buyers hold token stock instead |
| **Daily Chest Doubler** | Doubles the daily mission chest (30–60 → 60–120 cogs) | Anchored bonus on an earned reward — feels like a tip, not a toll | Once/day; chest value never lowered to force it (fixed base audited in analytics) |
| **Blueprint Bonus** | +100% cogs on Weekly Blueprint completion reward | Event enthusiasm monetized at the moment of pride, not frustration | Once/event-week; rank rewards (frames) never ad-gated |
| **Vault Preview** | Wear any vault skin for one session | Ownership imagination — classic endowment test-drive | Once/day; no nag when it expires (silent revert) |

Expected rewarded load: 2.5–4.0/DAU among ad-eligible users; ads/DAU total 3–5 including interstitials, ~70%+ rewarded share.

### Interstitial Rules (exact)
- Eligible moment: **post-chapter crest only** (every ~10 levels) and post-event-summary — natural full-stops, never between runs, never mid-level, never after a failed run.
- Frequency: max 1 per session, ≥3 minutes since last ad of any kind, **zero in the first session and day 0**, zero during Daily Tinker flow.
- Removal: permanently removed by **any** purchase (even $1.99) — every SKU lists "removes interruption ads" as a stated bonus. Expected interstitial load: 0.3–0.5/DAU.
- Never moments: first session, post-fail, mid-iteration, during slow-mo/share flow, inside sandbox or Community Lab creation.

### Banner Policy
None, anywhere, ever. The workbench is the play surface and the aesthetic *is* the trust; a banner would cost more LTV in premium perception than it earns (modeled <$0.004 ARPDAU at our DAU mix). Justified and closed.

### Offer Wall
None. Task-driven currency imports whale-chasing economics into a game whose economy deliberately has no purchasable currency; the audience overlap is poor and the trust damage is asymmetric. Revisit only if a future free cosmetic currency proves insufficient — and then only as opt-in, buried in settings, never surfaced in flow.

### Content IAP — the Spine
| SKU | Price | Contents | Buyer psychology | Fairness guardrail |
| --- | --- | --- | --- | --- |
| **Physics Carnival** pack | $2.99 | 40 levels, carnival part behaviors (trampoline bumpers), 3 hint tokens | "More of the thing I love" — the purest purchase in games; bought after 40+ levels of demonstrated respect | 3 playable preview levels per pack (the "demo bench"); no gameplay power; price stated in USD, never bundled with pressure |
| **Clocktower** pack | $2.99 | 40 levels + timed switches/gadget-lite | Curiosity: a new physics *verb* | Same |
| **Space Lab** pack | $2.99 | 40 levels + low-gravity chambers | Same | Same |
| **Everything Bundle** | $14.99 | All current + all future themed packs (stated plainly), 10 hint tokens, exclusive "Founder's Brass" frame | Commitment to the hobby; price-transparent season-pass-of-content | "All future packs" is contractual copy — honored forever; bundle price never fake-discounted |
| **Inventor's Welcome Kit** | $1.99 | 1,200 cogs' worth of starter cosmetics (chosen, not random), 3 hint tokens | Day-2+ identity purchase; smallest trust test | Offered once, day 2+, no timer; contents visible in full |
| **No-Ads** | $4.99 | Removes interstitials forever + 5 hint tokens | Peace purchase for the ad-averse | Interstitials are already rare — the store copy says so honestly ("you'll see few ads either way; this removes the rest") |
| **Inventor Pass** | $4.99/season | Cosmetic track + 16 bonus levels/season | Ongoing identity + fresh weekly content ritual | No power, no tier skips for money, completable at 25 min/day; unspent season ends stated up front |

### Coins/Gems Pricing Ladder
Deliberately absent — cogs are not sold, and there is no hard currency (Section 5). The "ladder" role (a $1.99→$14.99 spend path) is served by legible content SKUs instead: Welcome Kit $1.99 → pack $2.99 → No-Ads/Pass $4.99 → Bundle $14.99. Psychology: every rung answers "what exactly did I buy?" in one sentence — the property currency ladders are built to blur.

### VIP / Subscription
None at launch. A subscription would either gate content (violating the generous-arc pillar) or stack conveniences (violating no-power). Reassessed post-launch only as a creator-tools tier (sandbox extras), never as progression.

### Limited Offers
Seasonal cosmetic bundles (e.g., Absurdies red-carpet set, $2.99) with full-content preview, no countdown clocks, and vault return policy stated on the offer card. No "was $9.99" theater — prices are prices.

### Anti-Dark-Pattern Commitments (explicit)
1. No fake discounts or strikethrough pricing, ever.
2. No countdown timers on any real-money purchase.
3. No pay-to-progress walls disguised as difficulty — difficulty is validated on plurality and solve-pressure bands independent of monetization, and no purchasable item changes simulation outcomes.
4. No purchasable randomness (no gacha, no keys, no mystery boxes).
5. Prices in local currency equivalents of stated USD; the same item is never priced differently per player (no personalized price discrimination).
6. Spend-pacing awareness: 3+ purchases inside 24 h triggers a friendly confirmation with a running total; parental-gate compliant flows for underage accounts.
7. Interstitial removal by any purchase is permanent and survives reinstall (receipt-restored).
8. Hints never complete a level; help preserves authorship.
9. Uninstall/lapse never voids owned content; packs and blueprints restore forever.
10. The free 60-level arc is never shortened retroactively; free players' owned experience is never degraded to sell relief.

### Why the Respect Pays (the LTV math)
The model trades short-term ad ARPDAU for pack conversion and organic volume: rare interstitials + no energy lift D30 by an estimated 1.5–2.5 pts vs. genre-standard ad loads; each D30 point in this audience is worth ~$0.06–0.09 blended LTV. Share-driven organics (≥2% of wins shared; 3.5% install rate per share view cluster) target a sustained organic share of installs ≥35%, cutting blended CPI ~25–30% — the margin that makes a $2.99-pack business outcompete an interstitial farm on the same DAU. Word-of-mouth is not a hope; it is the line item the guardrails purchase.

## 9. LiveOps Roadmap

### Weekly Cadence (steady state)
- **Monday:** Weekly Blueprint opens (one hand-tuned level; par revealed only at close). Lab Notebook resets.
- **Wednesday:** Community Lab feature day — 5 curated player levels go live, creators credited; last week's vote results announced.
- **Friday:** Bonus levels drop for Inventor Pass holders (2); vault shelf rotates.
- **Sunday:** Weekly Blueprint closes 23:59 UTC; rank reveal ceremony; next week's teaser (a silhouette of the level's tray — a curiosity gap in a thumbnail).

### Monthly Cadence
Week 1: Rube's Challenge opens (10 days, open-canvas longest chain). Week 2: One-Part Wonder #1 (48 h). Week 3: Moonshot Weekend (low-gravity remix). Week 4: One-Part Wonder #2 + month-end Absurd reel digest ("This Month in Physics Comedy," in-game video card). Every month also ships 8–10 new campaign-quality levels into the events pool.

### Holiday Events (year-mapped, all mechanically flavored)
- **Ball Drop Machine** (New Year): build the contraption that drops the midnight ball; global collective goal — 1M community chains fires a week of golden confetti.
- **Pi Day Pendulum Jam** (March 14): pendulum part debuts for the event; leaderboard for longest sustained oscillation. The engineer audience's national holiday.
- **Rubber Duck Takeover** (April 1): all TNT renders as rubber ducks that quack instead of exploding — and still count as solved if the duck physics works. Peak Absurd harvest.
- **Water Park Week** (July): water bucket levels with slides and splash goals; "biggest splash" measured and ranked.
- **Haunted Workshop** (late October): bat balloons, pumpkin TNT, candle-lit bulb goals; spooky ambience layer over the same honest physics.
- **Snow Globe Lab** (December): ice planks (low friction) remix classic levels; snow accumulates on parts across the month in the Lab background.

### Special Themes and Community Events
Quarterly **Absurdies** (community awards, Section 7). Twice yearly **Inventor Faire**: a week where the Community Lab front page is entirely player-curated (guest curator = last Faire's winner). Annual **Blueprint World Finals**: the year's 8 hardest Weekly Blueprints return; cumulative elegance score crowns the Grand Inventor (title + statue in their Lab).

### Content Pipeline (who makes what, weekly)
| Content | Volume/week | Owner |
| --- | --- | --- |
| Weekly Blueprint level | 1 (hand-tuned, bot-validated) | Level designer A |
| Event/remix levels | 2–3 | Level designer B |
| Community Lab curation | 5 featured (from ~200 submissions, bot-prefiltered) | LiveOps designer + community manager |
| Pass bonus levels | 2 | Level designers (rotating) |
| Cosmetics | 2–3 items | 1 artist (50% allocation) |
| Pack production (background) | ~10 levels/week during pack cycles | Both designers, alternating cycles |

Sustainable at 2 level designers + 1 LiveOps designer + 0.5 artist because Community Lab supplies infinite raw levels and bot validation compresses QA to hours.

### Example 12-Week LiveOps Calendar (post-global-launch, weeks 1–12, October start)
| Week | Headline beat | Secondary | Notes |
| --- | --- | --- | --- |
| 1 | Season 1 "Brass & Steam" Inventor Pass opens | Weekly Blueprint #1 | Launch marketing peak; no interstitials wk 1 (goodwill window) |
| 2 | Rube's Challenge #1 | Community Lab feature debut | First UGC spotlight cohort |
| 3 | One-Part Wonder #1 | Blueprint #3 | First elegance-sprint data for tuning |
| 4 | **Haunted Workshop** (holiday, 10 days) | Moonshot Weekend | Halloween cosmetics to vault after event |
| 5 | Physics Carnival pack launch ($2.99) | Blueprint #5 uses Carnival part in free teaser level | First content-IAP push; demo bench A/B live |
| 6 | Rube's Challenge #2 | One-Part Wonder #2 | Challenge voting UX iteration |
| 7 | Absurdies Q4 nominations open | Blueprint #7 | Community manager curates nominee reels |
| 8 | Season 1 finale week | Moonshot Weekend | Pass completion push (fair: final tier reachable) |
| 9 | Season 2 "Neon Circuit" Pass opens | Vault returns: launch-season items | Neon springs headline cosmetic |
| 10 | **Snow Globe Lab** opens (month-long ambience) | Rube's Challenge #3 | Ice plank part in event pool |
| 11 | One-Part Wonder #3 | Blueprint #11 | Holiday retention window prep |
| 12 | Absurdies Q4 award show + Ball Drop Machine teaser | Blueprint #12 | Year-end digest card ("Your 2026 in Inventions") |

### Future Expansion Hooks
The events pool becomes a fourth pack ("Greatest Hits") twice yearly; Community Lab graduates into creator seasons (Section 18); gadget parts (switches, timers) debut in events before campaign integration — LiveOps is the test kitchen for every future system.

## 10. Meta Game

### The Invention Lab
The out-of-level layer is a personal museum of the player's own solved machines. Every winning run auto-saves as a **blueprint card**: a looping thumbnail of the winning replay, the level name, and stats — parts used vs. par, chain length (counted part-to-part interactions), total air-time, sim duration, date. Cards are replayable forever: tap to re-watch the full run, re-enter slow-mo, or re-export the GIF. This is deliberately *not* a collection the game hands out — it is generated by play, unique per player, and impossible to duplicate: two players' galleries never match because no two machines do.

### How Core-Loop Currency Feeds It
Stars gild cards (a 3-star solve mints a brass-edged card; improving an old level upgrades its card — the visible motive for elegance replays). Cogs buy the Lab's expression layer: gallery frames, shelf arrangements, nameplates, bench backdrops, part skins that appear *inside* saved replays (buy the neon spring and your old winning runs re-render with it — cosmetics retroactively beautify the museum, a quiet but powerful sink motivator). Volts (pass) deliver seasonal cosmetic sets that keep the museum's look evolving.

### Collection / Completion Structure
- **Shelves:** cards auto-file by world (Garage, Carnival, Clocktower, Space Lab, Events); each shelf shows completion (cards/levels) and gilding (3-star %) at a glance.
- **Records wall:** personal bests — longest chain, longest air-time, fewest-parts win, fastest machine — each a plaque that updates live during play ("New record!" is a mid-session micro-peak).
- **Rube's Classics sets** (Section 7): themed solution challenges whose plaques mount here.
- **Pinned Masterpiece:** one card displayed oversized at the Lab entrance; changing it is a tiny act of self-definition players do surprisingly often (target: 40% of D30 players have re-pinned at least once).
- **Lab Rank:** Apprentice Tinkerer → Journeyman → Engineer → Inventor → Chief Inventor, advanced by total stars + records + sets — a slow prestige spine (Chief at ~6 months engaged) that gates nothing.

### Why It Multiplies Retention for This Audience
The tinkerer's deepest motivation is *evidence of their own ingenuity*. The Lab converts every session into permanent artifacts, so quitting never feels "complete" — there is always an ungilded shelf, an unbeaten record, an unfinished Classics set (Zeigarnik at museum scale). It is also the social object: ghost reels, shared GIFs, and the Absurdies all draw from Lab cards, so the museum quietly powers the growth engine. Distinctly: this is a gallery of the player's *own authored output* — not a restoration project, not a granted collection — which is why it cannot bore the audience that builds it.

### Optionality
The Lab requires zero interaction: cards save silently, the campaign never routes through the gallery, and every Lab feature (arranging, pinning, sets) is pull-based. A player who only ever presses PLAY loses nothing but expression. Target instrumentation: 55% of WAU visit the Lab weekly; 25% arrange or pin monthly — healthy engagement without mandate.

## 11. Social Features

### Design Stance
This audience tinkers alone and shares selectively. Launch social is therefore **asynchronous and artifact-based** — solutions, not chat; recognition, not obligation. No guilds at launch; nothing social is ever required for progression.

### Launch Features
- **Ghost solution reels (the signature).** After completing a level — never before — view 3 community ghosts: *Most Elegant* (lowest part count), *Most Absurd* (curated + ML-flagged comedy: high air-time, TNT usage, improbable paths), *Most Popular* (largest solution family). Ghosts render as translucent blueprints replaying in the player's own scene. Psychology: plurality made visible; your solve stays yours, then the world widens it. Selection rotates weekly so reels stay fresh on replayed levels.
- **Weekly Blueprint leaderboard.** Scoped three ways: global percentile (headline — "top 12%" reads better than #38,412), friends (mutual code-based, no contact import required), and country. Ranked by part count, ties by earlier submission. Anti-cheat: server-side re-simulation of submitted blueprints (determinism makes verification exact, Section 15).
- **Replay sharing (the organic-growth engine).** One tap on any win or Lab card exports: (a) a 3–6 s loop of the slow-mo finale as GIF/MP4 with a clean end-card (level name, parts vs. par, subtle logotype), or (b) a **replay link** that opens a web viewer replaying the full blueprint in-browser (2 KB payload — placements + seed) with an install CTA. Share prompts appear only at pride moments (aha-signature wins, records, Absurd reel selections) and never nag. Target: ≥2% of wins shared; measured link-opens per share ≥1.8.
- **Friend nudges, not gifts.** Instead of a gift economy (mismatched with premium trust — gift loops become obligation), friends can send a "Beat this" card on any level they've solved: a challenge artifact showing their part count only. Accepting queues the level; beating the count returns a bragging card automatically. Capped at 3 sends/day.

### Post-Launch (phase 2, months 3–6)
- **Lab Partners:** opt-in weekly duo puzzle — two players get complementary halves of a tray asynchronously; either can place, both watch runs. Cooperative, no failure state, no chat beyond 12 preset stickers ("Genius." "What if we flip it?").
- **Community Lab creator profiles:** follow a creator, get their new featured levels in your queue; creator stats (plays, solve rate, Absurd harvest).
- **The Absurdies** voting theater (quarterly, Section 7) graduates from reels to a tabbed award-show UI.

### What This Genre's Audience Actually Uses (and what we skip)
Used heavily in comparable audiences: async competition on shared puzzles, artifact sharing, spectating clever solutions. Used rarely: real-time multiplayer, chat, guild obligations — all skipped. The social bet is that *solution diversity is the content*: every feature above exists to let players show each other machines, because that is the one thing this audience reliably wants from other humans.

## 12. Visual Direction

### Art Style — Blueprint Workshop
Warm paper, honest machines. The scene is a drafting-table world: cream paper background with a faint blue grid, levels framed like annotated diagrams, parts drawn in a clean hand-inked style with visible construction lines that fade once placed. Touchstones described in words: (1) a mid-century engineering textbook illustrated by a patient hand — instructional warmth, zero clutter; (2) a wooden automata maker's bench — tactile materials, brass fittings, pencil marks; (3) contemporary flat-color children's-encyclopedia diagrams — friendly shapes, confident outlines, adult-respecting restraint. The reference is never "toy" — it is *instrument*.

### Material Readability (a gameplay system)
Players must predict physics from pixels, so material language is strict: **wood** (warm ochre, visible grain) bounces soft and thuds; **metal** (cool blue-gray, specular ping) is rigid and rings; **rubber** (saturated coral) squashes, stretches, and returns energy visibly. Glass beakers are outline-only with a liquid tint. Every part's silhouette is unique at 48 px (tray legibility) and its material is identifiable in grayscale (colorblind floor).

### Camera
Portrait: fixed orthographic frame per level, machines composed tall; auto-fit with a 1.1× breathing margin. Pinch-zoom (1×–2.5×) with snap-back. During runs, the camera never moves except: subtle 4% push-in during auto slow-mo, and a smooth follow on the Star Ball only if it exits the framed volume (sandbox). Landscape: same system, wider volume for sandbox/Rube's Challenge.

### Lighting
Flat paper-world ambient with a single soft top-left key implied by shadows. Shadows are the physics telegraph: every dynamic part casts a soft contact shadow whose distance reads height at a glance — critical for judging drops. Slow-mo warms the whole palette ~5% and vignettes 8% (the "tape warmth" made visible).

### Animation Principles
Squash-and-stretch on every impact, scaled by momentum (rubber 18%, wood 8%, metal 2% — material truth over cartoon uniformity). Anticipation on stored-energy parts: springs compress a beat before release, TNT fuse sparks travel visibly, balloons strain upward against knots. Parts are placed with a satisfying "set down" settle (2-frame overshoot). The confetti burst is simulated, not canned — pieces collide with the machine, landing on planks and in beakers (players screenshot confetti resting on their contraption; let them).

### Particles & Juice Policy
Juice serves comprehension first: dust puffs mark impacts, speed streaks mark energy, spark trails mark metal-on-metal. Caps: ≤180 active particles (min-spec 60), zero screen shake by default (a *thinking* game — shake is an accessibility-off toggle capped at 2 px), no flash frames. The loudest visual in the game is reserved for the win: slow-mo + confetti + star stamp. Nothing routine may outdress it.

### Feedback Hierarchy (every tap answers in <100 ms)
1. Part pickup: lifts 6 px, shadow grows, soft "pluck" (16 ms audio latency target).
2. Valid placement: snap tick + construction lines fade.
3. Invalid placement: gentle horizontal shiver (no red, no buzz — it's a workshop, not an alarm).
4. Rotation dial: 15° detents with click haptics.
5. PLAY press: button depresses, tray drawers close, one breath of silence (300 ms) before physics — the "lab coat moment" that frames every run as an event.

### Engineered Satisfying Moments (the list)
- The chain resolves exactly as predicted → auto slow-mo on final three interactions → confetti physics burst → looping GIF card with one-tap share. (The signature.)
- The absurd accidental win: flagged by the comedy detector (improbable path/air-time), stamped "Certified Absurd" on the card. (The secondary shareable.)
- Near-miss heartbeat: ≥90% goal progress adds a soft pulse on the readout — "one more tweak" made audible.
- New-part unboxing: the tray drawer opens, the part performs a 2 s idle demo (fan spins up, magnet crackles).
- Record plaque update mid-session; dust-wipe comeback gesture; 3-star gilding sweep across an old card.

### Color Palette (hex families)
- Paper & grid: #F5EDDC cream, #E8DCC2 shadow paper, #9FB8C8 grid blue.
- Ink & UI: #2B2A28 soft black, #756F63 annotation gray.
- Materials: wood #C89B5A/#A67C43; metal #8FA5B5/#6B8296; rubber #E8735A; rope/band #B8A88A.
- Accents: Star Ball gold #F2B33D; goal/success green #7BA05B; slow-mo warmth overlay #F2A65A at 8%; Absurd stamp #D95970.
- Worlds tint the paper, never the parts: Carnival #F7E3D0, Clocktower #EDE4D4 + brass #B08D57, Space Lab #DCE3EE.

### UI Style & UX Principles
UI is drawn as workshop furniture: the tray is a drawer, settings a clipboard, the pass a wall poster. Type: a humanist sans for UI + a hand-annotation style for level notes (single legible family, 3 weights). Buttons are physical (depress + click). One accent color for interactive elements per screen. Principles: the scene is sacred (HUD ≤8% of screen during builds, fades to 0 during runs), every icon has a text label at first encounter, no red badges except genuinely new content, and nothing animates while the player is thinking unless physics caused it.

## 13. Audio Design

### Music Strategy
No looping melody during builds — thinking space is respected with a barely-there workshop room tone (clock tick, distant kettle, paper rustle) at -28 LUFS. Music enters only at emotional punctuation: a 4-bar warm ragtime-adjacent sting on chapter crests, a season theme in the Lab (off by default in levels). The absence is the strategy: when melody appears, it means something happened.

### The Machine Is the Music (ASMR / tactile layer)
The core verb — watching a chain fire — is scored by the parts themselves as mechanical percussion: wood clacks (pitched by plank length — long planks thud low, short ones knock high), metal pings, spring boings (pitch bends with compression), domino tick-tick-tick accelerando, fan whir (loops with Doppler), balloon squeaks and pops, TNT's comedic *foomp* (never a harsh bang), water slosh, gear ratchet. Because pitch maps to physical properties, a well-built machine literally composes a phrase — the "accidental music" goal is tuned by quantizing near-simultaneous impacts (<30 ms apart) toward pleasant intervals (remote-config tunable snap strength, launch 40%). Placement sounds (pluck, snap, dial detents) are the build-phase ASMR bed.

### Reward Sounds (variable-reward tiering)
Tier 1 — any win: the chain's own final percussion resolves into a warm two-note chime + confetti crackle. Tier 2 — par met: adds a third ascending note + star stamp thunk. Tier 3 — under par (3 stars): a small music-box flourish (1.8 s) unique per world. Records and Certified Absurd get their own stingers (plaque ring; a single kazoo note — earned comedy, used nowhere else). Tier escalation is strict: players learn the hierarchy by ear within a session.

### Failure Sounds
None — by design. A failed run ends with the machine's last sound decaying naturally, then the soft page-turn of the readout appearing. No buzzer, no sad trombone, no minor chord. Silence after a run *is* the lab: the experiment simply concluded. (The near-miss heartbeat pulse is the only added element, and it points forward, not down.)

### Slow-Mo & the Peak-End Signature
Auto slow-mo applies a tape-slowdown effect: pitch drops ~4 semitones, a subtle wow/flutter warble, high-end rolls off — then the final goal impact lands at full fidelity, dry and crisp (the contrast is the punch). The session's last memory is engineered in audio as much as video: win chime → confetti crackle → the quiet *slide* of the blueprint card filing into the Lab. Exit sound design is deliberately "closing the workshop door."

### Emotional Progression Across a Session
Open: room tone + first pluck (arrival). Early: sparse build percussion (focus). Mid: denser machine phrases as complexity grows (flow). Peak: slow-mo tape warp → full-fidelity impact → tiered win chime (release). End: card slide + door-close soft thump (completion). The arc is mixed so the peak is +6 dB over the bed and nothing else exceeds +3 dB.

### Mix Policy
Buses: UI / Machine / Ambience / Music, each user-toggleable. Music-off players (projected 35%+) lose zero information — every gameplay meaning lives on the Machine and UI buses. Haptics mirror key audio (placement ticks, win stamp) for silent-commute play. Loudness normalized to -16 LUFS mobile standard; true peak -1 dB; no audio ducking during ads is needed because ads never interrupt play.

## 14. UX Design

### Menu Map (intentionally shallow)
Bench (level select, default home) → Level (build/run) — one tap deep. Lab (gallery, records, sets) / Events (Blueprint, Challenge, Community Lab) / Shop (packs, vault, pass) / Settings — all one tap from Bench via a 4-slot dock. Nothing gameplay-critical is ever 3+ taps deep. Sandbox lives as a big friendly door on the Bench once unlocked.

### Navigation Model (one-thumb reach)
Portrait UI concentrates in the lower 60%: tray drawer at bottom, PLAY at bottom-right (right-thumb primary; mirrored option for left-handed players in Settings), goal text top (read once, out of reach is fine). Rotation dial and nudge arrows appear adjacent to the selected part, never at screen top. All bottom-sheet modals; no top-corner close buttons anywhere.

### Tutorial Flow, Screen-by-Screen (show-don't-tell)
1. **Screen 1 (0:00–0:15):** Level 0 — finished machine, pulsing PLAY. One line: "Press PLAY." The machine works; confetti. No account, no name entry.
2. **Screen 2 (0:15–1:45):** Level 1 — same machine, one ramp missing, its tray slot glowing. Ghost-hand demonstrates drag; player places, rotates via dial (detents make success easy), presses PLAY. First win ceremony (miniature) + "Invention saved to your Lab."
3. **Screen 3 (1:45–3:30):** Level 2 — two parts; the *intended* first run fails (goal progress readout teaches failure-as-data); ghost-hand points at the nudge arrows once. Solve on run 2–3.
4. **Screen 4 (3:30–5:30):** Level 3 — three parts, two viable approaches visible in the tray. No hand at all. Whichever approach wins, the post-level card says: "There were other ways. There always are."
5. **Skip logic:** after Level 1, a quiet "I'll figure it out" link disables all hands; any veteran gesture (fast placement <1 s twice) auto-offers the skip. Hands never return uninvited; contextual help lives in a Help clipboard.
**Time-to-first-win target: <2 minutes; time-to-first-PLAY: <40 seconds.**

### Accessibility
- Colorblind-safe: material identity survives grayscale (pattern + silhouette); goal highlights use shape + motion, not color alone; three palette filters (deuter/prot/tritan).
- Motor: snap grid default with adjustable strength; nudge arrows for pixel-free precision; rotation via dial *or* +/- buttons; no gesture requires two fingers except optional zoom; touch targets ≥48 dp.
- Vision: full font scaling to 130%; high-contrast UI toggle; UI icons with labels.
- Vestibular/attention: reduced-motion mode (disables push-in, confetti becomes gentle fall, no parallax); haptics toggle; slow-mo can be set to always-manual.
- Cognitive: goal restated on the readout every run; no timed decisions anywhere in the entire game.

### One-Handed & Short-Session Support
Everything through a mid-game level is one-thumb operable in portrait. The **complete satisfying unit in <3 minutes** is the Daily Tinker: open (5 s) → solve (≤2.5 min at ≤6 runs) → card saved, chest claimed. Interruption-proof: state autosaves every action; an incoming call mid-run pauses the sim and resumes at the same frame.

### Long-Session Support (no fatigue walls)
No energy, no forced stops, and no *soft* fatigue either: builds autosave, hard levels are always escapable to a breather or the sandbox without penalty, and the 45-minute mark triggers nothing (no "take a break" nag — respect runs both directions; thermal management is Section 15's job, not a popup's).

### Offline Support (exact behaviors)
Fully playable offline: entire owned campaign, Daily Tinker (pre-fetched 3 days ahead), sandbox, Lab, GIF export. Queued while offline: Blueprint submissions, ghost fetches, Community Lab, vault purchases, analytics (batched). On reconnect: submissions post with original completion timestamps (server re-simulates to verify); ghosts backfill. Cloud save: automatic, per-platform account; conflict resolution = field-level merge (blueprints union — never delete a card; progress takes max; wallet takes server value + delta replay; cosmetics union). The player-visible promise: airplane mode is a first-class way to play a thinking game.

## 15. Technical Scope

### Engine & the One Hard Requirement
**Unity 6 LTS** (series default; alternatives considered: Godot 4 — attractive editor licensing but weaker mobile ad/attribution ecosystem; custom C++ — unjustified for 2D). The hard requirement shaping everything: **deterministic simulation**. Ghost replays, share links, leaderboard verification, and bot validation all depend on "blueprint + seed → identical outcome on every device." Solution: a custom fixed-timestep 2D physics core (60 Hz, fixed-point 48.16 math, sorted contact resolution) rather than stock PhysX/Box2D floats — cross-ARM float divergence would corrupt the entire social layer. The core is small (13 part behaviors, circles/boxes/ropes/simple fluid-as-particles) and unit-locked: every part has a golden-replay test suite; CI fails on any trajectory drift >0 ULP.

### Client Architecture
Three layers: (1) **Sim core** (pure C#, no Unity references — runs in cloud validators and the web replay viewer via WASM transpile); (2) **Presentation** (Unity view of sim state, interpolation, juice, audio); (3) **Meta app** (Bench/Lab/Events/Shop as a lightweight UI framework over a client state store with server reconciliation). Levels, parts, cosmetics, and events are data-driven ScriptableObject-equivalents delivered via addressables — LiveOps ships content with zero client releases.

### Data Structure Sketch (key models)
- `PartDef` — part id, collision shapes, material, behavior params, skin slots.
- `LevelDef` — scene statics, goal spec (type + region), tray manifest, par, seed, world id, validation report ref.
- `Blueprint` — level id, placement list (part id, x, y, rotation as fixed-point), seed, client version (~2 KB; the atom of ghosts, shares, saves, and leaderboards).
- `SimResult` — outcome, goal progress, interaction log (chain length), air-time, duration, comedy-detector score.
- `LabCard` — blueprint ref + SimResult stats + gilding + pin/shelf state.
- `PlayerState` — progress, wallet, streak, sets, pass tier, owned SKUs, settings.

### Cloud Save & Conflict Resolution
Anonymous device account upgraded to platform sign-in (Game Center / Play Games) at first prompt-worthy moment (post-Level 10, skippable). Field-level merge on conflict: blueprints/cards/cosmetics union (never delete), progress max, wallet = server value + replayed deltas, settings latest-write. Receipt restore re-grants all SKUs including interstitial removal.

### Analytics, Config, LiveOps Tooling
- **Analytics:** Firebase (infra events) + Amplitude (product analytics) + Adjust (attribution/SKAN 4). Batched offline-safe dispatch.
- **Remote config / flags:** Firebase RC — par values, tray manifests, price bands, ad caps, event schedule, notification windows all tunable server-side; staged rollouts by cohort %.
- **LiveOps tooling:** internal CMS ("Bench Control") wrapping the level editor + event scheduler + Community Lab moderation queue (bot validation verdicts, comedy scores, report flags) + featured-slate picker. Ghost service: nightly job clusters submitted blueprints per level into solution families and elects reel representatives.

### Performance Targets
| Target | Value |
| --- | --- |
| Min spec | Android 8.0, 2 GB RAM, Adreno 505-class / iPhone 8 |
| Frame rate | 60 fps mid-tier and up; locked 30 fps fallback min-spec (sim stays 60 Hz regardless — determinism never degrades) |
| Install size | ≤160 MB free arc; packs 12–18 MB addressable each |
| Cold start → Bench | ≤8 s min-spec, ≤4 s mid-tier |
| Level load | ≤2 s; reset ≤0.2 s |
| Battery/thermal | ≤6% battery per 15-min session mid-tier; sim sleeps when paused; 30 fps + particle floor on sustained thermal warning (never mid-run frame drops — degrade juice, not physics) |
| Crash-free sessions | ≥99.6% |

### Team Size (build phase)
12 core: 1 game director/designer, 2 level designers, 4 engineers (sim core, client/UX, tools/backend, generalist), 2 artists, 1 tech artist (juice/pipeline), 1 producer, 1 QA lead (+ outsourced device matrix). +2 at launch: LiveOps designer, community manager. Audio contracted (~3 months total).

## 16. Analytics Plan

### Event Taxonomy (snake_case; core set)
- `session_start` {session_no, source, orientation}
- `ftue_step` {step_id, seconds_from_open}
- `level_start` {level_id, world, attempt_session}
- `sim_run` {level_id, run_no, parts_placed, duration_s, outcome, goal_progress_pct, chain_len, comedy_score}
- `level_complete` {level_id, stars, parts_used, par, runs_total, edit_time_s, hints_used, aha_signature}
- `level_abandon` {level_id, runs_so_far, best_goal_progress_pct}
- `blueprint_saved` / `lab_visit` {shelf, action} / `card_pinned`
- `ghost_viewed` {level_id, reel_type, watched_full}
- `share_export` {format, surface, level_id} · `share_link_open` {referrer_blueprint}
- `hint_rv_start` / `hint_rv_complete` {level_id, run_no} · `rv_complete` {placement}
- `interstitial_shown` {surface, seconds_since_last_ad}
- `event_enter` / `event_submit` {event_id, part_count} · `sandbox_publish` {bot_verdict}
- `iap_view` / `iap_purchase` {sku, usd, owned_sku_count} · `pass_tier_claim` {tier, track}
- `notif_open` {category} · `streak_bridge_used` · `comeback_flow` {lapse_days}

### The Funnels
1. **Install → habit:** install → `ftue_step` L0 play (target 97%) → L1 unaided win (92%) → tutorial complete L3 (≥88%) → first same-day return (45%) → D1 (40–46%).
2. **Level funnel (per level):** start → first run → best-progress ≥90% → complete; per-level dashboards of runs-to-solve p50/p90, hint rate, abandon rate.
3. **Monetization funnel:** demo-bench play → `iap_view` pack → purchase (view→buy target 12–18%); pass: offer view → buy (6–9% of viewers); RV funnels per placement (offer→start→complete ≥92%).
4. **Share loop:** win → export (≥2%) → link open (≥1.8/share) → store visit → install (attributed organic ≥35% of installs at maturity).

### KPI Table (targets, thinky-premium-hybrid norms)
| KPI | Target band | Notes |
| --- | --- | --- |
| Tutorial completion | ≥88% | L0→L3 |
| Time-to-first-PLAY | <40 s | p50 |
| D1 / D7 / D30 | 40–46% / 15–19% / 7–10% | Quality-over-scale bands |
| Avg session length | 12–16 min | p50; alert <9 |
| Sessions/day | 2–3 | DAU average |
| Ads/DAU | 3–5 | ≥70% rewarded share; interstitials 0.3–0.5 |
| Payer conversion (D30 cohort) | 3.5–6% | Pack-led |
| ARPDAU | $0.09–0.16 | Mix 65% IAP / 35% ads |
| Share rate | ≥2% of wins exported | The differentiator KPI — reviewed weekly at leadership level |
| Hint-assisted completions | ≤18% | Alert 25% |
| Weekly Blueprint participation | ≥35% of WAU | Post-L20 population |
| Lab weekly visit rate | ≥55% of WAU | Meta health |
| Crash-free sessions | ≥99.6% | Release gate |

### Difficulty Drop-Off Monitoring
Per-level control chart on: abandon-without-solve (alert >3.5%), runs-to-solve p90 vs. band ceiling, hint rate vs. band, first-run goal progress (a level whose first runs score <25% is reading as unfair — retune tray or goal region), and *solution-family entropy* from submitted blueprints (if ≥60% of real players converge on one family, plurality has silently collapsed — redesign trigger even when solve rates look healthy). Remote-config par/tray hotfixes ship without client updates; every retune is logged and cohort-compared.

### Cohort & LTV Methodology (brief)
Weekly install cohorts tracked 180 days; LTV = cumulative net revenue/install (IAP net of store fees + ad revenue) with pack-attach modeled as the primary LTV driver (curve fit on D7 pack-view→buy and D30 multi-SKU rate). Payback target: blended CPI recovered by D90 on paid UA, D45 blended including organics. Share-loop contribution measured via attributed link installs + incrementality holdouts (2 geo cells/quarter). Guardrail reporting: every growth metric is published alongside its trust metrics (uninstall rate, review sentiment, notification opt-out) so no team optimizes one against the other.

## 17. A/B Testing Ideas

Each test ships with guardrail metrics that must not degrade (default guardrails for all tests: D1, crash-free rate, review sentiment; listed guardrails are test-specific).

1. **Par reveal timing.** If we reveal Elegance Par at L6 instead of L1, D1 rises +1.5–2.5 pts because the first session stays pure competence-building before evaluation pressure begins. Guardrails: 3-star replay rate by D14, Weekly Blueprint entry rate.
2. **Tutorial opening.** If Level 0 is watch-a-finished-machine (vs. build-first at L0), time-to-first-PLAY drops below 40 s and tutorial completion +3 pts, because observed success primes hypothesis confidence. Guardrail: L3 unaided-win rate (must hold ≥90% — watching must not breed passivity).
3. **Ghost hint duration.** If the hint silhouette stays visible until placed (vs. 10-second flash), hint-assisted completion rises +4 pts with no D7 change, because memory strain is frustration, not challenge. Guardrails: hint rate ≤25% ceiling, pack conversion (help must not cannibalize content value).
4. **Demo bench depth.** If pack previews offer 3 playable levels (vs. video-only), pack view→buy rises from ~9% to 12–18%, because endowment beats advertisement for content goods. Guardrail: free-arc completion rate (previews must not fragment focus).
5. **Slow-mo length.** If auto slow-mo covers the final three interactions (vs. final one), share-export rate rises +0.5 pts absolute, because longer anticipation windows produce stronger peak memory. Guardrails: skip-slow-mo usage <15%, session length (ceremony must not drag).
6. **Share format default.** If the share sheet defaults to replay-link + GIF (vs. GIF only), installs-per-share rise ~40%, because a live replay in browser converts curiosity better than a loop. Guardrail: share-export rate itself (extra step must not suppress volume).
7. **Interstitial goodwill window.** If interstitials start at day 3 (vs. day 1 post-first-session), D7 +0.8–1.2 pts and No-Ads conversion falls <0.3 pts, because early trust compounds while relief-purchases were never our model. Guardrail: ads ARPDAU dip ≤$0.004.
8. **Daily Tinker position.** If the Bench surfaces Daily Tinker as the default first tap (vs. next campaign level), sessions/day rises toward 2.6 because a guaranteed ≤3-min win builds the habit loop. Guardrails: campaign progression velocity, D30.
9. **Pass price point.** If Inventor Pass is $4.99 (vs. $6.99, geo-split test), season revenue/DAU is higher via 1.6–1.9× attach, because identity goods are volume goods in a trust economy. Guardrails: refund rate, sentiment, vault purchase rate.
10. **Notification specificity.** If pushes cite live state ("your 9-part solve is #312") vs. generic copy, open rate rises ≥40% and opt-outs fall, because specificity reads as service, not marketing. Guardrails: opt-out rate <8%/quarter, next-day session rate among notified.
11. **Comeback dust interaction.** If the 7-day return shows the wipeable dust layer (vs. plain chest), 7-day comeback next-week retention +2 pts, because a tactile welcome re-anchors the tactile fantasy. Guardrail: comeback flow completion.
12. **Skin price floor.** If mid-tier skins cost 700 cogs (vs. 400), weekly cosmetic sink volume in cogs rises without vault purchase decline, because earned-currency prestige scales with price up to the wallet curve knee. Guardrails: wallet p50 inflation band 1,500–3,000, skin-equip rate.
13. **Aha level density.** If every 5th level seeds a trick (vs. every 7th), aha-signature rate rises but abandon may rise with it — hypothesis: net D14 neutral-to-positive only if abandon stays <3.5%. Guardrails: abandon rate, hint rate.
14. **Blueprint teaser thumbnail.** If Sunday's next-week teaser shows the tray silhouette (vs. level name only), Monday event entry +3 pts, because a visible tray is a standing curiosity gap. Guardrail: none beyond defaults — lowest-risk test in the plan.

## 18. Expansion Ideas

### Next 3 Months (post-global)
1. **Gadget parts wave 1** — switch, timer, and button parts (events-first debut, then Clocktower integration): programmable timing without programming UI.
2. **Two-stage goals** — "light the bulb, THEN pop the balloons": doubles hypothesis depth using existing parts; expert-band content multiplier.
3. **Replay Theater** — watch any Lab card with scrub, camera pans, and sticker annotations before export; deepens the share pipeline.
4. **Creator profiles + follow** for Community Lab (Section 11 phase 2).
5. **Web replay viewer polish** — comment-free, install-CTA'd; the growth engine's landing page.

### Months 4–6
6. **Lab Partners** — asynchronous duo builds (complementary trays); the only co-op this audience wants.
7. **Deep Sea Lab pack** ($2.99) — water volumes, buoyancy chambers, pressure valves; the fluid-physics showcase.
8. **Greatest Hits pack** — the events pool's best 40, remastered with par re-tuned from live data (near-zero authoring cost).
9. **Contraption Trials** — optional par-time leaderboards on select levels for the speed-optimizer minority; strictly opt-in, never surfaced on first solve.
10. **Rube's Field Notes** — collectible one-card physics explainers ("why the counterweight works") unlocked by related wins; the brain-training crossover, tone kept playful.

### Months 7–12
11. **Volcano Foundry pack** — heat fields, updrafts, melting ice planks; continuous-force mastery arc.
12. **Creator Seasons** — Community Lab levels enter a seasonal championship; winning creators co-design an official event level (credited); groundwork for a curated-UGC economy without revenue-share complexity at first.
13. **Blueprint poster export** — print-resolution schematic art of any invention (free feature, cosmetic frames sellable); the physical-world brag.
14. **Tablet & foldable layouts + controller support** — the sandbox audience's natural habitat expansion.
15. **Localization wave 2** (BR-PT, DE, FR) with localized Community Lab curation slates.
16. **Ethical monetization evolution** — a one-time "Supporter's Toolbox" SKU ($9.99: sandbox mega-canvas, extra decor slots, supporter badge) — more room to create, still zero power.

## 19. Risks

| Risk | Why it could kill the game | Early-warning metric | Prevention / mitigation |
| --- | --- | --- | --- |
| Player frustration on hard benches | Thinkers churn quietly when stuck feels unfair, not hard | Abandon-without-solve >3.5% on any level; first-run goal progress <25% | Plurality validation, tolerance sweeps, hint at run 4+, breather/sandbox always one tap away, remote-config retunes |
| Solution-plurality collapse | The core promise ("your solution") silently becomes single-solution fatigue | Blueprint family entropy: ≥60% of players in one family | Bot family count as a ship gate; live entropy dashboards; redesign trigger independent of solve rate |
| Determinism breaks | Ghosts/leaderboards/shares all corrupt at once — the social layer dies | Golden-replay CI failures; server re-sim mismatch rate >0.01% | Fixed-point sim core, no float physics anywhere, version-stamped blueprints with sim-version replay shims |
| Content exhaustion | 2 designers cannot outrun engaged thinkers with authored levels alone | Free-arc completion outpacing pack cadence; event re-entry falling | Elegance replays, Classics sets, Weekly Blueprint, and Community Lab (bot-validated UGC) are the renewable four; packs add breadth on top |
| Ad fatigue / hint dependence | Even light ads can train "stuck = watch ad," corroding competence joy | Hint-assisted completions >25%; RV/DAU >5 | Hint offered only after run 4, caps 2/level 5/day, hint reveals one part only; ad load ceilings in remote config |
| Economy imbalance (cog inflation) | Cosmetic sinks lose meaning; collection psychology deflates | Wallet p50 >5,000 or <400; skin purchase rate falling | Fixed faucets, seasonal sink tiers, rotating shelf, price-band tuning; never retro-cut earned faucets |
| Premium resistance / UA cost | Puzzle CPIs rise; a respect-first model cannot buy volume profitably | Blended CPI >$1.60; D90 payback missed 2 months running | Share-loop organics ≥35% of installs (the model's load-bearing wall), creative strategy led by absurd-reel UGC, pack price tests before ad-load increases |
| UGC moderation failure | One bad featured level (offensive shape-writing, slurs in titles) burns trust and store featuring | Report rate on featured slate >0.5%; moderation queue latency >24 h | Bot pre-validation, curated-only visibility (no open firehose), title wordlist + human review of all featured content, creator strike system |
| Sensory habituation of the peak | Slow-mo + confetti dulls with repetition; Peak-End weakens | Skip-slow-mo usage >15%; share rate decay by tenure cohort | Tiered ceremonies (reserve full peak for par/records/aha), per-world win flourishes, seasonal confetti variants, skip always allowed |
| Physics comedy misfires into chaos | If absurd outcomes read as jank, trust in the sim (the whole game) erodes | "Unfair" tags in feedback tool; abandon spikes after near-miss runs at >92% progress | Tolerance floors, no hidden randomness, comedy detector celebrates only *working* absurdity; near-miss levels retuned monthly |
| Thermal/battery on long sessions | The best players get hot phones and quit the habit, not the level | Session-end thermal warnings >8% of long sessions; battery complaints in reviews | 60 Hz sim with sleeping bodies, particle floors, 30 fps degrade path, device-tier juice presets |
| Big-player fast-follow | A giant clones the loop with a $50M UA budget | Store rank velocity of lookalikes; CPI spike | Moats that spend can't copy fast: the Lab (player history), ghost-solution network effects, Community Lab corpus, and a trust reputation built before the clone ships |

## 20. Production Roadmap

| Phase | Duration | Team | Goals | Exit criteria |
| --- | --- | --- | --- | --- |
| Pre-production | 6 wks | 4 (director, sim engineer, artist, designer) | Deterministic sim core proof; 8 graybox parts; the toy test | 8/10 testers press PLAY 10+ times unprompted on one level; sim replays bit-identical across 6 devices |
| Prototype | 8 wks | 5 | 15 levels, 6 parts, readout/fail-as-data flow, instant reset | Median 4+ voluntary runs/level; 70%+ of testers articulate a hypothesis unprompted ("I think if I..."); solver bot v1 finds families |
| Vertical slice | 10 wks | 8 | 25 polished levels, slow-mo ceremony, blueprint cards, GIF export, art/audio target locked | Slice D1 proxy (invited cohort) ≥38%; share-intent ≥15% in exit survey; 60 fps on mid-tier |
| Alpha | 10 wks | 11 | Full Garage (60 levels), Invention Lab, Daily Tinker, Weekly Blueprint, economy, analytics, cloud save | Content-complete free arc; bot validation pipeline <20 min/level; crash-free ≥99% |
| Beta / tech launch | 6 wks | 12 | 2 geos (PH, NZ): stability, funnels, tutorial tuning, ad SDK integration | Crash-free ≥99.5%; tutorial ≥85% trending to 88%; cold start ≤8 s min-spec |
| Soft launch | 10 wks | 12 | CA, AU, SE, NL: KPI truth, pricing tests, pack conversion, share loop | Gates below |
| Global launch | 2 wks ramp | 14 (+LiveOps, community) | Featuring push (the art direction is built for it), Season 1 live, 2 packs ready | Store featuring secured or organic plan B active; LiveOps calendar loaded 12 weeks deep |
| Post-launch LiveOps | Ongoing | 14 | Section 9 cadence; quarterly packs; phase-2 social | KPI bands held; share ≥2%; roadmap Section 18 |

### Soft-Launch KPI Gates (kill / iterate / scale)
- **Kill** (after 3 full iteration cycles, ~10 wks): D1 <33%, or D7 <10%, or blended CPI >$2.00 with organic share of installs <15%, or share-export <0.8% with no upward trend. (A physics puzzle that people do not share has lost its economic engine — we say so now.)
- **Iterate:** D1 33–39%, D7 10–14%, CPI $1.30–2.00, pack view→buy 6–12%, share 0.8–1.5%. Focus order: tutorial → difficulty bands → share ceremony → pack preview.
- **Scale:** D1 ≥40%, D7 ≥15%, D30 ≥7%, avg session ≥12 min, CPI ≤$1.30 blended, pack view→buy ≥12%, payer conversion trending ≥3.5% by D30, D30 ROAS ≥40% with 180-day model ≥110%, share-export ≥1.5% and rising.

### Timeline & Team Summary
Concept to global launch: **~52 weeks**. Team: 4 → 12 through production, 14 at launch (adding LiveOps designer + community manager), plus contracted audio (~3 months) and outsourced device QA. First-year post-launch: 2 content packs, 4 seasons, phase-2 social, and the creator pipeline — all sized to the 2-designer + UGC content engine this document is built around.

---
*Contraption Lab GDD v1.0 — internal. The machine you build is provably yours; the numbers above are how we keep it that way.*
