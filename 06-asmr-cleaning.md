# Spotless Stories — Game Design Document

*A portrait, one-thumb ASMR cleaning sim where every filthy room hides a human story: restore kitchens, attics, and storefronts layer by layer through a five-tool ritual, end every session on a warm before/after reveal, and rebuild the town of Bellbrook one grateful client at a time.*

| Field | Value |
|---|---|
| **Working Title** | Spotless Stories |
| **Genre** | ASMR Cleaning / Restoration Simulation with light narrative |
| **Platform** | iOS 15+, Android 8.0+ |
| **Orientation** | Portrait (one-thumb primary; two-finger scrub supported) |
| **Business Model** | Free-to-play, subscription-led ("Sparkle Club"), convenience IAP, very light ads |
| **Target Avg. Session** | 15–20 minutes |
| **Document Version** | 1.0 |
| **Date** | August 2026 |

---

## 1. Game Overview

### Core Idea
Spotless Stories is the fantasy of order restored — and of mattering to someone while you restore it. Every scene is a real place that has gotten away from a real person: June's kitchen the week she moves out of her childhood home, the Okafors' nursery three days before the baby comes, Rosa's shuttered bakery that her granddaughter wants to reopen. The player is the quiet professional who shows up, reads a three-line note taped to the door, and makes the room breathe again. Cleaning is never framed as a chore; it is framed as care made visible.

Mechanically, the game is built on one dopamine verb: erase-to-reveal. Dirt is a live mask layered over a beautiful scene, and it peels in real time under the player's thumb. A strict five-tool ritual gives the peeling rhythm and ceremony: (1) declutter and pick up trash, (2) vacuum loose dirt, (3) scrub and foam the bonded stains, (4) power-wash or rinse, (5) polish and organize. Each tool has a distinct hand-feel — the vacuum glides, the scrub brush pushes back with circular friction, the power-washer is a pressure cone with spray physics — and each has its own multi-layer ASMR voice. The order is fixed on each surface, and that constraint is the point: ritual, not puzzle. The player always knows what to do next; the pleasure is entirely in the doing.

Why now: the audience is already assembled and underserved. Home-makeover television and cleaning-transformation short video are mainstream comfort media with audiences in the hundreds of millions, yet mobile serves them mostly ad-stuffed hypercasual scrubbers with tinny audio. Meanwhile phone haptics, speaker quality, and spatial-audio support have matured enough to deliver genuine ASMR on-device. Spotless Stories positions as the premium-calm alternative: an evening wind-down ritual, subscription-led, deliberately ad-light, with audio engineered as carefully as art. Nobody owns "the calm one" in this category yet. We will.

### Target Audience
- **Demographics:** 20–45, approximately 70% female; primary markets US, UK, CA, AU, DE, FR, JP; skews suburban, employed, plays 9–11 pm in bed or on the couch.
- **Motivation profile:** stress relief and sensory soothing first; transformation narrative second (the before/after is the same pull as makeover TV); gentle mastery and collection third. Low competitiveness. Extremely sensitive to shrill audio, interruption ads, and manipulative timers — this audience quits silently and permanently.
- **Player archetypes:**
  - **The Unwinder (≈55%).** Plays one scene at 9:45 pm to decompress. Wants zero friction, zero pressure, headphones on. Retention driver: the ritual itself. Monetization posture: No-Ads and Sparkle Club if the calm is protected.
  - **The Perfectionist (≈30%).** Hunts the 97%→100%, wants every Gold Seal and every keepsake. Retention driver: completion meters and the album. Monetization posture: tool upgrades, scene packs.
  - **The Storykeeper (≈15%).** Plays for the clients, rereads thank-you notes, styles every room deliberately. Retention driver: chapters and decor persistence. Monetization posture: decor sets, Sparkle Club for the weekly exclusive stories.
- **Comparable audiences (not comparable games):** viewers of home-renovation and organizing television; the carpet-cleaning / power-washing / #CleanTok ASMR audience; users of adult coloring, journaling, and sleep-wind-down apps who already pay subscriptions for calm.

### Why People Will Love It
1. **The reveal is engineered, never accidental** — every scene ends on a camera pull-back, a dissolving wave of grime, and a before/after slider with the client's reaction. Peak-End Rule, honored every single session.
2. **It feels physically good** — five distinct touch-feels with matched multi-layer audio and haptics; the game passes an "eyes-closed" satisfaction test by design.
3. **Someone needed you** — restoration narrative converts sensory satisfaction into emotional meaning; you didn't just clean a stove, you helped June say goodbye to her mother's kitchen.
4. **The last 3% is delicious, not annoying** — per-surface meters, a soft Sparkle Sense hint after 15 seconds, and a shimmer when a surface hits 100% make Completion Bias feel like scratching an itch, not filing taxes.
5. **Your choices stay** — every room is styled in one of three decor sets and the town keeps them forever; Bellbrook slowly becomes *theirs* (Autonomy + Endowment).
6. **It respects the wind-down** — no energy walls, no fail states, no countdown anxiety, interstitials only between chapters; the game is safe to open at 10 pm.
7. **Progress you can hold** — the Storybook album of before/after postcards with handwritten thank-you notes is a collection with emotional weight, not a sticker grid.
8. **It never demands more than tonight's room** — a complete, satisfying unit in under 12 minutes; a complete micro-unit (Odd Job) in under 3.

### Core Gameplay Loop
The 30–90 second micro-loop is one surface; the 8–12 minute scene loop is a chain of surfaces ending in the reveal.

```
[Client note on the door]  →  [Survey pan: cool, desaturated mess]
        v
[Pick a surface] → [1 Declutter] → [2 Vacuum] → [3 Scrub+Foam] → [4 Rinse] → [5 Polish/Organize]
        ^                                                                        v
        └──────────────  surface meter 100% → shimmer + chime  ←────────────────┘
        v  (final surface — the last wipe auto-triggers)
[THE REVEAL: camera pulls back, grime dissolves in a wave, warm grade blooms in]
        v
[Before/after slider + client reaction note] → [Style it: choose 1 of 3 decor sets]
        v
[Postcard + thank-you added to Storybook] → [Next Client Card, an Odd Job, or close the app calm]
```

Beat by beat: the note sets the stakes in three lines (8 seconds). The survey pan shows the whole mess in the cool pre-clean grade and lets the player tap any surface — order *between* surfaces is free (autonomy), order *within* a surface is the fixed five-step ritual (rhythm). Declutter is a light tap-tap-tap with paper-crinkle and soft thunks into the bin. Vacuum is a glide; its purr pitch-shifts with dirt intake, so the player hears progress. Scrub is circular friction with real resistance and foam bloom. Rinse is a pressure cone that sheets the foam away in trickles. Polish is a slow silk wipe that raises specular shine and snaps loose objects to their tidy outlines. Every surface completion pays a chime-plus-shimmer micro-reward; the final wipe of the final surface auto-triggers the reveal so the session always ends on the emotional peak. Average first scene: 6 minutes. Average steady-state scene: 8–12 minutes plus 2–3 minutes of decor, album, and town-strolling — a 15–20 minute session with a built-in exhale at the end.

## 2. Psychology Analysis

Every principle below is implemented in a specific screen, sound, or number in this game. The design's spine: **sensation creates satisfaction, story converts satisfaction into meaning, and meaning is what retains for months.**

### Peak-End Rule — The Engineered Reveal (lead principle)
People remember an experience by its emotional peak and its ending, not its average. Spotless Stories manufactures both, every session, mechanically. The peak: the final wipe of the final surface *auto-triggers* the reveal — the player physically performs the last stroke and the game answers with a camera pull-back, grime dissolving in a radial wave (1.8 s), the color grade blooming from cool slate to warm gold (1.2 s), and a two-second macro glint pass across the polished hero object. The end: the before/after slider appears under the player's thumb with the client's reaction note ("You found her recipe tin. I cried. — June"), then one quiet button: *Add to Storybook*. Nothing interrupts this sequence — no ads, no upsell, no toast notifications — a hard rule enforced in code (`reveal_sanctity` flag). Even a mid-scene exit is given a soft ending: a "Progress Polaroid" of the half-cleaned room pins to the fridge on the home screen. Player benefit: every session's last memory is warmth and closure, which is why the game feels safe to reopen. Business benefit: session-end sentiment is the single strongest driver of next-day return in wind-down genres — this is our D1 45–50% mechanism, and the slider screen doubles as the share/organic engine.

### Sensory Reward Loops — ASMR as the Primary Reinforcer (lead principle)
Most mobile games pay rewards in numbers; Spotless Stories pays them in sensation, continuously, at 60 fps and 48 kHz. Each tool is a closed sensory loop: input gesture → layered tactile audio (3–5 simultaneous stems) → visual peel → haptic texture, all latency-matched under 50 ms so the brain binds them as touch. The vacuum's purr pitch-bends upward as intake increases — the player *hears* the dirt leaving. Foam hisses as it expands, squeaks arrive only on genuinely clean glass, rinse water changes voice from splatter (on grime) to trickle (on clean). Because the reward is delivered *during* the verb rather than after it, the loop needs no schedule, no currency, and no inflation — it cannot be devalued by economy tuning. Player benefit: measurable physiological down-regulation (we will test heart-rate variability in labs during Beta). Business benefit: sensation is the moat — art styles can be copied from screenshots; a tuned 5-tool audio-haptic feel cannot, and it is why session length (15–20 min) leads this entire portfolio.

### Restoration Narrative & Meaning (lead principle)
Satisfaction fades; meaning compounds. Every scene belongs to a named client with a 3–4 line vignette — a note, a photo on the counter, a moving box labeled in a child's handwriting. The player's labor is framed as helping a person through a threshold moment: moving out, a new baby, reopening grandma's bakery, getting the family car ready for a daughter's wedding. The thank-you note after the reveal closes the emotional circuit and is stored in the Storybook, so the player accumulates *gratitude*, not just progress. Chapters assemble clients into neighborhoods, which quietly reframes the whole game: you are not clearing levels, you are restoring a town's life. Player benefit: pro-social warmth — the same reward loop that makes makeover TV comfort food. Business benefit: narrative attachment is churn insurance; a player who wants to know who moves into the lighthouse does not uninstall at a content lull, and story vignettes give LiveOps infinite, cheap emotional hooks (a returning client's second note outperforms any discount push).

### Completion Bias — The 97%→100% Hunt (lead principle)
Humans are compelled to finish nearly-finished things. Every surface carries a live percentage meter that appears only while cleaning (UI stays invisible otherwise), and the scene header shows surfaces complete (e.g., 5/7). The design deliberately makes the last 3% *findable*: remaining grime pixels gain a faint edge-glint at ≥95%, and if the player idles 15 seconds at ≥97%, Sparkle Sense fires — a soft chime and a lens flare arc that guides the eye, never an auto-clean. Perfection is then celebrated: 100% on every surface plus the hidden keepsake earns the Gold Seal stamp animation on the postcard. Player benefit: closure is always reachable; the hunt is a pleasure, not a tax. Business benefit: completion integrity protects the reveal (a 98% reveal would poison the peak), drives scene completion ≥85%, and Gold Seals create a second, optional completion layer that adds 20–30% more playtime per scene for Perfectionists without burdening Unwinders.

### Zeigarnik Effect — The Unleaveable Corner (lead principle)
Unfinished tasks occupy the mind rent-free. A room with one dirty corner is psychologically *louder* than an untouched room — so the game is honest about open loops but never weaponizes them. Mid-scene exits save exact state and pin the Progress Polaroid to the home screen fridge ("June's kitchen — 71%"). The Client Queue shows tonight's remaining cards as physical envelopes. One push notification per day may reference an open loop, value-first ("June's kitchen is one wipe from its reveal"), never guilt-framed. Player benefit: the game holds their place respectfully; returning feels like resuming a ritual, not paying a debt. Business benefit: open-loop resumption is our cheapest re-engagement channel — resumed scenes convert to completed reveals at ~92%, and completed reveals are what mint D7 retainers.

