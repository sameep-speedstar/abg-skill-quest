# Kids Games — Guiding Principles (Canonical)

*Education for Alpha Beta Gamma · December 2026*

**Audience:** Builders, reviewers, and parents. Sameep’s child (~8) is the primary design anchor; every principle should extend cleanly to ages **5–12** with band notes in the taxonomy.

**Related docs:** [User-facing summary](../docs/game-design-guiding-principles.md) · [Adaptive learning & catalog](../docs/adaptive-learning-and-games-ages-5-12.md) · [MVP outline (age 8)](../docs/kids-games-mvp-outline-age8.md)

---

## Purpose

These principles are **decision rules** for mini-games in this project: what we build, how we tune difficulty, and what we refuse to ship. They connect **play design** (agency, story, failure-safe loops) with **adaptive-lite pacing** (mastery, spacing, remediation) without turning games into worksheets, surveillance, or grind machines.

We optimize for **productive struggle**, **transfer to real habits**, and **affective safety**—not engagement metrics alone.

---

## Non-negotiables

1. **No dark patterns** — no loot boxes, streak punishments for absence, or monetization tied to learning gates.
2. **Failure-safe** — mistakes are rewindable; no permanent “game over” for learning errors.
3. **Privacy-by-design** — minimal data; local-first where possible; no webcam/continuous proctoring for home play; clear retention if any telemetry exists.
4. **One primary skill focus per game** — each mini-game declares targeted skill clusters; adaptation serves those skills, not only speed/harder math.
5. **Session length respect** — default sessions fit **~30 minutes** total for age-8 MVP pattern; younger bands use shorter bursts inside that envelope.
6. **No public shame** — no public leaderboards on literacy, behavior, or inferred ability; no kid-visible “below grade” labels.
7. **Evidence humility** — we do not claim clinical or school-outcome guarantees from a mini-game; we describe intended practice, not proven IQ gains.
8. **Adults stay in the loop** — analytics and summaries arm parents/guides with conversation starters; software does not replace human reflection.
9. **Calm visuals** — colors, imagery, motion, and sound must not strain eyes or overload attention; delight without sensory assault.
10. **Story-first learning** — frame challenges as short situational stories (character, place, stakes) so kids care before they “do school”; choices feel like decisions in a scene, not worksheets.

---

## Full skill taxonomy

Every shipped game maps to at least one cluster below. **SY** = synthesis (multiple clusters intentionally combined).

| Cluster | One-line definition | Ages 5–7 | Ages 8–10 | Ages 11–12 |
|---------|---------------------|----------|-----------|------------|
| **Problem solving** | Move from goal to outcome by trying strategies, using tools, and revising plans. | Try another way; simple “what if”; use physical/digital aids. | Multi-step plans; choose strategies; debug own work. | State assumptions; optimize; handle open-ended tasks. |
| **Alternate / lateral thinking** | Find non-obvious links, reframes, and multiple valid approaches. | Silly vs serious answers; swap story roles. | Multiple solutions; other viewpoints; analogies. | Reframe problems; cross-domain analogies. |
| **Critical analysis** | Judge claims using kid-scale evidence, rules, and criteria—not vibes alone. | Real vs pretend vs jokes; “what’s the rule?” | Evidence vs opinion; spot simple tricks/bias. | Source checks; argument strength; data vs anecdote. |
| **Natural enquiry / curiosity** | Ask “why/how,” notice gaps, and pursue questions the game surfaces—not only click-through. | Wonder prompts; exploration without one right path. | Hypothesis from observation; compare explanations. | Design own questions; tolerate “unknown” answers. |
| **Collaboration** | Coordinate toward a shared goal with roles and turn-taking. | Partner turns; shared materials. | Role-based info; async co-op pieces. | Negotiate norms; divide labor; reconcile conflict. |
| **Communication** | Express reasoning so others can understand and respond. | Gestures, pictures, short phrases. | Explain picks; polite scripts; listen-back. | Structured argument; audience-aware pitches. |
| **Emotional regulation** | Name feelings and choose responses that reduce harm and escalation. | Face + action cards; replay alternate paths. | Coach others; predict emotional consequence. | Tradeoffs under stress; repair after conflict. |
| **Planning** | Order steps, estimate time/resources, and adjust when plans fail. | Simple sequences; “first/then.” | Multi-step missions; time estimates lite. | Contingencies; revise plans with new info. |
| **Financial literacy lite** | Trade, value, saving, needs vs wants—in concrete stories, not lectures. | Tokens for fruit; fairness in trade. | Change-making; wish-list saving across sessions. | Budget tradeoffs; community goals. |
| **Citizenship / media habits lite** | Fairness, community norms, and healthy skepticism toward feeds and ads. | Sort local true vs pretend. | Compare narratives; spot ad tricks. | Primary vs secondary sources; algorithm awareness (fiction framing). |
| **Logical reasoning** | Apply consistent rules; detect contradiction; valid step-by-step inference. | Sort by one attribute; simple if-then. | Grid logic; combine two rules. | Formal puzzles; counterexamples. |
| **Pattern recognition** | See regularity in noise; generalize without overfitting. | Colors, shapes, rhythms. | Multi-attribute patterns; exceptions. | Statistical-ish patterns; rule interaction. |
| **Hypothesis testing** | State a guess, test it, update from outcomes. | “What happens if I…” | Written/spoken hypothesis before reveal. | Control for variables; mark unknowns. |
| **Metacognition** | Notice what strategy worked and what to try next. | “Which way helped?” prompts. | Debrief rubrics lite; strategy tags. | Self-rate evidence use, not only win/loss. |
| **Spatial reasoning** | Reason about layout, rotation, paths, and physical fit. | Blocks, bridges, floor grids. | Maps, partial maze views. | 3D mental rotation; route optimization. |
| **Causal reasoning** | Link actions to outcomes; predict chain effects. | Push/pull; simple machines stories. | Hidden rules in systems; simulation steps. | Multi-cause outcomes; feedback loops. |
| **Divergent thinking** | Generate many ideas under constraints without early shutdown. | Silly inventions; alternate endings. | Constraint cards; remix goals. | Optimize under competing goals. |
| **Storytelling / perspective** | Tell or reorder events from a viewpoint; spot narrator mismatch. | Picture reorder; ant’s view vs tree’s view. | Unreliable narrator lite; dialogue repair. | Ethics in persuasion; steel-man lite. |
| **Persistence** | Continue through difficulty without shame spiral or grind trap. | Narrative “wobble” framing; hints. | Optional hard mode; celebrate effort variety. | Long cases with checkpoint saves. |
| **Intellectual honesty** | Admit uncertainty, change mind with evidence, avoid bluffing. | “Not sure” button; gentle reveals. | Must defend pick before reveal. | Mark missing evidence instead of guessing. |
| **Growth mindset (no toxic positivity)** | Effort and strategy matter; struggle is normal—not “you’re amazing at everything.” | “Engineers learn from wobbles.” | Process praise + specific next step. | Normalize error logs; no faux confidence. |

**Taxonomy count:** **21** skill clusters (20 named rows + synthesis **SY** used in game specs when multiple clusters are co-equal design goals).

---

## Guiding principles

Each principle is a **decision rule**. Use “When it applies” to default; use “Where it stops” to avoid overreach.

### 1. Adaptive learning serves skill mastery, not calendar pace

**Statement:** Difficulty, hints, and review scheduling follow demonstrated mastery and spacing—not grade labels or arbitrary level numbers.

**In a game:** Placement probes stay short and varied; advance after consistent correct application; weak tags return as “patrol remix” with new skins; target ~70–85% success band.

**When it applies:** Any game with more than one session or item bank.

**Where it stops:** Pure creative sandboxes with no defined skill bar—adaptation optional; don’t force gates on free play.

---

### 2. One primary skill focus per mini-game

**Statement:** Each mini-game names **primary** skill clusters (1–3) and optional **secondary** stretch; mechanics should visibly exercise the primary set.

**In a game:** Logic Ladder stresses logical reasoning + hypothesis testing; Two True, One Trick stresses critical analysis; design doc lists tags before content authoring.

**When it applies:** Shipping checklist and content YAML (`skill_tags`).

**Where it stops:** **SY** expedition games may co-target four+ clusters if debrief and roles make each cluster assessable.

---

### 3. Play beats grind

**Statement:** Repetition for memory uses **varied context and mechanics**, not identical clicks for XP.