### Endowed Progress — The Previous Crew (lead principle)
A goal already underway is far more motivating than one at zero. Every scene starts 8–15% pre-cleaned, in fiction: "Marisol's crew handled the haul-out — the rest is yours." The first surface the player touches is always the one already at ~40%, so their very first minute produces a 100% surface chime. The Storybook opens with page one already stamped (the tutorial scene), chapters begin with the street map showing one house already glowing, and the Storybook Pass starts at tier 1 of 30 pre-filled. Player benefit: they are never staring up a sheer wall; momentum is a gift, not a grind. Business benefit: endowed starts measurably lift scene-start → scene-complete conversion and are a remote-config tunable (launch value 12% pre-clean) we will A/B for D1.

### Habit Formation — The Wind-Down Ritual (lead principle)
We are building a 9–11 pm habit loop, specified: **Cue** — external: an opt-in "evening tidy" notification personalized to 30 minutes before the player's own median session start (default 8:45 pm, learned after 5 sessions); internal: the couch/bed wind-down moment itself. **Routine** — one Client Card: note → ritual → reveal → style → album, 12–18 minutes, one thumb, headphones. **Reward** — the reveal's warmth plus physiological calm; the app's closing screen literally dims to a "Good night from Bellbrook" lamp-off if closed after 9 pm. The Evening Ritual streak counts days with ≥1 reveal and pays at 3/7/14/30 days, with two automatic Rest Day tokens per week so a missed Tuesday cannot destroy a month (forgiveness is what makes streaks calm instead of anxious). Player benefit: a genuinely useful pre-sleep decompression ritual — the game earns a place in self-care, not in screen-guilt. Business benefit: habitual evening players are the 1–3 sessions/day, 9–11 pm peak cohort that drives our D30 8–11% and, ultimately, subscription conversion — you subscribe to rituals, not apps.

### Variable Rewards — What the Grime Hides
The ritual is fixed; the discoveries are not. Under the dirt: a hidden keepsake per scene (a recipe tin, a ticket stub — story items, found by cleaning, not by paying), variable client tips (90–140 Tips, weighted by scene size with a ±15% warmth roll), occasional "double-shine" surfaces that glint twice, and rare Golden Polish shimmer variants (1 in 12 scenes) that upgrade the reveal's particle pass. Crucially, variance lives in *discovery and flourish*, never in progression — no loot boxes, no gacha, nothing purchasable resolves a random outcome. Player benefit: gentle novelty inside a predictable ritual. Business benefit: variance sustains dopamine across hundreds of scenes without inflating the economy.

### Goal Gradient Effect — Keys, Meters, and the Last Surface
Effort accelerates near a goal. Surface meters glow warmer past 80%; the scene header's last empty surface slot pulses softly; each completed room in a chapter mints a Brass Key, and the chapter finale (a hero restoration) unlocks at 6 keys — the map shows the keyring filling, and at 5/6 the finale building's windows begin to glow. Album spreads show their one missing postcard as an empty, lit frame. Player benefit: the next milestone always feels close, because it is — no gradient in this game is longer than 6 units. Business benefit: the 5/6 keyring state is our most reliable next-session driver; `chapter_key_five` cohorts return next day at +9 pts over baseline (soft-launch validation metric).

### Curiosity Gap — Notes, Tarps, and Keepsakes
Every scene opens with a question the reveal answers: the client note teases ("Under the sheet in the corner is the reason I called you"), hero objects sit under literal tarps until their surface is reached, keepsakes are silhouettes in the Storybook until found, and the next chapter's street shows silhouetted houses with lit windows. The Attic event is built entirely on this: five memory boxes, each a story beat. Player benefit: curiosity gives the hands a destination; cleaning becomes gentle archaeology. Business benefit: pre-reveal curiosity is what converts a 6-minute session intention into a finished 12-minute scene, protecting completion rate and session length.

### Flow State — Friction Tuned to Breathing
Flow needs clear goals, immediate feedback, and challenge matched to skill — with zero interruptions. Clear goals: the five-step ritual and per-surface meters. Immediate feedback: sub-50 ms audio-haptic response. Matched challenge: difficulty scales through surface count, dirt-layer mix, and delicate-surface pressure control rather than time limits — there are no timers, no fail states, no move counts anywhere in the core game. The UI vanishes during cleaning (meters fade in only on touch), notifications are suppressed in-scene, and scrub resistance is tuned so a full circular pass takes ~1.2 s — roughly one relaxed exhale. Player benefit: reliable absorption; the 15-minute session that feels like 5. Business benefit: flow is the session-length engine, and session length is this title's monetization surface (more reveals → more album, decor, and subscription touchpoints — never more ads).

### Collection Psychology — The Storybook
The album is the game's trophy room and diary at once: one spread per chapter, one postcard per room — each postcard is the player's *actual* before/after with their chosen decor, the client's thank-you note, the found keepsake, and a Gold Seal slot. Sets complete at chapter level (7 postcards) and town level (streets, then the High Street). Collections work because they are bounded, visible, and personal — and nothing here is abstract: every item is a memory of something the player did. Player benefit: browsable proof of care; many players will flip the album the way they scroll their own photo roll. Business benefit: album browsing is a zero-content-cost engagement surface (~2 min/session), and album-active players show the highest Sparkle Club trial starts (the album sells the game back to its owner).

### Competence, Autonomy & Mastery (Self-Determination Theory)
**Competence:** technique is real — scrub pressure control on delicate antiques, spray-angle efficiency on tile grout, polish stroke length for shimmer quality. The game grades nothing publicly, but Gold Seals and the shimmer's visual quality make mastery *visible* without making inexperience shameful. **Autonomy:** surface order is free; decor choice (1 of 3 sets per room, each with a 4th unlockable variant) is permanent and revisitable; players may ignore story, ignore seals, and just scrub. **Relatedness:** clients, notes, and the town supply para-social warmth. Player benefit: the trifecta of durable intrinsic motivation, by design rather than accident. Business benefit: SDT-satisfied players are the ones still present in month 4 — our subscription base — and decor autonomy is the engine of the meta layer (Section 10).

### Loss Aversion — Deliberately Blunted
This game *refuses* most loss-aversion levers, and that refusal is strategy. Nothing the player owns can be lost: rooms never re-dirty (outside opt-in Director's Cut replays), streaks carry Rest Day forgiveness, unused Client Cards roll over (cap 6), and event currency converts to Tips at event end (10:1) instead of expiring to zero. The only loss framing permitted is situational and warm ("Rosa's opening is this weekend" during events — the *event* ends; the player's stuff never evaporates). Player benefit: the game never generates dread, which is existential for a bedtime product. Business benefit: trust converts — this audience pays precisely because the game demonstrably will not hold their progress hostage; blunted loss aversion is a subscription feature.

### FOMO — Softened by Design
Limited-time content creates urgency; we cap the anxiety. Sparkle Club's 2 weekly exclusive scenes enter the member Vault after their week — subscribers can always play them later (join-anytime value, not miss-forever pressure). Seasonal events (Haunted Housekeeping, Frostlight Eve) return annually with prior-year decor purchasable in-event for Suds. The only truly ephemeral thing is participation itself — being there during Deep Clean Weekend's community push. Player benefit: events feel like festivals, not ultimatums. Business benefit: soft FOMO still spikes DAU +25–35% on event weekends while protecting the trust that underwrites LTV; hard-FOMO churn costs more than urgency earns in this demographic.

### Reward Prediction — The Foam Dwell
Dopamine peaks at *anticipation*, not delivery. The ritual's step 3→4 seam is engineered for it: foam must dwell 3 seconds before rinsing (it visibly "works," bubbles shrinking), so every stain carries a built-in anticipation beat — the player aims the rinse cone while the foam finishes, then the wipe-away pays off in one sheet. Same pattern at macro scale: the reveal has a 0.4 s hold — a breath — between the final wipe and the camera pull. Predictable ritual makes reward *timing* certain; variable discoveries (keepsakes, shimmer variants) keep reward *content* uncertain — the exact combination that sustains dopamine without escalation. Player benefit: satisfaction with rhythm, like a drum fill resolving. Business benefit: anticipation beats are where session intent renews; players who rinse one more stain finish one more surface.

### Intrinsic vs. Extrinsic Motivation — Protecting the Clean
The core act is intrinsically rewarding, and the design's job is to *not ruin that*. Rules: no score, no stars, no timer, and no currency counters visible during cleaning; Tips are paid quietly after the reveal (post-hoc, so they read as gratitude, not wage); rewards never scale with speed or efficiency, so optimization pressure cannot colonize the ritual; boosters compress *time*, never replace *touch* (a Foam Bomb pre-foams 20% of stains — the player still rinses and polishes everything). Extrinsic structures (seals, pass tiers, streaks) attach only to *completion*, which the player was doing anyway. Player benefit: after 200 scenes, scrubbing still feels good — the overjustification effect never gets a foothold. Business benefit: intrinsic durability is the retention floor under every KPI in Section 16; games that pay players to play train them to stop when payment thins.

### The Ethical Line
Spotless Stories builds engagement on satisfaction, never compulsion, and commits to specific guardrails: no energy gate on the core loop; no fail states; no countdown timers on real-money offers; no purchase prompts within the reveal sequence or within the first session; interstitials never before minute 20 of lifetime play, never mid-scene, capped and cooled (Section 8); streaks always carry forgiveness; owned content is never taken away; event currency converts instead of expiring; all "limited" claims are literal and logged; spending is paced by design (Client Queue caps daily premium consumption) rather than pushed by design; and a standing "bedtime test" in every design review — *would this feature feel acceptable to a tired person at 10:30 pm?* If no, it ships differently or not at all. We measure success by players who return calm, not players who cannot leave.

## 3. Complete Gameplay Loop

### Stage 1 — Install (store page → first open). Retention job: arrive calm, promise kept.
The store page leads with a 15-second before/after reveal video (no UI, real game audio, captions for sound-off browsing) and the line "Clean a little. Feel a lot better." First open to interactive touch: ≤25 seconds (no forced login, no notification prompt yet, logo cards overlap the load). The player wakes up *inside* June's kitchen with the note already on screen. Time-to-fun target: first surface shimmer at ≤60 seconds from app open; first full reveal at ≤4:00.

### Stage 2 — Tutorial (minutes 1–6). Retention job: teach the ritual by feel, not by text.
One scene, June's kitchen (4 surfaces, starts 14% pre-cleaned by Marisol's crew). A ghost hand demonstrates each tool once; the player repeats; no modal text longer than 6 words ("Hold and glide," "Small circles," "Let the foam work"). Tool belt fills bottom-of-thumb as tools introduce. The keepsake (a recipe tin) is found under grime on surface 3 — curiosity taught by discovery, not by tooltip. Skip logic: returning players with cloud saves bypass entirely; new players cannot skip but the tutorial *is* a real scene, so there is nothing to skip to. Completion target: ≥92%.

### Stage 3 — First Win (minute 4–6). Retention job: imprint the reveal.
The final wipe triggers the full reveal sequence — pull-back, dissolve wave, warm bloom, slider, June's note ("You found her recipe tin. I cried."). The player styles the room (3 decor sets, free choice, no wrong answer), the postcard stamps into the Storybook, and the town map appears for the first time: one house glowing, five silhouetted, the bakery under scaffolding at the street's end. Session 1 ends with 2 Client Cards visibly remaining in the queue.

### Stage 4 — Second Session (same day). Retention job: prove the ritual repeats.
Pulls: the 2 remaining Client Cards (they reset at 5:00 am local, so tonight is their moment); the Okafors' note teased on the map ("Baby comes Friday. Send help."); the Progress Polaroid if scene 2 was left mid-clean. The evening notification asks permission only *after* the first reveal, framed as service ("Want a nudge when your evening queue is ready? One per day, never late at night."). Opt-in target ≥55%. Session 2 typically completes scenes 2–3 and unlocks the Odd Jobs board (2–4 minute micro-scenes: a mailbox, a park bench, a bicycle).

### Stage 5 — Daily Habit (days 3–14, stabilized). Retention job: become the 9–11 pm ritual.
The stabilized evening, minute by minute: 9:41 pm — open on the town, lamplight ambience; collect the daily Chore List (3 gentle tasks, e.g., "Polish 5 surfaces"). 9:43 — play tonight's headline Client Card (8–12 min scene). 9:55 — reveal, style, postcard, maybe share the slider. 9:57 — one Odd Job as a digestif, or flip the album, or stroll the street to revisit styled rooms. 10:01 — "Good night from Bellbrook" lamp-off close. One to three such sessions per day (median 2.1), 15–20 minutes average, streak quietly ticking with Rest Day forgiveness.

### Stage 6 — Long-Term Progression (weeks 2–8). Retention job: turn scenes into a town.
Chapters complete at roughly one per 4–6 days (6 rooms + finale). Brass Keys gate hero finales: Rosa's Bakery reopening (Chapter 3), the aquarium's centerpiece tank (Chapter 5), Walt's lighthouse relit (Chapter 6). Streets finish and the map widens: Maple Row → Harbor Lane → the High Street. The Storybook Pass season (6 weeks, 30 tiers) and the first live events (Deep Clean Weekend monthly; one seasonal festival) layer variety onto the ritual. Specialty grime keeps technique fresh: limescale (Ch 2), rust (Ch 3), mildew (Ch 4), algae (Ch 5), tarnish (Ch 6).

### Stage 7 — Late Game (months 2+). Retention job: depth without treadmill.
Director's Cut scenes (revisit an early room "two years later" — new grime story, same beloved client, unlocked with Gold Seals), full-decor completionism (4th variants per room), town beautification sinks (lampposts, flower boxes, awnings placed on the persistent map), community restorations (the Grand Hotel, cleaned collectively — Section 11), and event-exclusive toolcraft (Haunted Housekeeping's UV lamp returns each October). Perfectionists chase 100% seal coverage per street; Storykeepers follow returning clients' second notes.

### Stage 8 — Endless Play. Retention job: never announce an ending.
Standing weekly cadence forever: 5 new scenes/week minimum (2 story, 2 Sparkle Club exclusives, 1 event/Odd Job wave), monthly Deep Clean Weekend, quarterly narrative event (The Attic model), annual seasonal festivals, and infinite low-cost replayability from Director's Cut + decor re-styling (players may re-style any owned room anytime — the town is a living dollhouse). The content pipeline (Section 9) is sized so the story frontier always sits ahead of the fastest free player.

## 4. Progression System

### Phase definitions
| Phase | Scenes (approx.) | Days (typical) | Player state | What unlocks |
|---|---|---|---|---|
| Beginner | 1–10 | 1–4 | Learning tool feel; story hook set | Odd Jobs (scene 3), Chore List (day 2), decor 4th-variant preview, Evening Ritual streak |
| Intermediate | 11–35 | 5–18 | Ritual stabilized; first finale | Brass Key finales, Storybook Pass, Deep Clean Weekend, Gold Seal hunting, sharing |
| Advanced | 36–80 | 3–8 weeks | Habitual; identity forming ("my town") | Second street, delicate surfaces, specialty grime set, town beautification, community goals |
| Expert | 81+ | Months 2+ | Completionist / curator | Director's Cut, High Street hero finales, Vault (subscribers), full album curation |

### Unlock schedule
| Feature | Gate | Why gated there |
|---|---|---|
| Five-tool ritual | Scene 1 | The product *is* the ritual; no drip-feeding the core feel |
| Decor styling | Scene 1 reveal | Autonomy must be in the first memory |
| Odd Jobs board | Scene 3 | Short-session valve arrives once the full ritual is learned |
| Chore List (daily) | Day 2 | Daily structure only after the loop proves itself |
| Client Queue visible cap (3/day) | Day 2 | Pacing revealed as rhythm, not restriction, after appetite exists |
| Brass Keys + first finale | Chapter 1 complete (~scene 7) | First "hero" moment lands inside week 1 for D7 |
| Storybook Pass | Scene 8 or day 5 (first) | Monetized track only after habit signal |
| Sparkle Club offer | After 3rd reveal, day 2+ | Subscription pitched to demonstrated fit, never to strangers |
| Delicate surfaces (pressure skill) | Scene 22 | New technique arrives as competence plateaus |
| Specialty grime (limescale→soot) | Chapter starts 2–8 | One new material per chapter = pattern cadence |
| Town beautification sinks | Street 1 complete | Tips sink opens when Tips accumulate past decor needs |
| Director's Cut | 10 Gold Seals | Expert layer priced in mastery, not money |

### Difficulty scaling rules
Difficulty in a no-fail game is *texture*, not threat. Scaling levers, in order of introduction: surface count (4 → 9), dirt-layer depth (2 → all 5 layers per surface), specialty grime requiring tool re-passes (rust: scrub → rinse → scrub), delicate surfaces (antiques tolerate only light pressure — over-scrubbing pauses with a gentle "easy does it," never damage), hidden grime (move objects to find it), and water-sensitive zones (power-wash locked; rinse cloth instead). Hero finales combine all active levers at 1.5× scene size. Hard ceiling: no scene exceeds 20 minutes at median skill.

### Reward pacing rules
Cadence of engineered "big moments": surface shimmer every 60–90 s; reveal every 8–12 min; keepsake every scene; Gold Seal opportunity every scene; chapter finale + postcard spread every 4–6 days; street completion every 3–4 weeks; seasonal festival every 6–8 weeks. Rule: no session should end without at least one reveal-grade moment reachable inside 12 minutes — enforced by always keeping one short scene or Odd Job available even when the Client Queue is spent.

### Player skill curve
The trained skill is *touch*: pressure modulation, stroke economy, spray-angle efficiency, and grime literacy (reading which layer a stain is in). Mastery is made visible non-numerically — shimmer quality scales with polish stroke evenness, Gold Seal rate climbs, and veterans finish scenes with visibly fewer redundant passes. The game never scores technique; it *reflects* it, which keeps mastery intrinsic (Section 2) while giving Perfectionists a ceiling to chase.

## 5. Economy Design

Design stance: a calm economy for a calm game — generous faucets, meaningful cosmetic sinks, zero progression paywalls. All values remote-config tunable; launch values below.

### Currency by currency
| Currency | Role | Earn sources | Sinks | Daily earn (engaged F2P) | Pinch point |
|---|---|---|---|---|---|
| **Tips** (soft) | Gratitude economy; decor & cosmetics | Scene completion 90–140; Odd Jobs 25–40; Chore List 60; Weekly Wishlist 300; streak bonuses | 4th decor variants 600; street furniture 300–1,200; tool cosmetic skins 900–2,500; consumable boosters 120–150 | ~420–480 | Day 10–14: wants both a 4th variant (600) and first tool skin (900) — chooses, or watches boutique rotation |
| **Gleam** (hard) | Premium flex; never progression | Chapter finale 40; album milestones 20; achievements 5–15; Storybook Pass; IAP | Extra Client Card 25 (cap 2/day); premium decor sets 80; hero early-open 120; deluxe tool skins 150–300 | ~55–70/week free | Week 3: premium decor set (80) vs. saving for deluxe skin (150) |
| **Energy** | **None — deliberately.** The core loop is uncapped; a bedtime ritual must never tell a tired player "no." Pacing comes from the Client Queue (below), which caps *premium story content*, not play. | — | — | — | — |
| **Client Cards** (tickets) | Daily story pacing; soft scarcity | 3/day at 5:00 am local; roll over to cap 6; Encore Card 1/day via rewarded ad; +25 Gleam (cap 2) | Consumed 1 per story scene | 3 | Evening of a binge day: queue empty → Odd Jobs, events, replays remain (by design) |
| **Brass Keys** | Chapter gradient | 1 per completed story room | Chapter finale needs 6 | ~1 | 5/6 keys — the engineered "come back tomorrow" state |
| **Gold Seals** (special) | Mastery collectible-currency | Spotless completion (100% all surfaces + keepsake + full organize) | Director's Cut scenes 10; gilt album frames 3 | 0–2 | Seal 8–9 of first 10 — Perfectionist's happy hunt |
| **Foam Bombs / Turbo Filters** (boosters) | Time compression, never touch replacement | Chore List (1–2/week); Pass tiers; Tips shop 120–150; Welcome Basket | Consumed per scene (Foam Bomb pre-foams 20% of stains; Turbo Filter +50% vacuum width) | earn ≈ use for F2P | Hero finales — where a booster feels best, never required |
| **Suds** (season/event) | Event festival currency | Event scenes 40–80; event Chore tasks | Event Boutique: themed decor 200–600, tool skins 800, album stickers 100 | event-only | Final festival weekend; leftovers convert to Tips 10:1 — never deleted |

### Daily reward structure (login + play)
| Day slot | Reward | Note |
|---|---|---|
| Daily open | 20 Tips + Chore List refresh | Trivial on purpose; the *queue* is the real daily gift |
| Chore List (3 tasks) | 60 Tips + 1 booster on task 3 (2×/week) | Tasks always completable inside one scene |
| Evening Ritual streak 3 | 100 Tips | |
| Streak 7 | 1 premium decor set trial (7 days) + 30 Gleam | Trial, honestly labeled, converts by taste not trap |
| Streak 14 | Exclusive sponge skin "Old Faithful" | |
| Streak 30 | Golden Polish charge ×3 + gilt frame | The subscriber perk, sampled |

### Weekly reward structure
| Source | Amount | Weekly total (engaged F2P) |
|---|---|---|
| Scene completions (~16 story + 8 Odd Jobs) | ~1,900 Tips | Tips ≈ 3,100 |
| Weekly Wishlist (client-themed meta-missions, 5 tasks) | 300 Tips + 20 Gleam | Gleam ≈ 60 |
| Chapter finale (≈1.2/week) | 48 Gleam avg | Seals ≈ 6–9 |
| Deep Clean Weekend (when live) | +400 Tips, +100 Suds | Boosters ≈ 2–3 |

### Balancing rules
- **Payer : non-payer pace ratio ≤ 1.25 : 1 on story progression.** Money buys comfort (boosters, extra cards, cosmetics), never chapters; the cap of +2 Gleam Client Cards/day is the binding constraint that keeps whales inside the narrative pacing envelope.
- **Booster availability for free users:** earn rate (2–3/week) covers one boosted hero finale per week — boosters stay a treat, not a treadmill.
- **Cosmetic price ladder indexes to earn rate:** an engaged F2P player affords a 4th decor variant ~every 1.5 days, a tool skin ~every 4–6 days — frequent enough for a wardrobe, scarce enough to make choices matter.
- **Subscription sits above the economy, not inside it:** Sparkle Club grants content and finishers (Section 8) but only 60 Gleam/month — it must never feel like a required income stream.
- **Reveal integrity rule:** nothing in the economy can complete a surface for the player. Auto-clean is not sold at any price.

### Anti-inflation and anti-hoarding levers
- Tips sinks scale with tenure: street furniture tiers (300 → 1,200) and seasonal Boutique rotations absorb veteran surpluses; a "Bellbrook Restoration Fund" cosmetic mega-sink (5,000 Tips: fountain in the town square, one per street) retires long-tail balances with a public, visible monument.
- Suds convert (10:1) at event end — no expiry loss, no hoard incentive across events since Boutique stock rotates.
- Client Card rollover cap (6) prevents weekend stockpiles from breaking weekly pacing; Gleam has no earn cap but free faucets are milestone-locked (finite per content frontier), so free Gleam supply tracks content, not time.
- Boutique prices are fixed and public; we commit to never repricing owned-item classes upward (trust guardrail, Section 8).