**In a game:** Same subtraction skill appears as shop change, space cargo, and puzzle repair—spacing without sameness.

**When it applies:** Adaptive review and “daily quest” warm-ups.

**Where it stops:** Brief intentional fluency bursts (e.g., 60s pattern warm-up) if clearly bounded and skippable.

---

### 4. Failure-safe loops

**Statement:** Learning mistakes never end the run permanently; recovery is built into the fiction and UI.

**In a game:** Rewind, hint ladders, co-op rescue, bridge wobbles instead of collapse, unlimited retries with reflection prompts.

**When it applies:** Always.

**Where it stops:** Competitive optional modes with explicit opt-in and no link to core progress gates.

---

### 5. Adaptive without punishment

**Statement:** Kids should not see ability labels, percentiles, or “you failed level 3” framing when difficulty shifts.

**In a game:** Choice of challenge skin (stealth vs builder); hidden difficulty labels; celebrate strategy diversity, not only speed.

**When it applies:** All adaptive UI and parent-facing copy shown to children.

**Where it stops:** Private adult dashboards may use plain language (“needs practice with two-step plans”).

---

### 6. Natural enquiry over lecture

**Statement:** Games pose questions and contradictions worth noticing—not front-loaded explanations that replace thinking.

**In a game:** “How do we know?” after sorts; partial maze views before stating rules; optional wonder buttons that don’t give answers immediately.

**When it applies:** Critical analysis, science-lite, and rule-discovery puzzles.

**Where it stops:** Safety, accessibility, or first-time UX may require a **minimal** modeled example before enquiry.

---

### 7. Critical thinking before combat debate

**Statement:** Under ~10, prioritize sorting evidence, repairing broken claims, and spotting tricks—not polarized arg-max debate.

**In a game:** Two True One Trick, Sorting News Nest, Argument Arcade “repair the ad”—not timed shouting matches.

**When it applies:** Ages 5–10 default; scaffold debate ethics before open confrontation.

**Where it stops:** Ages 11–12 may use structured steel-man and rebuttal **in facilitated** modes with clear norms.

---

### 8. Respect attention by age band

**Statement:** Session structure matches developmental attention—not adult stamina.

**In a game:** 5–7: 5–15 minute bursts inside a session; 8–10: ~8–10 min per quest; 11–12: longer cases with checkpoints. Timer gentle (pulse, celebration), not hard punitive stop.

**When it applies:** Shell timer, quest count, MVP ~30 min total pattern.

**Where it stops:** Child or guide may extend in explicit “free play” mode off the progress path.

---

### 9. Minimal reading barrier for younger bands

**Statement:** Non-readers must play meaningfully via voice, icons, and pictorial roles.

**In a game:** Read-aloud mode, tap-to-speak, color-coded roles, teacher/parent read-aloud; hybrid physical cards.

**When it applies:** Age band 5–7 and any game marked `low_literacy_ok`.

**Where it stops:** Text-heavy games (11–12 media sims) declare literacy expectations up front.

---

### 10. Co-play optional

**Statement:** Multiplayer enrichs but never blocks solo progress.

**In a game:** Async co-op, hot-seat “pass the plan,” parallel ghosts, solo NPC teammate suggestions (non-judgmental).

**When it applies:** Any multiplayer feature.

**Where it stops:** Facilitated classroom-only games may require an adult—label clearly.

---

### 11. Transfer hooks to real life

**Statement:** Wrap-up and debrief tie one in-game habit to an offline micro-habit when honest to do so.

**In a game:** “Before you believe a wild fact, ask what picture would prove it”; budget journal export; SEL “coach the puppet.”

**When it applies:** Wrap-up screens and parent PDF bullets.

**Where it stops:** No guilt trips or homework mandates disguised as quests.

---

### 12. Privacy-by-design and data minimalism

**Statement:** Collect the least data needed for adaptation and adult insight; prefer local storage for child play records.

**In a game:** `localStorage` missTags for adaptive-lite; no account required for MVP; no continuous camera/mic for engagement scoring.

**When it applies:** All home products.

**Where it stops:** Optional cloud sync only with explicit consent and export/delete paths.

---

### 13. No dark patterns

**Statement:** Motivation must not manipulate through loss aversion tied to learning, hidden costs, or infinite scroll traps.