### Pinch points (engineered, ethical)
1. **Day 10–14 Tips squeeze** (variant vs. skin): resolved by one more evening of play or the 600-Tip weekend Wishlist — designed to be felt, never to wall.
2. **5/6 Brass Keys**: pure anticipation, zero monetization attached (keys are unpurchasable — this pinch exists for retention, and selling it would poison it).
3. **Queue-empty evening**: the moment Sparkle Club is honestly valuable (2 exclusive scenes weekly + Vault) — the upsell surface appears here and only here, one card, dismissible, 24 h cooldown.

### Economy telemetry guardrails
Live dashboards watch: Tips faucet/sink ratio (target 1.10–1.25 weekly; >1.4 for two weeks triggers a new Boutique rotation), Gleam free-earn share of total Gleam spent (target ≥60% — the hard currency must feel earnable), booster attach rate on hero finales (>55% would signal difficulty creep), and Client Card utilization (target 85–95%; <75% means the queue outpaces appetite and story output can slow). Every economy change ships behind a remote-config flag with a 5% holdout cohort for two weeks.

## 6. Level Design Philosophy

### Scene anatomy and the shape of difficulty
A "level" is a scene: 4–9 surfaces, each carrying 2–5 dirt layers from the canonical stack (clutter → loose dirt → bonded stains → residue → dull film). Difficulty is texture and duration, never threat — the curve is a wave, not a ramp: two comfortable scenes, one denser scene, one novelty scene (new grime or surface type), then a chapter finale that combines everything at 1.5× size. Tension comes from richer messes; release comes from Odd Jobs and single-surface "breather" scenes placed directly after finales.

### Banding and target rates
No fail state exists, so we band by *walk-away rate* (mid-scene abandonment) and completion time:
| Band | Scenes (typical) | Surfaces | Time at median skill | Target walk-away | Notes |
|---|---|---|---|---|---|
| Easy | Chapters 1–2 | 4–5 | 6–9 min | <3% | Two grime layers max; generous pre-clean (14%) |
| Medium | Chapters 3–6 | 5–7 | 8–12 min | <6% | Specialty grime; delicate surfaces enter Ch 4 |
| Hard | Chapters 7+ & finales | 7–9 | 12–18 min | <9% | Full layer stacks; hidden grime; water-sensitive zones |
Walk-away above band target for any scene triggers a content review within one week (Section 16 monitors per-surface heatmaps to find the offending stain).

### Pattern cadence: introduce → master → mix
Named patterns are grime materials and surface behaviors, each with its own tool response and sound:
| Pattern | Introduced | Mastered by | Mixed from |
|---|---|---|---|
| Grease (kitchen) | Scene 2 | Scene 6 | Chapter 2 |
| Limescale (bathroom/tile) | Chapter 2 (scene 8) | Scene 12 | Chapter 3 |
| Rust (garden/metal, double scrub pass) | Chapter 3 (scene 15) | Scene 19 | Chapter 4 |
| Mildew (attic/fabric, foam dwell 5 s) | Chapter 4 (scene 22) | Scene 26 | Chapter 5 |
| Delicate surfaces (pressure control) | Scene 22 | Scene 30 | All later finales |
| Algae (aquarium glass, squeegee arcs) | Chapter 5 (scene 29) | Scene 33 | Chapter 6 |
| Tarnish (brass/silver, polish-heavy) | Chapter 6 (scene 36) | Scene 40 | Chapter 7 |
| Wax & gum (storefront floors, scrape) | Chapter 7 (scene 43) | Scene 47 | Chapter 8 |
| Soot (fireplaces/cinema, vacuum-first discipline) | Chapter 8 (scene 50) | Scene 54 | Hero finales |
One new pattern per chapter, mastered across ~4 scenes, then folded into the mix — the ritual stays identical while the material world deepens.