**In a game:** No loot boxes on mastery gates; no streak loss for missed days on progress map; no nag screens to buy cosmetics to continue.

**When it applies:** Always.

**Where it stops:** Cosmetic rewards earned transparently after completed quests are fine if optional.

---

### 14. Evidence humility in copy and metrics

**Statement:** Marketing and in-game praise describe **practice and skill maps**, not proven IQ or grade jumps.

**In a game:** “You practiced hypothesis testing” not “You’re a genius”; avoid citing contested 2× learning claims from any school vendor.

**When it applies:** Store listings, parent emails, kid-facing badges.

**Where it stops:** Internal research notes may hypothesize outcomes with clear “not validated” labels.

---

### 15. Accessibility is a design input, not a patch

**Statement:** Color, motion, audio, motor, and cognitive access are planned in the core loop.

**In a game:** Color-blind-safe rule encoding (shape + color); reduced motion; turn-based sim mode; adjustable text/contrast; keyboard paths where relevant.

**When it applies:** From first prototype.

**Where it stops:** Niche modalities (full braille story) may be stretch goals if declared out of scope for v0.

---

### 16. Adults see insight; kids see story

**Statement:** Dashboards for parents/guides use actionable, non-surveillance language; kid UI stays narrative.

**In a game:** Adults: mastery by skill tag, stuck misconception codes, suggested offline activity; kids: stickers, map regions, “skills unlocked.”

**When it applies:** Any analytics surface.

**Where it stops:** Kid-visible progress bars are OK if they reflect **effort/completion**, not peer ranking.

---

### 17. Prerequisite gaps before grade cosmetic

**Statement:** Adaptation fills missing prerequisites before pushing grade-shaped content—avoid brittle confidence.

**In a game:** Branch to remediation remix isolating one missed rule; don’t unlock “level 5” skin while core tag is unmastered.

**When it applies:** Multi-rung ladders and MAP-like placement.

**Where it stops:** Enrichment branches optional for bored players without labeling them “ahead.”

---

### 18. Narrow metrics don’t define the whole child

**Statement:** What we measure (tags, time, hints) is incomplete; design leaves room for creativity, writing, and collaboration.

**In a game:** Balance auto-scored puzzles with qualitative debrief prompts and create-a-level editors (moderated).

**When it applies:** Portfolio planning and SY games.

**Where it stops:** Single-skill drill games may be mostly auto-scored if scope is honest.

---

### 19. LLM and chat scoped to quest context

**Statement:** Open-ended AI tutors for 5–12 are high-risk; any AI dialogue stays in-world, moderated, and bounded.

**In a game:** NPC lines from script banks; if LLM used, quest-scoped prompts, no personal data, human-reviewable logs, hard refusals.

**When it applies:** Any generative feature.

**Where it stops:** Adult-only authoring assistants not exposed to children.

---

### 20. Software arms guides; it doesn’t replace them

**Statement:** The best outcome is a parent/guide conversation sparked by play—not silent substitution of human teaching.

**In a game:** Weekly PDF summary with “ask your child…” prompts; classroom discussion scripts for media sims.

**When it applies:** Parent export and facilitated games (e.g., Echo Chamber–style).

**Where it stops:** Solo travel mode doesn’t require an adult in the room every minute—design for reasonable independence by band.

---

### 21. Calm visual and sensory design

**Statement:** Screen color, imagery, motion, and sound support sustained focus without eye strain, headache risk, or attention hijacking.

**In a game:** Prefer **readable contrast** over neon-on-neon; **soft or matte backgrounds** instead of busy parallax; **limit rapid flashing** (no strobe-like rewards; brief, gentle celebration OK); cap **particle/confetti** density; use **motion sparingly** on core tasks; offer **reduce motion** and **quiet audio** toggles; icons and illustrations **clear at a glance** without visual clutter competing with the puzzle.

**When it applies:** All kid-facing UI, transitions, reward moments, and art direction.

**Where it stops:** Short, optional celebratory animation after quest complete is fine if skippable and not flashing; we don’t ban color or playfulness—we avoid **constant** stimulation.

---

### 22. Story-first learning

**Statement:** Every challenge opens with a situational frame—character, place, and stakes—so kids care before they analyze. Multiple-choice answers are **decisions in a scene**, not abstract drill items.