### Breathers, skill-checks, showcases
- **Breathers:** Odd Jobs (one object, 2–4 min) and post-finale single-surface scenes ("Rosa's front step") — palate cleansers that protect the wave shape.
- **Skill-check scenes:** one per chapter, quietly testing the chapter's pattern (the antique radio, scene 24, is pure pressure control). Passing is completing — the check is *felt*, not graded.
- **Showcase scenes:** hero finales (Rosa's Bakery ovens, the lighthouse lamp room, the Marquee Cinema) — oversized, keepsake-rich, scored with the full reveal orchestration, designed to be shared.

### Production at scale
Scenes assemble from a kit: ~40 room shells, ~600 prop set, and the MessMaker authoring tool where designers paint grime masks per layer, tag materials, and set keepsake hides. Validation: an auto-cleaner bot sweeps every mask to verify 100% reachability (no unreachable pixels — the 97% hunt must always be winnable), estimates completion time per band, and flags surfaces whose last-3% dwell exceeds 40 seconds. Every scene then passes one human "feel pass" with audio on and a weekly eyes-closed spot check. Steady-state output: 5 scenes/week from a 5-person content pod (Section 9).

## 7. Retention System

### Daily login and the daily shape
The daily gift is deliberately modest (20 Tips + Chore List refresh) because the real daily draw is structural: 3 fresh Client Cards at 5:00 am, a Chore List completable inside one scene, and the evening notification ritual. We retain with rhythm, not bribes — this audience distrusts casino-shaped calendars.

### Weekly login arc
The week has a shape: Monday seeds the Weekly Wishlist (5 client-themed tasks, e.g., "Bring two nurseries to Spotless"); midweek delivers the 2 Sparkle Club exclusive scenes (Tue/Thu, visible-but-locked to free players as Vault previews — honest temptation); Friday unlocks the weekend Odd Job wave; the first weekend of each month is Deep Clean Weekend. Wishlist completion pays 300 Tips + 20 Gleam and one Storybook sticker — album-adjacent, because the album is the heart.

### Streaks with forgiveness
Evening Ritual streak = days with ≥1 reveal. Rewards at 3 (100 Tips), 7 (decor trial + 30 Gleam), 14 (exclusive skin), 30 (Golden Polish ×3 + gilt frame). Forgiveness: 2 automatic Rest Day tokens/week; a fully broken streak restores to its last milestone (never to zero) — the streak exists to *mark* the habit, not to menace it. Streak UI is a small candle on the town screen, not a flaming number.

### Missions and quests
- **Chore List (daily, 3 tasks):** always completable in one scene ("Polish 5 surfaces," "Find today's keepsake," "Vacuum 40 m of floor"). 60 Tips + periodic booster.
- **Weekly Wishlist (5 tasks):** spans the week's content and gently steers toward new features ("Style one room in Coastal Calm," "Visit the Boutique").
- **Client Requests (narrative micro-quests):** returning clients ask small favors ("June wants a photo of the kitchen in evening light" → replay stroll) — retention dressed as relationship.

### Achievements
~120 at launch, three families: Craft (Spotless streaks, seal counts, technique — "Feather Touch: complete a delicate surface with zero over-pressure pauses"), Care (client stories completed, keepsakes found), Curation (decor sets owned, town furniture placed). Achievements pay 5–15 Gleam and album stickers; no achievement requires spending.

### Collections and the album
The Storybook is the master collection (Section 10): postcards, thank-you notes, keepsakes, seals, stickers. Sub-collections: Keepsake Cabinet (every found object, inspectable in macro), Decor Wardrobe (all owned sets/variants), and Toolrack (skins). Completion states are per-chapter and per-street, each with a visible frame — Collection Psychology gets a bounded, finishable canvas at every zoom level.

### Events cadence
Monthly Deep Clean Weekend (recurring), quarterly narrative event (The Attic model), 4 annual seasonal festivals, plus one community restoration per quarter (Section 11). Full calendar in Section 9. Events always add scenes and cosmetics; they never gate story chapters — a lapsed player returns to zero story debt.

### Season pass — the Storybook Pass
6-week seasons aligned to chapter drops; 30 tiers; free track (Tips, boosters, 1 decor set, stickers) and premium track ($4.99, included in Sparkle Club): 2 exclusive Odd Job chains, 3 premium decor sets, 300 Gleam total, the season's gilt album spread, and a season-exclusive tool skin. Tiers advance by reveals and Wishlist tasks (~15 min/day completes by week 5 — no grind spike in week 6). Unclaimed premium rewards mail to the player at season end; nothing evaporates.

### Limited-time rewards
Event Boutique cosmetics rotate seasonally (returning annually with prior-year stock purchasable — soft FOMO, Section 2); Deep Clean Weekend's "mega-mess" scene pays a one-time commemorative postcard stamp; community restorations mint a contributor plaque on the finished building with the player's chosen town name on it.

### Comeback and re-engagement flows
| Lapse | Trigger | Return experience |
|---|---|---|
| 3 days | Push (if opted) + queue full badge | "Your queue is full — 6 clients waiting, no penalty, no decay." Rest Days auto-applied; streak intact at milestone. |
| 7 days | Push + email (if opted) | A new client note from a *returning* character ("Rosa again — the display case, before Saturday?") + 1 free Foam Bomb. |
| 30 days | Win-back push + store re-engagement creative | "Bellbrook kept every room exactly as you styled it." Return lands on a personalized album flip-through (their own before/afters), then one fresh easy scene; 7-day Sparkle Club re-trial for former trialists. |
Rule: comeback gifts are small and dignity-first — the hook is *their town persisted*, not a bribe pile.

### Push notifications (opt-in, value-first)
Caps: max 1/day, 5/week; quiet hours 10:30 pm–9:00 am local (the evening nudge is scheduled *before* quiet hours at the player's learned time); every category individually toggleable; two ignored notifications of a category auto-pause that category for 14 days.
1. "June's kitchen is one wipe from its reveal — the before/after is waiting for you." *(open scene ≥90%, Zeigarnik)*
2. "Your Client Queue refreshed: Rosa, a dusty piano, and a patio that's seen better days." *(5:00 am reset, sent at learned evening time)*
3. "Deep Clean Weekend is here: one gloriously messy diner, double album progress through Sunday." *(event start, opted-in players only)*
4. "The Okafors hung your postcard in the nursery. Chapter 2 of Harbor Lane just opened." *(chapter unlock, story category)*
5. "Wind-down time? Tonight's ten-minute tidy: the florist's window on High Street." *(sent only to players with ≥5 sessions in the 9–11 pm band)*
6. "Bellbrook kept your rooms exactly as you styled them. A new neighbor moved in next door." *(day-30 win-back)*

### Retention health instrumentation
Each retention system carries its own success metric and a kill criterion: streak (7-day streak attainment ≥30% of WAU; kill the candle UI if streak-anxiety survey score >15%), Chore List (completion ≥70% of DAU), Wishlist (≥45% of WAU complete 3+ tasks), notifications (opt-in ≥55%, per-category open rate ≥12%, opt-out <2%/month — any category below floor gets rewritten, not louder), comeback flows (day-30 win-back reactivation ≥7% of delivered). The weekly retention review reads these against the Section 16 dashboards; a retention feature that players merely *tolerate* is redesigned — tolerated features leak trust, and trust is this title's compounding asset.

## 8. Monetization Plan

Stance: subscription-led calm commerce. This audience pays for serenity and punishes interruption; the plan optimizes lifetime trust. Target revenue mix at month 6: **subscriptions 45–50%, other IAP 25–30%, ads 20–25%** — ads deliberately last.

### Sparkle Club (subscription — the business core)
$5.99/month or $39.99/year (7-day free trial; trial offered after the 3rd reveal, day 2+, never in session 1). Contents: 2 exclusive client scenes weekly (enter the member Vault afterward — join anytime, nothing missed), all tool cosmetic skins while subscribed, No-Ads, unlimited Golden Polish finisher (the luxe reveal pass), Storybook Pass premium track included, 60 Gleam monthly. **Why players buy:** it upgrades the ritual they already love — more stories, prettier finish, zero interruptions; it is a self-care subscription in the same mental account as a meditation app. **Guardrails:** cancel-anytime with full Vault access history retained; no content *removal* on lapse (owned postcards/decor persist); trial requires explicit confirmation with renewal date shown in the player's local timezone; one upsell surface (queue-empty card) with 24 h cooldown. Conversion target: 1.5–3% of MAU paying; trial→paid 35–45%; monthly churn ≤9% with annual mix ≥30% by month 12.

### No-Ads (standalone)
$4.99 one-time: removes interstitials forever (rewarded ads remain available, opt-in by nature). **Psychology:** control purchase — the Unwinder buying certainty that nothing will ever interrupt. **Guardrail:** priced below annoyance, never inflated to push subscription; purchasing No-Ads then subscribing credits $4.99 off the first year.

### Scene packs
$2.99 per themed 5-pack outside the story spine ("Seaside Cottages," "Midnight Diner," "The Conservatory"), playable anytime, album-integrated. **Psychology:** content appetite — buying more of a known pleasure, like a puzzle-book. **Guardrail:** packs never contain story-critical clients; free weekly content continues regardless.

### Tool upgrades (permanent convenience IAP)
Wide-Path Nozzle $1.99 (+35% vacuum width), Foam Cannon $3.99 (foam radius +50%, dwell −1 s), Dual-Head Polisher $2.99 (+30% polish stroke). Time saved ~15–20% per scene, feel unchanged. **Psychology:** craftsperson's pride — better kit for a beloved craft. **Guardrail:** never required by any scene; the bot validates all scenes at base-tool times; upgrades are one-time, no tiers of tiers.

### Gleam ladder
| Pack | Price | Gleam | Note |
|---|---|---|---|
| Pocket | $1.99 | 100 | |
| Kit | $4.99 | 280 | +12% bonus |
| Trolley | $9.99 | 600 | +20% bonus, most popular badge (true, audited monthly) |
| Van | $19.99 | 1,300 | +30% bonus |
| Depot | $49.99 | 3,500 | +40% bonus, purchase confirmation includes monthly spend recap |
**Psychology:** wallet-sized top-ups for cosmetic wants. **Guardrails:** no first-purchase-multiplier bait loops; badges reflect real sales data; spend recap surfaces at $99.99 cumulative in any 30 days (spend-pacing awareness, not a wall).

### Starter offer — the Welcome Basket
$2.99, offered once on day 2+ after the 4th reveal: 200 Gleam + 3 Foam Bombs + "Honey Oak" sponge skin. No countdown timer; it simply remains until purchased or 30 days pass. **Psychology:** commitment ratification — a small yes that marks "this is my game." **Guardrail:** identical value forever; no fake "90% off" framing.

### Bundles and limited offers
Seasonal cosmetic bundles ($4.99–$9.99) tied to festivals (Haunted Housekeeping tool set + decor). Offers are additive-value, never repackaged urgency: shown with full item-by-item price math, minimum 7-day availability, returning annually. **Guardrail:** no personalized price discrimination; no offer targets a player flagged by spend-pacing.

### Storybook Pass (season pass)
$4.99 per 6-week season (full structure in Section 7; premium track included with Sparkle Club). **Psychology:** a commitment device for players already completing weekly Wishlists — paying to enrich a rhythm they keep anyway, anchored by the season's gilt album spread. **Guardrails:** completable at ~15 min/day by week 5 (no final-week grind spike); unclaimed premium rewards mail out at season end; the Pass never contains story chapters or Client Cards — pacing is not for sale.

### Rewarded ads (every placement, with its psychology)
| Placement | Moment | Psychology | Cap |
|---|---|---|---|
| Golden Polish finish | Post-reveal, before album stamp | Peak enhancement — gilding a moment of pride | 1/scene |
| 4th decor variant unlock | Decor picker | Autonomy expansion at the exact moment of choice | 2/day |
| HD wallpaper export | Share screen | Ownership — take the before/after home (watermark-free) | 3/day |
| Encore Client Card | Queue-empty evening | Appetite honored without breaking pacing economy | 1/day |
**Guardrails:** all rewarded placements are player-initiated from a labeled button (never interstitial-disguised); reward always delivers even on ad-load failure (grace grant); total rewarded inventory naturally caps ads/DAU at 2–4 — by design the lowest in our portfolio.

### Interstitials (the restraint, with the math)
Rules: only on the chapter-complete transition screen (roughly every 4–6 days of play), ≥5-minute cooldown from any other ad, never in the first session, never in the first 20 minutes of lifetime play, never mid-scene or inside the reveal sequence, cap 3/day, removed permanently for any payer (any IAP or sub). **LTV justification:** soft-launch cell math (to be re-validated, Section 20): adding 4 interstitials/day to this audience modeled +$0.031 ad ARPDAU but −38% D7 and −44% sub trial starts → net LTV −$0.36/install on a $1.30 base. In a subscription-led model, interruption is the single most expensive revenue source available to us. We buy trust with the inventory we refuse.

### Banner policy
None, anywhere, ever. Banners contradict the invisible-UI art direction, depress session length in wind-down genres, and would cost more subscription trust than their ~$0.004 ARPDAU yield. 

### Offer wall
Declined. Offer walls monetize by exporting attention to grind tasks — the exact opposite of this product's promise. The audience overlap is minimal and the brand risk (scam-adjacent offers at bedtime) is asymmetric.

### Anti-dark-pattern commitments
1. No countdown timers on any real-money purchase, ever.
2. No fake discounts or invented anchor prices; all "was" prices are real and logged.
3. No pay-to-progress: chapters, keys, and seals cannot be bought at any price.
4. No difficulty tuned to sell boosters; the bot validates base-tool completion on every scene.
5. No purchase prompts during cleaning, during the reveal, or in session 1.
6. No loot boxes, no gacha, no paid random outcomes of any kind.
7. Spend-pacing awareness: monthly recap at $99.99+/30 days; purchase cooldown prompt on 3rd IAP in one session.
8. Cancel-anytime subscription with local-time renewal disclosure and one-tap cancellation deep link.
9. Owned content is never removed, re-priced upward, or held hostage on lapse.
10. Kids: the game is rated for teens+ marketing exclusion; no monetization A/B runs on accounts flagged under 18.

### Projected revenue shape
Launch quarter: IAP-heavy (packs + Welcome Basket) while sub base builds. Month 6 steady state: subs 45–50% / IAP 25–30% / ads 20–25%; ARPDAU $0.045–$0.070; payer share 3.5–5% of MAU (including subs); blended D365 LTV $1.10–$1.60 against blended CPI ≤$1.10 with 35–45% organic installs driven by the share engine (Section 11).

## 9. LiveOps Roadmap

### Cadence
- **Weekly (evergreen):** 2 story scenes (chapter drip), 2 Sparkle Club exclusives (Tue/Thu), 1 Odd Job wave (Fri), Weekly Wishlist rotation (Mon), Boutique rotation (Wed).
- **Monthly:** Deep Clean Weekend (first weekend), one new chapter completes, one community restoration beat, one cosmetic bundle.
- **Quarterly:** one narrative event in The Attic format, one community restoration finale, Storybook Pass season turnover (every 6 weeks, so alternating).

### Named events
- **Deep Clean Weekend** (monthly, Fri 5:00 am – Sun midnight): 2× album progress (postcard stamps and Pass tiers), plus one commissioned "mega-mess" scene (a diner, a school gym, a fishing boat) at 2× scale with a commemorative stamp. DAU target +25–35%.
- **The Attic** (quarterly, 10 days): a limited narrative chapter — restoring one family's memory boxes across 5 scenes, each keepsake a story beat (the wedding veil, the projector reel). No purchase required to finish; an epilogue scene sells as a $2.99 pack for those who want more. The emotional flagship; expected highest share rate of the year.
- **Haunted Housekeeping** (Oct 24–31): Halloween festival — cobweb whisk and ectoplasm squeegee (event-only tool voices), glow-in-the-dark reveal grade, the old Bellbrook manor across 6 scenes, Suds Boutique with dusk decor sets.
- **Frostlight Eve** (Dec 12–26): winter festival — shop windows on High Street get condensation art (finger-drawing in fog as a bonus verb), string-light reveal grade, 8 scenes, charity-flavored fiction (the toy drive hall).
- **Blossom & Broom** (Apr 1–14): spring festival — garden patios and greenhouses, pollen as a new loose-dirt voice, seed-packet keepsakes, pastel Boutique.
- **Boardwalk Revival** (Jul 15–28): summer festival — the pier arcade and ice-cream kiosk, salt-crust grime, gull-mess Odd Jobs, sunset reveal grade.
- **Fresh Start** (Jan 1–7): resolution-season mini-event — one "your own apartment" scene (the only second-person scene of the year) + streak head-start token. Quiet by design; January retention, not January revenue.

### Community events
Quarterly community restorations (Section 11): all players' reveals contribute surfaces to a town landmark (the Grand Hotel, the railway station). Progress bar on the town map; finishers' plaque; completion unlocks the landmark as a strollable space with its own postcard.

### Content pipeline
Steady-state need: 5 scenes/week (2 story, 2 club, 1 event/Odd Job wave) + 1 mega-scene/month + festival batches (6–8 scenes, built 6 weeks ahead). The content pod: 2 scene artists, 1 grime/mask designer, 1 narrative writer, 1 level/economy designer, supported by the MessMaker toolchain and the kit library; audio pulls from the palette with ~2 new voices/month from the sound designer. Capacity check: MessMaker targets ≤2.5 person-days per standard scene, ≤6 for hero scenes.

### Example 12-week LiveOps calendar (post-global launch, weeks 1–12)
| Week | Beat | Content | Commercial | Goal |
|---|---|---|---|---|
| 1 | Season 2 Pass opens | Chapter 9 drip ×2, club ×2 | Pass $4.99; festival bundle teaser off | Pass attach 8% of WAU |
| 2 | Deep Clean Weekend | Mega-mess: the school gym | Welcome Basket cohort refresh | DAU +25% wknd |
| 3 | Community: railway station opens | Odd Job wave (station lockers) | — | 40% WAU contribute |
| 4 | Club spotlight | Vault free-preview day (1 scene) | Sparkle Club trial push | Trial starts +30% |
| 5 | The Attic (quarterly) begins | 5 memory-box scenes | Epilogue pack $2.99 | Share rate ≥9% |
| 6 | Attic finale + Pass midpoint | Attic epilogue; catch-up tier week | — | Pass tier-15 ≥60% of holders |
| 7 | Deep Clean Weekend | Mega-mess: the fishing boat | Cosmetic bundle $4.99 | DAU +25% wknd |
| 8 | Chapter 10 finale: the Marquee Cinema | Hero restoration + street complete | — | D7 of new cohort ≥19% |
| 9 | Boutique refresh + Client Requests wave | Returning-client micro-quests ×5 | — | Album opens +15% |
| 10 | Community station finale | Landmark stroll unlock | Station decor bundle | Completion broadcast share |
| 11 | Season 2 Pass closes (mail-out) | Catch-up week; no new mechanics | Annual sub offer surfaced once | Annual mix +2 pts |
| 12 | Season 3 Pass + Chapter 11 street reveal | New street map bloom | Pass $4.99 | Pass renewal ≥70% |

### Future expansion hooks
Each festival's final scene leaves scaffolding on one new building (next quarter's tease); The Attic format is a template for licensed-free anthology stories (the theater troupe, the tugboat family); community landmarks accumulate into a strollable civic district — the long-term promise that Bellbrook never stops growing.

## 10. Meta Game

### The Renovation Storyline
The assigned meta is a client-and-chapter narrative town: rooms belong to clients, clients form chapters, chapters form streets (Maple Row → Harbor Lane → High Street), and streets assemble the town of Bellbrook. It is deliberately *not* a builder: players never place buildings or manage a map economy — the town grows as a *consequence of care*, visualized on a hand-drawn map where each completed room lights its windows and each finale removes scaffolding from a landmark. This is client/narrative-driven scene restoration; the player's fingerprints are decor choices and beautification touches, not construction.

### How the core loop feeds it
Every reveal produces exactly one postcard (before/after + thank-you note + keepsake + seal slot) that binds into the Storybook — one spread per chapter, street index tabs, town frontispiece. Tips (the gratitude currency) buy the 4th decor variants and town furniture; Gold Seals unlock Director's Cut revisits; Brass Keys open hero finales. Nothing in the meta requires play styles beyond the core verb — the meta is the core loop's *memory*.

### Collection and completion structure
Three bounded layers: room (postcard + seal + decor variant owned), chapter (7/7 postcards → gilt spread + client group photo), street (all chapters → town celebration cutscene + street plaque with the player's chosen town motto). Completion states are visible at every zoom, and every layer is finishable — bounded collections retain; infinite ones exhaust (Section 2, Collection Psychology).

### Decor persistence — the town becomes theirs
Each room is styled in 1 of 3 sets (e.g., nursery: Cloud Soft / Meadow / Heirloom), permanent but re-stylable anytime at no cost; a 4th variant per room unlocks via Tips or one rewarded ad. Stroll Mode lets players walk their streets in the warm grade, revisit any room, re-read notes, and photograph vignettes (wallpaper export). Choice + persistence + revisitability converts progress into *ownership* — the single strongest month-3 retention asset this genre has.

### Why it multiplies retention for this audience
The Storykeeper gets serialized narrative; the Perfectionist gets bounded completion; the Unwinder gets ambient warmth (the town screen is the app's resting face — every launch shows their accumulated care). Album flip-throughs and strolls add ~2–3 low-cost minutes per session and are the top correlate of Sparkle Club conversion in our model: people subscribe to places they feel at home.

### Optionality
A player who only wants to scrub can ignore every meta surface: notes auto-collapse after 8 seconds, decor picker has a "surprise me" button, the album never gates anything, and Client Cards flow regardless. The meta is a gift wrapper, never a toll booth.

## 11. Social Features

Genre truth: this audience shares outward far more than it competes inward. Social design is therefore broadcast-first, comparison-last.

### The share engine (launch)
The reveal's before/after slider screen carries a quiet share button: exports a 9:16 vertical clip (slider sweep + reveal wave + ambient audio, no UI, subtle "Spotless Stories" end-card) or a still diptych, plus the HD wallpaper rewarded option. Target: ≥8% of reveals shared by month 3; shared clips are our primary organic channel (35–45% organic install mix) because the before/after is natively viral content this audience already consumes.

### Postcards from Bellbrook (launch)
Opt-in weekly gallery: players submit one postcard; the game features 20 (curated, anonymous-by-default, first-name-optional). Being featured mints a "Postmarked" album sticker. Zero comments, zero rankings — a gallery, not an arena.

### Friends and visiting (launch +1 month)
Friend codes → visit each other's Bellbrook in Stroll Mode, leave one of 6 preset warm reactions per room ("This nursery is so calm"). No item economy between players (anti-spam, anti-pressure). Style Twins: after styling a room, see the anonymized split of the 3 decor choices worldwide ("41% chose Heirloom") — gentle belonging, no leaderboard.

### Community restorations (launch +1 quarter)
The collective landmark projects (Sections 9–10): every player's completed surfaces add bricks to the progress bar. Contribution is automatic from normal play — no grind duty. Finisher broadcast: the landmark's lights-on moment plays for everyone at the same weekend, a shared civic peak.

### Leaderboards, guilds, ghosts — deliberately minimal
No speed or score leaderboards ever (speed pressure is toxic to the core promise). No guilds at launch; evaluate "Cleaning Circles" (5-person friend groups sharing a weekly Wishlist and a group album page) for phase 2 only if friend-visit adoption >20% of WAU. Asynchronous "ghost" comparison appears only as Style Twins percentages. Competitive surface area is a churn risk in a sanctuary product; we add connection, not contest.

## 12. Visual Direction

### Art style
Stylized-realistic warmth: believable rooms with softly exaggerated proportions and hand-painted texture detail — think the tactile coziness of a high-end animated film's production design, the material honesty of a well-lit documentary close-up, and the propped, lived-in sets of a Sunday-morning renovation show. Grime tech is the star: dirt lives in layered masks with wet-specular response (foam glistens, rinse water sheets, polish raises a soft clearcoat), so cleaning reads as *material change*, not decal removal.

### Camera
Portrait, mostly fixed per surface with slow push-ins as a surface nears 100%; pinch-zoom to macro for detail work (and for the polish glamour shots); the reveal executes the game's only big move — a 1.8 s pull-back to the full room. Depth of field is soft and constant (f/2.8 feel), focus breathing on zoom for lens warmth.

### Lighting and color
Two-grade system is the emotional engine: pre-clean is cool and desaturated (slate #5C6B73, ash #8A97A0, dim #4A5459, flat overcast key); post-clean blooms warm (golden-hour #F4C978, cream #FFE8C2, terracotta #E58F65, honeyed key light with dust-mote shafts). Foam and suds family: #F7FAFC with iridescent rim. UI ink #2E3538 on paper #FAF6EF; accent teal #3AA6A0 (buttons, meters); seal gold #C9A227. The grade crossfades *locally* as each surface completes — the room literally warms under the player's hands, then fully blooms at the reveal.

### Animation principles
Everything eases, nothing snaps: 200–300 ms ease-out on UI, 120 ms on touch feedback. Cloth-soft secondary motion on curtains and plants after power-wash passes. Object organize-snaps use a 3-frame anticipation squash so tidying feels placed, not teleported. No screen shake anywhere — this game's "juice" is bloom, particles, and sound, never violence.

### Particles and juice policy
Restraint as identity: dust motes on vacuum lift, foam bloom on scrub, droplet spray with 2-bounce physics on rinse, a single glint-sweep on polish, petal/sparkle burst (28 particles, 0.7 s) on surface complete, and the reveal's dissolve wave (the one maximal moment). Cap: never more than one particle system's worth of celebration outside the reveal — scarcity keeps the reveal supreme.

### Feedback hierarchy (what every touch communicates in <100 ms)
1. Contact (tool touches surface): audio onset + haptic tick <30 ms.
2. Effect (is it working?): mask erosion visible <50 ms; tool voice pitch confirms material.
3. Progress (how much left?): meter fades in at thumb-lift, warms past 80%.
4. Completion: chime + shimmer + local grade warm-up, 600 ms, unmissable eyes-closed.

### Engineered satisfying moments (the canon)
1. The final-wipe auto-reveal (pull-back, dissolve wave, warm bloom, slider).
2. First squeak on a fully clean pane of glass.
3. Foam sheet sliding off tile under the rinse cone in one piece.
4. The vacuum's pitch climbing as it swallows a dense dust patch, then the empty-floor purr.
5. Macro polish glint racing along a chrome bumper edge.
6. The organize-snap flurry when the last shelf's objects settle home.
7. Gold Seal stamp thunking onto the postcard with embossed deformation.
8. Street lights-on: a finished chapter's windows glowing up the map one by one.

### UI style and UX principles
Paper, ink, and brass: the interface is the client's clipboard — handwritten notes, index tabs, stamps. During cleaning the UI evaporates entirely (meters on-touch only); all persistent chrome lives in the bottom 60% thumb zone. One typeface family (humanist sans + handwritten accent), 4 pt spacing grid, minimum touch target 48 dp. Rule: if a screen would look wrong printed on paper, it is over-designed.

## 13. Audio Design

Audio is a first-class citizen: the game must feel complete with eyes closed. A standing QA gate — the weekly **eyes-closed test** — requires testers to identify tool, material, and completion state by ear alone at ≥80% accuracy before any build ships.

### The ASMR palette (multi-layer tactile design)
| Tool | Layers (simultaneous stems) | Signature behavior |
|---|---|---|
| Declutter | paper crinkle, soft item thunk, bin rustle | thunk pitch varies by object mass |
| Vacuum | motor purr (base), intake whoosh, debris rattle, pitch-shift bend | purr rises ~4 semitones with intake density; empty-floor purr = "done" tell |
| Scrub + foam | bristle friction (velocity-mapped), foam hiss (granular), bubble pops | friction brightens as grime thins; hiss decays as foam sets |
| Rinse / power-wash | spray cone (pressure-mapped), splatter-on-grime vs trickle-on-clean, gutter runoff | the splatter→trickle crossfade is the audible progress bar |
| Polish / organize | silk wipe, clearcoat squeak (clean-only), snap-home ticks | squeak is *earned* — it physically cannot play on a dirty surface |
Every stem records at 96 kHz with three intensity takes; runtime granular assembly prevents loop fatigue (no exact repeat within 45 s).

### Binaural and spatial options
Headphone mode (auto-detected, confirmable): HRTF-panned tool position under the thumb, room-correct early reflections (tile vs attic wood vs open patio), rain-on-window ambience layers. A "Binaural Renders" toggle enables dummy-head-style close-mic intimacy for maximum ASMR effect. Speaker mode ships a separate mix (mid-forward, de-essed, no sub-80 Hz reliance) so cheap phone speakers still feel plush.

### Music strategy
Cleaning itself is music-free by default — the tools are the orchestra. Optional lo-fi bed ("Radio Bellbrook," 3 stations: Piano Rain, Tape Loops, Café) ducked −14 dB under tool audio for players who want it. Menus and town screen carry a warm ambient theme (felt piano + vinyl crackle) that gains one instrument layer per completed street — progression you can hear.

### Reward sounds and variable tiering
Micro (surface complete): two-note chime, 6 melodic variants rotated. Meso (keepsake found): music-box arpeggio unique per keepsake family. Macro (reveal): the only full-mix moment — riser breath (0.4 s hold), dissolve wash, warm chord bloom, then *silence with room tone* under the slider (the exhale). Golden Polish variant adds a glass-harmonic shimmer. Gold Seal: embossed thunk + paper settle. Variability lives in orchestration, never loudness — reward audio is capped at −6 LUFS short-term below pain thresholds; nothing in this game is ever shrill.

### Failure and friction sounds
There are no failure states, so there are no failure sounds — only *guidance*: over-pressure on delicate surfaces triggers a soft felt "mmp" and haptic cushion (never a buzzer); Sparkle Sense is a single glass ping. The audio vocabulary contains zero punishment phonemes (no descending sad trombones, no error honks).

### Session emotional arc (audio shapes the Peak-End)
Minutes 0–1: door note rustle, room tone establishes (cool, slightly hollow). Minutes 1–10: the working middle — dense, intimate tool audio, ambience gradually warming (reverb tightens as clutter clears — the room audibly "heals"). Final surface: stems thin out, anticipation riser arms on the last 5%. The reveal: full bloom, then the engineered silence. Session close after 9 pm: the lamp-off click and a single cricket — the game says goodnight.

### Mix policy
Sound-off players lose nothing functional: every audio tell has a visual and haptic twin (squeak = glint; pitch-rise = meter warmth; chime = shimmer). Haptics follow the audio transient map at three intensity settings plus off. A "Sensitive Hearing" preset (misophonia-safe) substitutes squelch-adjacent and mouthy textures with felt and paper equivalents and applies a 6 kHz shelf −4 dB — calm must be available to every nervous system.

## 14. UX Design

### Menu map
```
Town of Bellbrook (home)
├── Client Queue (3 cards + Encore)        ├── Storybook (album)
│     └── Scene → Reveal → Decor → Postcard│     ├── Chapters / Streets
├── Odd Jobs board                          │     ├── Keepsake Cabinet
├── Stroll Mode (visit styled rooms)        │     └── Postcards from Bellbrook
├── Boutique (Tips/Gleam cosmetics)         ├── Storybook Pass
├── Sparkle Club (one tab, honest)          ├── Chore List / Wishlist
└── Settings (audio, haptics, access.)      └── Events banner (max 1)
```
Depth rule: any playable thing is ≤2 taps from launch; the default launch lands on the town with tonight's top Client Card already breathing (subtle scale pulse, 1.03×).

### Navigation model (one-thumb reach)
All interactive chrome lives in the bottom 60% of the screen; the tool belt is a bottom arc within thumb sweep; surface selection via tap on the scene (upper area) is target-forgiving (48 dp minimum, magnetized). Two-finger scrub is supported for players who like vigor, never required. Back gestures always safe: leaving a scene autosaves to the exact stroke.

### Tutorial flow (screen-by-screen)
1. Cold open: June's door, the note (8 s, tap-through).
2. Kitchen survey pan; one surface glows; ghost hand demonstrates Declutter; player repeats (2 taps).
3. Vacuum hands-on: "Hold and glide." Meter introduced on thumb-lift.
4. Scrub + foam: "Small circles." Foam dwell shown by the bubbles themselves ("Let the foam work" appears only if the player rinses early).
5. Rinse cone, then Polish: first squeak, first organize-snap.
6. Surface 2–4 free play (ghost hand retires; Sparkle Sense demonstrated once at 97%).
7. Keepsake discovery (recipe tin) → final wipe → full reveal → decor choice → postcard stamp → town map reveal.
Show-don't-tell budget: ≤6 words per prompt, zero modal walls; time-to-first-win ≤6:00; tutorial completion target ≥92%. Returning cloud-save players skip to the town.

### Accessibility
- Colorblind-safe grime cues: dirt masks differ in luminance and texture, never hue alone; a "High Contrast Grime" toggle adds pattern overlays per layer.
- Haptics: three intensities + off; all haptic tells have audio/visual twins.
- Font scaling to 135% without layout breaks; dyslexia-friendly alternate face for notes.
- Reduced Motion: replaces the reveal pull-back with a crossfade, halves particles, kills parallax; the game remains fully playable and satisfying.
- Sensitive Hearing preset (Section 13); left/right audio balance slider; mono option.
- One-hand mode confirmed for both thumbs (mirrored tool arc for left-handed players).
- No flashing above 3 Hz anywhere; reveal bloom is luminance-ramped, not strobed.

### Short-session and long-session support
Short: an Odd Job is a complete satisfying unit in <3 minutes (note → clean → mini-reveal → stamp); mid-scene exit always yields the Progress Polaroid, so even 90 seconds leaves a memento. Long: no fatigue walls anywhere — multi-scene evenings flow queue → Odd Jobs → stroll → album; thermal and battery governors (Section 15) keep 40-minute sessions cool; the only "stop" signal we ever send is the gentle 11:30 pm lamp-dim of the town screen (a wellness cue, dismissible, never a lockout).

### Offline support
Fully playable offline: the next 5 queued scenes and all owned content pre-cache; reveals, postcards, decor, Tips, and streaks accrue locally. Sync on reconnect merges append-only ledgers (postcards, currency deltas) automatically. Requires connection: purchases, rewarded ads (button hides offline rather than erroring), Sparkle Club weekly drops, community/gallery features. Conflict rules in Section 15; the player-facing promise is absolute: offline play never loses a stroke.

## 15. Technical Scope

### Engine and rationale
Unity 6 LTS with URP. Rationale: the dirt-mask pipeline needs custom shaders and GPU texture ops (trivial in Unity's render graph), FMOD integration for granular ASMR audio is mature, Addressables handles the streamed-scene content model, and the team hiring pool is deepest. Alternatives considered: Unreal (overkill render feature set, heavier APK, weaker 2D-adjacent tooling) and Godot (attractive licensing, but FMOD/haptics/LiveOps plugin maturity adds risk we do not need). Decision locked for production.

### The grime tech (core innovation)
Each surface carries RGBA-packed mask textures (one channel per dirt layer: loose / bonded / residue / film; clutter is object-based), default 1024², hero surfaces 2048². Tools stamp SDF brushes into masks on the GPU (async compute, zero readback in the hot path); completion percentage integrates via mip-chain reduction at 4 Hz. Wet-specular response comes from a moisture channel that decays over 6 s. Budget: ≤6 active mask surfaces resident; ≤14 MB mask memory per scene.

### Client architecture and data models
Standard service-locator client, deterministic scene state. Key models: `PlayerProfile` (id, settings, sub state), `SceneRecord` (scene_id, per-surface mask deltas as stroke journal, pct, keepsake, seal, decor_id, duration), `Postcard` (scene_id, before/after render refs, note_id, stickers), `TownState` (street/chapter completion, furniture placements), `WalletLedger` (append-only currency transactions), `QueueState` (cards, rollover, resets), `PassState`, `EventState`. Scene saves store the stroke journal compressed (~40 KB typical) so resume reproduces the exact mask.

### Cloud save and conflict resolution
Silent account (device key) at first launch; optional Apple/Google/email link at first reveal (85%+ link target by day 7). Save = profile snapshot + append-only ledgers, versioned per field-group with vector clocks. Conflicts: ledgers merge by union (currency/postcards can only grow); scalar conflicts (decor_id, settings) resolve last-writer-wins with a one-time, plain-language prompt only when both devices changed the *same room's* decor within 24 h. Mid-scene journals are device-local until scene completion (a half-cleaned kitchen never conflicts).

### Analytics, config, and LiveOps tooling
Stack: Adjust (attribution), Amplitude (product analytics), BigQuery warehouse with dbt models, Crashlytics + Sentry. Remote config + feature flags via Firebase RC with a staged rollout harness (1% → 10% → 50% → 100%) and the 5% economy holdout. LiveOps runs on "Clipboard," our internal CMS: scene/event scheduling, notification copy management with per-locale review, Boutique rotation, and pass/season definitions — all data-driven, no client release needed for calendar operations. Content ships via Addressables CDN (scene bundles 6–12 MB).

### Performance targets
| Target | Value |
|---|---|
| Min spec | Android 8.0, 3 GB RAM, Adreno 610 class / iPhone 8 |
| Frame rate | 60 fps on 2019+ mid-tier; 30 fps floor on min spec (never below during scrub) |
| Touch-to-effect latency | <50 ms audio/visual on 60 fps devices |
| Initial download | ≤140 MB (first chapter + palette included); scenes stream thereafter |
| Cold start → town | ≤8 s min spec, ≤4 s mid-tier; town → scene ≤3 s |
| Battery/thermal | ≤8% battery per 20-min session; thermal governor steps 60→30 fps and halves particle budget before any device gets warm in hand (bedtime product: a hot phone breaks the fiction) |

### Team estimate
Core 17 at launch: 4 engineers (client 3, tools/backend 1), 5 content pod (Section 9), 1 tech artist (shaders/VFX), 1 sound designer, 1 UI/UX, 1 product designer/director, 1 producer, 1 data analyst, 1 QA lead (+outsourced device lab), 1 marketing artist. Central services: UA, community, localization (8 languages), payments/legal.

## 16. Analytics Plan

### Event taxonomy (snake_case; core set)
| Event | Key parameters |
|---|---|
| `session_start` / `session_end` | source, hour_local, session_len_s, end_state (reveal/mid_scene/menu) |
| `scene_start` | scene_id, chapter_id, client_id, source (queue/odd_job/event/pack/club) |
| `surface_complete` | scene_id, surface_idx, duration_s, strokes, sparkle_sense_used |
| `scene_complete` | scene_id, duration_s, pct_seal (spotless bool), keepsake_found, walk_away=false |
| `scene_abandon` | scene_id, pct_at_exit, surface_idx, duration_s |
| `reveal_shown` | scene_id, slider_drag_count, dwell_s |
| `share_export` | scene_id, format (clip/diptych/wallpaper) |
| `decor_selected` | scene_id, set_id, variant, changed_later bool |
| `album_open` / `stroll_start` | entry_point, dwell_s |
| `queue_state` | cards_remaining, rollover_count, encore_used |
| `rv_offer_shown` / `rv_complete` | placement, scene_id |
| `interstitial_shown` | placement=chapter_break, session_idx |
| `iap_purchase` | sku, price_usd, first_purchase bool |
| `sub_trial_start` / `sub_convert` / `sub_churn` | plan (monthly/annual), source_surface |
| `streak_tick` / `streak_milestone` | day_count, rest_day_used |
| `event_scene_start` | event_id, scene_id |
| `notif_sent` / `notif_open` | category, copy_id, hour_local |

### Funnels
1. **Install → habit:** install → tutorial steps 1–7 → `first_reveal` (≤4 min target) → decor → session 2 same day → D1. Alert on any step <90% of baseline.
2. **Scene funnel:** scene_start → each surface_complete → scene_complete → reveal dwell → share/wallpaper. Per-surface heatmaps localize any stain that stalls players (>40 s last-3% dwell = content bug).
3. **Monetization funnel:** reveal count → club surface views → trial start → trial day-3 activity → conversion → month-2 renewal; parallel IAP funnel from boutique_view → sku_view → purchase.

### KPI targets (genre: long-session zen simulation)
| KPI | Target band | Notes |
|---|---|---|
| Tutorial completion | ≥92% | to first reveal |
| Time to first reveal | ≤4:00 median | from first touch |
| D1 / D7 / D30 | 45–50% / 18–22% / 8–11% | wind-down habit genre norms |
| Avg session length | 15–20 min | longest in portfolio, by design |
| Sessions/day | 1–3 (median 2.1) | strong 9–11 pm peak (≥35% of sessions) |
| Scene completion rate | ≥85% | abandoned ≠ failed; see walk-away bands |
| Ads per DAU | 2–4 | rewarded-dominant; interstitial ≤0.4/DAU |
| RV engagement | ≥65% of offers shown | placements are genuinely wanted or they get cut |
| Share rate | ≥8% of reveals | organic engine health |
| Sub trial starts | 4–6% of MAU | trial→paid 35–45% |
| Paying (incl. subs) | 3.5–5% of MAU; subs 1.5–3% | the business core |
| ARPDAU | $0.045–$0.070 | month 6 steady state |
| Crash-free sessions | ≥99.6% | calm dies on crashes |

### Difficulty and drop-off monitoring
Weekly automated report: walk-away rate per scene vs band target, per-surface duration outliers, Sparkle Sense fire rate (>2/scene average flags a findability problem), delicate-surface over-pressure pause counts, and booster attach anomalies. Any scene breaching band targets two weeks running is queued for mask retouch — content, not difficulty knobs, is our tuning surface.

### Cohort and LTV methodology
Weekly install cohorts tracked to D180; LTV = Σ(retention curve × ARPDAU components) with subscriptions modeled separately via survival analysis (monthly churn, annual mix) and ads via placement-level eCPM. Payback gates at D90/D180 per channel; creative-level CPI vs D7 quality reviewed weekly (a cheap install that never reaches a reveal is not cheap). The 5% economy holdout cohort provides the counterfactual for all monetization changes.

## 17. A/B Testing Ideas

All tests run ≥2 weeks on ≥50k users/arm (retention tests) with the Section 16 guardrails; no test targets minors; no test runs on the reveal's integrity (sanctity flag is exempt from experimentation).

1. **Endowed pre-clean depth.** If we start scenes 15% pre-cleaned vs 8%, D1 rises ≥2 pts because momentum is felt in minute one (Endowed Progress). Guardrails: scene completion time ≥6 min median; Spotless rate stable.
2. **First interstitial timing.** If the first chapter-break interstitial moves from chapter 1 to chapter 2, D7 rises ≥1.5 pts and LTV is net-positive despite −0.2 ads/DAU (trust compounding). Guardrails: ad ARPDAU −10% max; sub trial starts must not fall.
3. **Reveal slider agency.** If the before/after slider requires a player drag (vs auto-sweep), share rate rises ≥15% because self-produced motion feels authored (ownership). Guardrail: reveal dwell time not below 6 s median.
4. **Sparkle Club trial length.** If trial is 7 days vs 3, trial→paid rises ≥5 pts because two weekly drops land in-window (value proof). Guardrails: trial-start rate stable; refund rate <1.5%.
5. **Queue size.** If Client Cards are 4/day vs 3, sessions/day +0.3 but story burn accelerates 33%; ship only if D30 holds ±0.5 pt and content pipeline margin ≥3 weeks. Guardrails: club conversion (scarcity value) −10% max.
6. **Golden Polish placement.** If the RV offer appears after the postcard stamp (vs before), RV completion +10% and satisfaction survey holds, because the peak is never gated by a choice (Peak-End protection). Guardrail: share rate stable.
7. **Tutorial tool drip.** If tools 4–5 unlock in scene 2 (vs all five in scene 1), time-to-first-reveal −60 s and D1 +1 pt (faster first peak). Guardrails: D7 stable (ritual completeness), tutorial completion ≥92%.
8. **Chore List size.** If daily chores are 3 vs 5, completion rate +20 pts and DAU stable — smaller lists finish and finishing retains (Completion Bias). Guardrail: session length −5% max.
9. **Scene pack price.** If packs price at $3.99 vs $2.99, revenue/buyer +18% with take-rate −20%; pick the LTV-positive arm per geo. Guardrails: refund rate, club conversion unaffected.
10. **Evening notification voice.** If copy leads with the client's words (vs task state), open rate +15% because story outperforms duty at 8:45 pm. Guardrails: opt-out rate <2%/month; next-day session length stable.
11. **Streak visual weight.** If the streak candle is smaller and milestone-only (vs daily number), streak-anxiety survey −5 pts with attainment stable — calm streaks retain this audience better. Guardrail: 7-day streak attainment −2 pts max.
12. **Wallpaper watermark.** If free wallpaper exports carry a corner wordmark (RV removes it), organic installs +8% from shared wallpapers. Guardrails: share rate stable; RV placement rating (in-app survey) ≥4.2/5.
13. **Deep Clean Weekend multiplier.** If album progress runs 3× vs 2× during Deep Clean Weekend, weekend DAU rises +5% but weekday progress may feel devalued; ship the higher multiplier only if week-after album engagement holds (reward contrast vs baseline erosion). Guardrails: Pass tier pacing intact; post-event D7 stable; weekday reveals/DAU −3% max.

## 18. Expansion Ideas

### Next 3 months (post-global)
1. **Director's Cut wave 2** — "two years later" revisits for Chapters 1–3 clients with new grime stories and follow-up notes; near-zero art cost, high Storykeeper value.
2. **Cleaning Circles pilot** — 5-friend groups with a shared weekly Wishlist and a group album page, gated on friend-visit adoption >20% WAU.
3. **Radio Bellbrook expansion** — two more lo-fi stations and a rain-intensity slider; cheap, deeply on-brand, sells the headphone habit.
4. **Pet mess micro-pack** — clients' pets add hair drifts and paw prints (new vacuum voice); $2.99 pack plus free intro scene.
5. **Photo Mode Plus** — framing tools, time-of-day relight in Stroll Mode, seasonal frames; feeds the share engine.

### 3–6 months
6. **The Workshop Van** — a customizable mobile HQ interior the player cleans once and decorates forever; the van appears parked in every scene's establishing shot (identity, not economy).
7. **Anthology events** — The Attic format serialized: "The Tugboat," "The Wedding Dress," quarterly 5-scene emotional arcs with epilogue packs.
8. **Duet Scenes** — optional co-op where a friend cleans the same room's other surfaces asynchronously; both appear on the postcard ("Restored with Maya").
9. **New grime physics: liquids** — spill sheets that flow before mopping (new tool: the wide mop, sixth voice), introduced via a flooded-basement chapter.
10. **Sensory Studio** — player-tunable ASMR mixer presets (more foam hiss, softer squeak) with shareable preset codes; the audio-first audience becomes co-designers.

### 6–12 months
11. **Second town: Aldergrove** — a mountain town arc with wood, stone, and snow materials; ships as Chapters 13+ with its own storybook volume.
12. **Seasonal town weather** — Bellbrook's map and Stroll Mode reflect real seasons; winter rooms get fireplace scenes (soot pattern reuse).
13. **Client career paths** — recurring clients whose lives progress across years of content (Rosa's bakery franchises; the Okafors' toddler's playroom) — the narrative long game.
14. **Tablet & TV cast mode** — landscape strolls and album slideshows on big screens for the wind-down couch context; no gameplay port needed.
15. **Ethical gifting** — send a friend a scene pack or one month of Sparkle Club from inside the app; gifting is the only "viral" purchase mechanic we will ever add.

## 19. Risks

| Risk | Why it could kill the game | Early-warning metric | Prevention / mitigation |
|---|---|---|---|
| Sensory habituation (the scrub stops feeling good) | The core reward is physiological; tolerance = churn no economy can fix | Session length −15% by week 4 within-cohort; RV/polish engagement falling | Granular audio variance (no repeat <45 s), one new grime voice per chapter, festival tool variants, Sensory Studio roadmap |
| Last-percent frustration | The 97→100 hunt flipping from delicious to hateful poisons the reveal | Sparkle Sense fires >2/scene; last-3% dwell >40 s; abandon at ≥95% | Bot reachability validation on every mask, edge-glint at 95%, Sparkle Sense tuning, mask retouch SLA of one week |
| Content treadmill economics | Handcrafted scenes at 5/week could outrun team or quality | Pipeline margin <3 weeks of banked scenes; scene cost >3 person-days | Kit + MessMaker productivity, Director's Cut reuse, Odd Job procedural assembly, club scene cadence flex (2→1/week contingency, disclosed) |
| Ad fatigue / ad-load temptation | This audience churns instantly on ad spam; even rewarded-ad overexposure erodes the calm brand, and internal revenue pressure to add interstitials would trade the moat for pennies | RV offer dismiss rate >40%; ads/DAU trending above 4; any roadmap item raising interstitial frequency | Governance: ad-frequency changes require the Section 8 LTV re-run plus product director and studio head sign-off; per-placement RV rating surveys; the No-Ads/subscription covenant published to players |
| Economy imbalance (Tips inflation, booster creep) | Veteran surpluses make cosmetics trivial and choices meaningless; booster over-supply hollows out the ritual's hand-feel | Faucet/sink ratio >1.4 for two weeks; median veteran balance >5,000 Tips; booster attach >55% on finales | Boutique rotations and Restoration Fund mega-sinks; 5% economy holdout cohort on every change; quarterly economy review against the Section 5 telemetry guardrails |
| Audio reality on speakers | Binaural design failing on cheap speakers makes the moat inaudible for ~40% of players | Speaker-mode players' D7 gap >4 pts vs headphone users | Dedicated speaker mix, haptic reinforcement, headphone-moment marketing ("best with headphones" at first launch, once) |
| Thermal/battery on long sessions | A warm phone at bedtime contradicts the product promise | Session-end thermal state telemetry; battery complaints in reviews | Thermal governor (60→30 fps + particle halving), 4 Hz completion integration, capped post-processing on min spec |
| Difficulty spike via delicate surfaces | Pressure-control mechanics could frustrate the Unwinder majority | Walk-away >6% on delicate scenes; over-pressure pauses >5/scene | Wide tolerance band at introduction, optional "Steady Hands" assist (auto-caps pressure), delicate density capped at 2 surfaces/scene |
| UA cost and creative fatigue | Before/after creatives are copyable; CPI inflation could break the model at $1.10 targets | CPI +25% over 4 weeks; CTR decay on top 5 creatives | UGC-style creative pipeline from real player reveals (with consent), share-engine organic mix 35–45%, festival beats as creative refresh, ASMR audio-led ad formats |
| Subscription value doubt | Two weekly scenes missed = perceived dead weight = churn spike | Club scene play rate <60% of subscribers; churn >9%/mo | Vault (nothing missed), churn-save flow offering pause (1–3 months) instead of cancel, quarterly club-exclusive festival scene, annual plan incentives |
| Market copycats | A fast-follow with louder monetization could saturate store shelf space | Category tracker: new cleaning-sim launches, their D7/ranks | Moat = audio craft + narrative attachment + trust brand; accelerate anthology events (hard to copy), own "the calm one" positioning in all marketing |

## 20. Production Roadmap

| Phase | Duration | Team | Goals | Exit criteria |
|---|---|---|---|---|
| Pre-production | 6 weeks | 6 | Grime-mask tech spike, audio palette proof, narrative bible v1, economy model v1 | Mask erase at 60 fps on min spec; 5-tool audio prototype passes internal eyes-closed test; greenlight review |
| Prototype | 8 weeks | 8 | One full scene (June's kitchen) with reveal, decor, postcard; haptics v1 | 30-person lab: ≥80% complete the scene, ≥60% "felt calming" top-2-box; reveal share intent ≥25%; eyes-closed gate ≥80% |
| Vertical slice | 10 weeks | 12 | Chapter 1 (7 scenes) ship-quality; queue, album, streak; Sparkle Club flow; analytics core | Slice D1 proxy (invite cohort) ≥42%; TTFR ≤4:30; crash-free ≥99%; club trial UX approved by payments/legal |
| Alpha | 12 weeks | 15 | Chapters 1–5, Odd Jobs, Pass v1, Boutique, events framework, cloud save | Content-complete systems; economy sim balanced (faucet/sink 1.1–1.25); bot validation on all 40+ scenes; internal D7 proxy ≥18% |
| Beta / tech launch | 8 weeks | 16 | Chapters 1–8, localization (8 langs), device matrix, LiveOps CMS live, store assets | Crash-free ≥99.5% across matrix; load/battery targets met; notification & quiet-hours QA; soft-launch build candidate |
| Soft launch | 12 weeks | 17 | PH + NZ (retention read, weeks 1–5), then + CA, AU, Nordics (monetization read, weeks 6–12); 3 KPI gate reviews | See gates below |
| Global launch | 2 weeks ramp | 17 + central UA | Staged rollout 10→50→100%, featuring pitch ("calm," accessibility, audio craft), creator seeding (ASMR/cleaning niches) | Stability ≥99.6%; UA payback model confirmed at scale spend |
| Post-launch LiveOps | ongoing | 17 core | Section 9 cadence; quarterly anthology; expansion roadmap (Section 18) | Monthly business review vs KPI bands |

### Soft-launch KPI gates (kill / iterate / scale)
| Gate | Kill (after 3 documented iterations) | Iterate | Scale |
|---|---|---|---|
| D1 | <35% | 35–44% | ≥45% |
| D7 | <11% | 11–17% | ≥18% |
| D30 | <5% | 5–7% | ≥8% |
| Avg session | <9 min | 9–14 min | ≥15 min |
| Sub trial starts | <2% of MAU | 2–4% | ≥4% |
| Paid conversion (incl. subs) | <1% of MAU | 1–1.4% | ≥1.5% subs core |
| CPI (blended test geos) | >$2.20 sustained | $1.10–$2.20 | ≤$1.10 or organic ≥35% |
| Projected D365 ROAS | <70% | 70–115% | ≥120% |
Gate reviews at soft-launch weeks 5, 9, 12 with pre-registered decisions; the reveal-sanctity and ad-restraint covenants are exempt from "iterate" scope — we fix retention with content and feel, never by breaking the promise.

### Total
Approximately 58 weeks from pre-production to global launch (~13.5 months), core team scaling 6 → 17, plus central UA/localization/QA services. First-year post-launch budget reserves 30% of team capacity for the Section 18 expansion slate; the operating thesis stays fixed throughout: earn the evening ritual, honor the reveal, and let a calm, trusted Bellbrook compound into the category's durable subscription business.