**In a game:** Opening hook in under five seconds; per-level story line; three-option choices with icon+text where helpful; age-banded copy (shorter 5–7, situational 8–10, richer 11–12); wrap with warm completion line and optional sticker praise—not grind counters.

**When it applies:** All shipped mini-games and content banks (`storyFrame` or equivalent in schema).

**Where it stops:** Brief fluency warm-ups may use a minimal frame; never strip story to “naked worksheet” for older bands without documented exception.

---

## Per-game checklist (pre-ship)

Use before merging any new mini-game or major content pack.

| # | Check | Pass? |
|---|--------|-------|
| 1 | **Primary skill tags** (1–3) documented in content schema | |
| 2 | **Age band** declared (5–7 / 8–10 / 11–12) with literacy/audio plan | |
| 3 | **Core loop** visible in first 60 seconds (goal → action → feedback) | |
| 4 | **Failure-safe** (retries, hints, no permanent lockout for mistakes) | |
| 5 | **Adaptive behavior** defined OR explicitly “fixed difficulty” | |
| 6 | **Session fit** — quest duration fits band; fits ~30 min shell if in MVP | |
| 7 | **No dark patterns** — no streak punishment, loot gates, or nag monetization | |
| 8 | **Privacy** — data listed; local-only default; no kid webcam proctoring | |
| 9 | **Leaderboards / social** — none public on ability; co-play optional | |
| 10 | **Accessibility pass** — color+shape encoding, motion/text options considered | |
| 11 | **Critical thinking format** — appropriate to age (repair/sort before debate) | |
| 12 | **Enquiry prompts** — at least one “how do we know / what if” moment | |
| 13 | **Transfer debrief** — wrap-up or parent bullet ties to real habit | |
| 14 | **Evidence humility** — no outcome hype in kid/parent strings | |
| 15 | **Anti-pattern scan** — see below; none triggered without documented exception | |
| 16 | **Content safety** — no glamorized violence, bullying rewards, or stereotype defaults | |
| 17 | **Hint ladder** — escalation from nudge → representation → rule word (as needed) | |
| 18 | **Moderation path** if user-generated content (create-a-puzzle, etc.) | |
| 19 | **Visual calm pass** — readable contrast, no rapid flash/strobe, busy backgrounds toned down, reduce-motion/quiet options considered | |
| 20 | **Story-first pass** — hook on entry, situational frame per item, choices feel in-scene, age-banded copy | |

---

## Anti-patterns

Condensed from project pitfalls ([Part E](../docs/adaptive-learning-and-games-ages-5-12.md)). **Do not ship** unless an explicit exception is documented and reviewed.

| Anti-pattern | Why it fails |
|--------------|--------------|
| Infinite drill disguised as a game | Trains clicking, not thinking; kills enquiry. |
| Public leaderboards on literacy or behavior | Shame, equity harm, SEL damage. |
| Polarized debate for under-10s as default | Performance over evidence; unsafe norms. |
| Dark-pattern monetization (loot boxes on learning gates) | Trust and equity erosion. |
| Over-camera / over-proctoring at home | Privacy harm; anxiety; not our model. |
| Single-axis adaptation (only faster/harder) while claiming whole-child outcomes | Misleading; neglects LS/CA/AT. |
| Ignoring prerequisite gaps for grade-shaped content | Brittle confidence; Swiss-cheese knowledge. |
| Grind currency **required** to progress | Conflicts with mastery pacing; extrinsic trap. |
| Unguarded LLM free chat for 5–12 | Hallucination, inappropriate content, dependency. |
| Assuming software replaces guides/parents | Weak transfer; lonely learners when stuck emotionally. |
| Hyper-saturated UI, rapid flash, or noisy loops | Eye strain, overstimulation, harder focus on thinking tasks. |

---

## Versioning

| Date | Change |
|------|--------|
| 2026-12-23 | Initial canonical principles (21-cluster taxonomy, 20 guiding principles; now 22 principles). |
| 2026-12-23 | Added **calm visuals** non-negotiable, **Principle 21** (sensory design), checklist #19, anti-pattern. |
| 2026-12-23 | Added **story-first** non-negotiable #10 (renumbered in summary), **Principle 22** (story-first learning), checklist #20. |

*Canonical path:* `principles/kids-games-guiding-principles.md`