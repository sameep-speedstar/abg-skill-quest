# Education for Alpha Beta Gamma — Project Handbook

*Sharable summary of research, design principles, and the **abg-skill-quest** prototype · December 2026*

**Prepared for:** Sameep Bansal and pilot families (~10 children, anchor learner ~8 years old)  
**Purpose:** Single document you can share with co-builders, parents, or reviewers: what we studied, what we decided, what we built, and where to read more.

---

## Table of contents

1. [Project at a glance](#1-project-at-a-glance)
2. [Inspiration: Alpha Schools & adaptive learning](#2-inspiration-alpha-schools--adaptive-learning)
3. [Design philosophy](#3-design-philosophy)
4. [Skill taxonomy (21 clusters)](#4-skill-taxonomy-21-clusters)
5. [Guiding principles (22 decision rules)](#5-guiding-principles-22-decision-rules)
6. [Pre-ship checklist & anti-patterns](#6-pre-ship-checklist--anti-patterns)
7. [Live product: abg-skill-quest](#7-live-product-abg-skill-quest)
8. [The eight story quests (learning objectives)](#8-the-eight-story-quests-learning-objectives)
9. [Session design (~30 minutes)](#9-session-design-30-minutes)
10. [Adaptive-lite (local progress)](#10-adaptive-lite-local-progress)
11. [Production & engineering notes](#11-production--engineering-notes)
12. [Roadmap & deferred work](#12-roadmap--deferred-work)
13. [Library index (all project documents)](#13-library-index-all-project-documents)
14. [References & further reading](#14-references--further-reading)

---

## 1. Project at a glance

| Item | Detail |
|------|--------|
| **Working name** | Education for Alpha Beta Gamma (ABG) |
| **Primary learner anchor** | Sameep’s child (~8); design extends to **ages 5–12** with age bands |
| **Product goal** | Short, story-first skill quests that feel like **play**, practice real thinking habits, and respect **calm visuals**, **privacy**, and **failure-safe** loops |
| **What exists today** | Research library + canonical guiding principles + **web prototype** with **8 mini-games** and **120** puzzle units (5 per game × 3 bands) |
| **Live app** | [https://abg-skill-quest.apps.grok.bot](https://abg-skill-quest.apps.grok.bot) (auto-publish on push to configured branch) |
| **Code** | GitHub [sameep-speedstar/abg-skill-quest](https://github.com/sameep-speedstar/abg-skill-quest), branch `main` *(migrated Dec 2026 from Amilo `kids-skill-quest/`)* |
| **Stack** | Vite + React + TypeScript; progress in browser `localStorage` (`kids-skill-quest-v2`); no server accounts or child passwords |
| **What we explicitly do *not* claim** | Clinical outcomes, IQ gains, or vendor “2× learning” marketing; we describe **practice** and **skill maps**, not miracle results |

### Work completed (December 2026)

1. **Deep research** on Alpha School Austin, 2 Hour Learning, Timeback, evidence debates, comparables (Acton, Khan Lab, Synthesis, etc.).
2. **Adaptive learning guide** + **17-game concept catalog** by age band (5–7, 8–10, 11–12).
3. **Canonical guiding principles** — 21 skill clusters, 22 principles, 20-point pre-ship checklist, anti-patterns.
4. **MVP session outline** for ~30-minute age-8 play pattern.
5. **Web prototype** — welcome/profiles, age bands, 30-minute gentle timer, per-kid stickers and miss tags, reduce-motion / quiet-sound toggles.
6. **Eight playable quests** with story themes, hooks, how-to-play, per-item story scenes, and win lines (Principle 22).
7. **Bug/UX passes** — Logic Ladder rung-1 answer keys; Maze onboarding and move budget HUD; Repair Crew simplified for 8–10 (including jungle camp at night mission).

---

## 2. Inspiration: Alpha Schools & adaptive learning

### 2.1 Why Alpha (context only — not endorsement)

Alpha School (Austin, founded 2014) popularized **~2 hours** of mastery-based adaptive academics (Timeback / 2 Hour Learning) plus **workshops** for the rest of the day. Adults are **guides**; software handles core pacing with MAP placement and mastery gates (~90% in Alpha marketing).

**We borrowed the *ideas* we agree with:**

- Mastery and **spacing** over calendar lockstep  
- **Productive struggle** (~70–85% success band)  
- **Guides/parents in the loop** — software arms conversation, does not replace humans  
- **Life skills and workshops** as first-class time (our games target those clusters too)

**We explicitly rejected for *this* home product:**

- Webcam/screen **surveillance** for engagement  
- XP grind and streak **punishment**  
- Hype metrics (“2× learning”) in kid-facing copy  
- Ability labels and public **leaderboards** on literacy  

Full neutral research report with sources: see [Library § Alpha Schools Austin](#13-library-index-all-project-documents).

### 2.2 Adaptive learning (plain language)

**Adaptive learning** changes what happens next based on what the child **demonstrates**, not only grade level. Core mechanics:

| Mechanic | Kid-scale benefit |
|----------|-------------------|
| **Placement / diagnostics** | Short probes instead of one scary test day |
| **Mastery gates** | Advance after consistent correct use, not one lucky guess |
| **Difficulty tuning** | Hard enough to think, safe enough to continue |
| **Spaced practice** | Old skills return in **new stories** (patrol remix), not identical clicks |
| **Branching paths** | Remediation before harder cosmetics |
| **Feedback loops** | Immediate, specific; adults see insight, kids see **story** |

**Selected learning-science references** (used in our docs, not product claims):

1. Kulik, Kulik, & Bangert-Drowns (1990) — mastery learning meta-analysis (~0.52 SD exam effects; time/completion tradeoffs): [Review of Educational Research](https://journals.sagepub.com/doi/10.3102/00346543060002265)  
2. Carpenter, Pan, & Butler (2022) — spacing & retrieval: [Nature Reviews Psychology](https://www.nature.com/articles/s44159-022-00089-1)  
3. Pearson / EdSurge — *Decoding Adaptive*: [report hub](https://www.pearson.com/en-gb/schools/insights-and-events/making-an-impact/research-summaries/decoding-adaptive.html)

---

## 3. Design philosophy

### What we optimize for

- **Productive struggle** — thinking without shame spirals  
- **Transfer** — one honest offline micro-habit after play when possible  
- **Affective safety** — mistakes rewind; no permanent “game over” for learning errors  
- **Story-first** — kids decide *in a scene*, not on a naked worksheet  
- **Calm visuals** — readable contrast, soft backgrounds, optional reduce-motion / quiet audio  
- **Evidence humility** — “you practiced hypothesis testing,” not “you’re a genius”

### Parent-facing non-negotiables (10)

1. **No dark patterns** — no loot boxes, streak punishments, or paywalls on learning progress  
2. **Failure-safe** — retries and hint ladders; no permanent lockout for mistakes  
3. **Privacy-by-design** — minimal data; **local-first** progress; no webcam proctoring for home play  
4. **One primary skill focus per game** — declared skill tags; adaptation serves those skills  
5. **Session length respect** — ~**30 minutes** gentle shell for age-8 pattern; shorter bursts for 5–7 inside that envelope  
6. **No public shame** — no public leaderboards on literacy, behavior, or inferred ability  
7. **Evidence humility** — no clinical or miracle outcome claims  
8. **Adults stay in the loop** — summaries suggest **conversation**, not surveillance scores  
9. **Calm visuals** — no sensory assault; delight without constant stimulation  
10. **Story-first learning** — character, place, stakes before choices

**Canonical full text:** `principles/kids-games-guiding-principles.md` (also summarized in `docs/game-design-guiding-principles.md`).

---

## 4. Skill taxonomy (21 clusters)

Every shipped game maps to at least one cluster. **SY** = intentional synthesis across clusters.

| Cluster | One-line definition | Ages 5–7 | Ages 8–10 | Ages 11–12 |
|---------|---------------------|----------|-----------|------------|
| **Problem solving** | Goal → strategies → revise plans | Try another way; simple what-if | Multi-step plans; debug own work | Assumptions; optimize; open-ended tasks |
| **Alternate / lateral thinking** | Non-obvious links and reframes | Silly vs serious; swap roles | Multiple solutions; viewpoints | Cross-domain analogies |
| **Critical analysis** | Judge claims with kid-scale evidence | Real vs pretend vs jokes | Evidence vs opinion; tricks | Sources; argument strength |
| **Natural enquiry / curiosity** | Ask why/how; pursue questions | Wonder prompts | Hypothesis from observation | Design own questions |
| **Collaboration** | Shared goals, roles, turns | Partner turns | Role-based info; async co-op | Negotiate norms; divide labor |
| **Communication** | Others can understand your reasoning | Pictures, short phrases | Explain picks; listen-back | Structured argument |
| **Emotional regulation** | Name feelings; reduce harm | Face + action cards | Predict emotional consequence | Repair after conflict |
| **Planning** | Order steps; adjust when plans fail | First/then | Multi-step missions lite | Contingencies |
| **Financial literacy lite** | Trade, value, saving in stories | Tokens for fruit | Change-making; wish lists | Budget tradeoffs |
| **Citizenship / media habits lite** | Fairness; skepticism toward feeds | Local true vs pretend | Spot ad tricks | Algorithm awareness (fiction) |
| **Logical reasoning** | Consistent rules; contradiction | Sort by one attribute | Grid logic; two rules | Counterexamples |
| **Pattern recognition** | Regularity in noise | Colors, shapes | Multi-attribute patterns | Statistical-ish patterns |
| **Hypothesis testing** | Guess → test → update | “What happens if…” | State hypothesis before reveal | Control variables lite |
| **Metacognition** | Notice which strategy worked | “Which way helped?” | Strategy tags | Self-rate evidence use |
| **Spatial reasoning** | Layout, rotation, paths | Blocks, grids | Maps, partial maze views | Route optimization |
| **Causal reasoning** | Actions → outcomes chains | Push/pull stories | Hidden rules in systems | Feedback loops |
| **Divergent thinking** | Many ideas under constraints | Silly inventions | Constraint cards | Competing goals |
| **Storytelling / perspective** | Viewpoint and sequence | Picture reorder | Unreliable narrator lite | Steel-man lite |
| **Persistence** | Continue without shame spiral | Narrative “wobble” | Optional hard mode | Checkpoints |
| **Intellectual honesty** | Admit uncertainty | “Not sure” button | Defend pick before reveal | Mark missing evidence |
| **Growth mindset (no toxic positivity)** | Effort and strategy matter | “Engineers learn from wobbles” | Process praise + next step | Normalize error logs |

---

## 5. Guiding principles (22 decision rules)

Each principle is a **default** plus **where it stops**. Full “in a game” examples live in the canonical doc.

| # | Principle | Core idea |
|---|-----------|-----------|
| 1 | Adaptive serves mastery | Pace on demonstrated skill, not grade labels |
| 2 | One primary skill focus | 1–3 primary tags per mini-game |
| 3 | Play beats grind | Same skill, new story/mechanic |
| 4 | Failure-safe loops | Always |
| 5 | Adaptive without punishment | No kid-visible ability labels when difficulty shifts |
| 6 | Natural enquiry over lecture | “How do we know?” before answer dumps |
| 7 | Critical thinking before combat debate | Sort/repair before polarized debate (&lt;10) |
| 8 | Respect attention by age | 5–7 bursts; 8–10 ~8–10 min/quest; gentle timer |
| 9 | Minimal reading barrier (younger) | Voice, icons, read-aloud |
| 10 | Co-play optional | Solo never blocked |
| 11 | Transfer hooks to real life | Wrap-up micro-habits, no guilt homework |
| 12 | Privacy & data minimalism | Local default; no kid webcam scoring |
| 13 | No dark patterns | Always |
| 14 | Evidence humility in copy | Practice language, not hype |
| 15 | Accessibility as input | Color+shape, motion, contrast from v0 |
| 16 | Adults see insight; kids see story | Dashboards vs stickers/map |
| 17 | Prerequisite gaps before grade cosmetic | Remediation remix before harder skin |
| 18 | Narrow metrics ≠ whole child | Balance auto-score with creative/co-op |
| 19 | LLM/chat scoped | Script banks; bounded NPC if any AI |
| 20 | Software arms guides | Parent “ask your child…” prompts |
| 21 | Calm visual & sensory design | Matte UI, limit flash/particles; toggles |
| 22 | Story-first learning | Hook &lt;5s; per-item scene; in-scene choices |

---

## 6. Pre-ship checklist & anti-patterns

### 20-point checklist (any new game or major content pack)

1. Primary skill tags documented  
2. Age band + literacy/audio plan  
3. Core loop visible in first 60 seconds  
4. Failure-safe  
5. Adaptive behavior defined OR fixed difficulty  
6. Session fit for band (~30 min shell if MVP)  
7. No dark patterns  
8. Privacy listed; local default  
9. No public ability leaderboards; co-play optional  
10. Accessibility pass (color+shape, motion/text)  
11. Critical format appropriate to age  
12. At least one enquiry moment  
13. Transfer debrief or parent bullet  
14. Evidence humility in strings  
15. Anti-pattern scan clean  
16. Content safety  
17. Hint ladder  
18. Moderation path if UGC  
19. **Visual calm pass**  
20. **Story-first pass**

### Anti-patterns we refuse to ship

Infinite drill with cartoon skin · public literacy leaderboards · polarized debate for under-10s · loot boxes on lessons · home camera proctoring · single-axis “only harder” adaptation while claiming whole-child outcomes · ignoring prerequisite gaps · grind currency **required** to progress · unguarded LLM free chat for 5–12 · software replacing guides · hyper-saturated / flashing UI.

---

## 7. Live product: abg-skill-quest

### User flow

1. **Welcome** (`/welcome` if no active profile): name + age **5–12** → age band  
2. Up to **12 profiles** per device; **Switch kid** returns to welcome  
3. **Home**: kid name, band, soft **30:00** session timer, **8 quest cards** (theme + subtitle)  
4. **Grown-ups: manage profiles** — remove profiles (no edit age in v0; remove + re-add)  
5. Per profile: progress, **miss tags** (adaptive-lite), stickers, **Reduce motion** / **Quiet sounds**

### Age bands

| Age entered | Band ID | UI tone |
|-------------|---------|---------|
| 5–7 | `5-7` | Shorter copy, emoji-forward |
| 8–10 | `8-10` | Default MVP difficulty and copy length |
| 11–12 | `11-12` | Longer text, tighter logic |

### Comfort & accessibility (prototype)

- Calm matte palette; limited celebration motion  
- **Reduce motion** and **Quiet sounds** toggles (persisted per profile)  
- Large tap targets on options, nests, maze d-pad  
- Color rules often paired with **shape/icon** encoding where relevant (e.g. maze, logic)

### Repository layout (engineering)

| Area | Role |
|------|------|
| `gamePresentation.ts` | Per-game theme, hook, subtitle, how-to, win/sticker lines |
| `itemStoryFrames.ts` | Situational copy for all **120** content IDs |
| Shared components | `GameOpeningHook`, `StoryScene`, `WhatToDoNow`, `GameHowToPlay`, `GameWinBanner`, `GameShell` |
| Content banks | Five authored items per game per band (structure unchanged; story layer added) |

---

## 8. The eight story quests (learning objectives)

Pick **3–4 quests per ~30 min session** from home; no need to clear all eight.

### Summary table

| # | Game | Story theme | Primary skills | Content bank | Suggested plays / session |
|---|------|-------------|----------------|--------------|---------------------------|
| 1 | **Logic Ladder League** | Temple Steps | Logical reasoning, hypothesis testing, pattern recognition | 5 rungs × 3 bands | 5 rungs |
| 2 | **Two True, One Trick** | Jungle Camp Facts | Critical analysis, alternate thinking | 5 trios × 3 bands | 3 trios |
| 3 | **Maze Rules Detective** | Fog Forest Trail | Spatial reasoning, hypothesis testing, causal reasoning | 5 levels × 3 bands | 3 levels |
| 4 | **Planet Perspective Patrol** | Space Mail Route | Alternate thinking, communication, problem solving | 5 missions × 3 bands | 3 missions |
| 5 | **Story Swap Safari** | Safari Viewpoint Trail | Storytelling/perspective, sequencing, alternate thinking | 5 stories × 3 bands | 3 stories |
| 6 | **Sorting News Nest** | Camp Reporter Desk | Critical analysis (kid-scale), natural enquiry | 5 items × 3 bands | 4 sorts |
| 7 | **Repair Crew Co-op** | Neighborhood Fix Team | Life skills (LS), planning, communication; **SY** | 5 missions × 3 bands | 3 missions (3 guided steps: Planner / Fixer / Talker) |
| 8 | **Coin Corner Critters** | Market Day Stall | Financial literacy lite, problem solving | 5 rounds × 3 bands | 3 rounds |

**Total authored units:** 5 × 3 × 8 = **120** puzzles.

### Per-game learning design (detail)

#### 1. Logic Ladder League — *Temple Steps*

- **Learning objective:** Apply and combine rules step-by-step; test a hypothesis on each rung; recognize patterns without guessing.  
- **Core loop:** See pattern or constraint → choose among three options → feedback → next rung or hint ladder (nudge → representation → rule word).  
- **Story frame:** Climbing temple steps; each rung is a decision in the climb.  
- **Production:** Opening hook, how-to-play, story scene per rung, warm win/sticker line.  
- **Fixes shipped:** Rung-1 pattern/answer key and hint alignment (red/green pattern bug).

#### 2. Two True, One Trick — *Jungle Camp Facts*

- **Learning objective:** Distinguish plausible vs supported claims; notice **why** a trick sounds believable (statistic, appeal, photo, etc.).  
- **Core loop:** Campfire trio → pick → optional defend → reveal with kid-friendly why.  
- **Failure-safe:** **Pick again** on wrong choice before advancing (no hard fail).  
- **Skills tag emphasis:** CA, AT.

#### 3. Maze Rules Detective — *Fog Forest Trail*

- **Learning objective:** Deduce **hidden rules** from partial observation (e.g. tile colors, move costs); spatial planning under constraints.  
- **Core loop:** Partial maze view → move with d-pad → observe outcomes → state/test rule → next level.  
- **UX:** Explorer hook, per-level story scene, “What to do now,” legend/how-to, **move budget** HUD (calm warm tint when &gt;75% used), 🧭 avatar.  
- **Skills:** Spatial reasoning, hypothesis testing, causal reasoning.

#### 4. Planet Perspective Patrol — *Space Mail Route*

- **Learning objective:** Reconcile **multiple partial viewpoints** (Commander, Engineer, Alien diplomat) into one plan; communication under conflicting details.  
- **Core loop:** Story scene → read/hear briefings → highlight agreements/conflicts → build route/plan on map.  
- **Pilot caveat:** **Densest read for ~8-year-olds** — three text briefings plus long plan labels; strongest candidate for v0.2 **picture briefing** or audio-only mode.  
- **Skills:** AT, communication, PS.

#### 5. Story Swap Safari — *Safari Viewpoint Trail*

- **Learning objective:** Same events, different **viewpoints**; sequencing; spotting what changes when narrator changes.  
- **Core loop:** Base story → pick viewpoint → reorder segments / captions → reflect.  
- **Production:** Story scene + viewpoint line, how-to, win banner.  
- **Skills:** Storytelling/perspective, AT, sequencing.

#### 6. Sorting News Nest — *Camp Reporter Desk*

- **Learning objective:** Sort **what happened** vs pretend vs jokes; kid-scale “how do we know?”  
- **Core loop:** Reporter lead-in per card → sort into nests → gentle explainer.  
- **Failure-safe:** **Sort again** on wrong nest before advance.  
- **Skills:** CA, enquiry.

#### 7. Repair Crew Co-op — *Neighborhood Fix Team*

- **Learning objective:** Coordinate **roles** (Planner / Fixer / Talker); polite scripts; tool/step choice; debrief what helped.  
- **Core loop:** Mission story → role-specific info → pick steps/options (icons + text) → success or hint without full mission reset.  
- **Age 8–10 highlight:** **Jungle camp at night** mission (stay/light → food bag → tell leader) in simplified 3-step form.  
- **Earlier rebuild:** WiFi/sink/keys style missions with role badges and hints (too hard for 8yo in first draft).  
- **Skills:** LS, planning, communication, SY.

#### 8. Coin Corner Critters — *Market Day Stall*

- **Learning objective:** Trade, price, **making change**, fairness; needs vs wants in concrete market stories.  
- **Core loop:** Market scene per customer → read price → pay/change → next round.  
- **Production:** How-to, fair-change prompts, market framing per round.  
- **Skills:** Financial literacy lite, PS.

### Catalog games not yet in the app (v0.2+)

From the 17-game catalog (`docs/adaptive-learning-and-games-ages-5-12.md`), examples deferred:

- **Feelings Faces Forest** (5–7 SEL)  
- **Bridge Builder Buddies**, **Invention Relay**, **Argument Arcade**, **Budget Quest Borough**, **Echo Chamber Escape**, **Cipher Club**, **Omnibus Odyssey**, **Rube Goldberg Rules**, etc.

Category coverage **in catalog** vs **in app**: the prototype implements eight titles spanning logic, critical analysis, alternate thinking, perspective, life skills, and money — aligned with MVP scope, not the full 17.

---

## 9. Session design (~30 minutes)

| Phase | Time | Activity |
|-------|------|----------|
| Welcome / pick quests | ~2 min | Profile, see quest cards, timer starts softly |
| Quest A | 8–10 min | e.g. Logic Ladder or Maze |
| Quest B | 8–10 min | e.g. Two True or Sorting News |
| Quest C | 8–10 min | e.g. Repair Crew or Coin Corner |
| Wrap-up | ~2 min | Stickers/progress saved; gentle close |

**Timer behavior:** 30:00 visible, **non-punitive** — gentle pulse near end, celebration at finish; not a hard lockout mid-puzzle.

Original three-game MVP outline (Logic + Two True + Maze only) remains valid as a **minimal** session; the app now supports **eight** optional quests on home.

---

## 10. Adaptive-lite (local progress)

No server sync in v0. Per profile:

- **`missTags`** — e.g. `logic-pattern`, `fact-statistic`, `maze-color-rule` (internal; **not** shown as labels to kids)  
- **Next session (design intent):** bias **one** warm-up/remix item toward weakest tag with **new story skin**  
- **Stickers / completion** — narrative rewards, not percentile ranks  

Future v1: optional **parent PDF export** with plain language (“needs practice with two-step plans”) — not built yet.

---

## 11. Production & engineering notes

### Story-first pass (Principle 22) — December 2026

- All eight games: **opening hook** (under ~5 seconds to care), **How to play**, **story scene per item**, **What to do now**, completion/win lines.  
- Home copy leads with **“story quests.”**  
- `itemStoryFrames.ts` covers every content id; banks unchanged structurally.

### Known issues & pilot guidance

| Issue | Severity | Notes |
|-------|----------|-------|
| Planet Perspective Patrol text load | Medium for ~8 solo | Consider picture/audio briefing mode v0.2 |
| No cloud sync | By design v0 | ~10 kids per device OK; multi-device needs export later |
| Edit profile age/name | Low | Grown-up remove + re-add |
| PR not merged | Process | Code lives on branch until merge decision |

### Security & privacy (prototype)

- No accounts, passwords, or child PII sent to a server for progress  
- No camera/mic for engagement scoring  
- Published app uses Grok Build sign-in for **adults** opening the app URL (team/private app policy per host); child play data stays local  

---

## 12. Roadmap & deferred work

| Version | Scope |
|---------|--------|
| **v0 (shipped prototype)** | Shell, 8 games, 120 units, profiles, timer, local progress, calm UI toggles, story-first pass |
| **v0.1** | More content packs; **read-aloud** (Web Speech API) |
| **v0.2** | Feelings Faces Forest; Planet Patrol picture mode; co-op hot-seat “pass the plan”; Bridge Builder / Argument Arcade candidates |
| **v1** | Parent PDF summary export; optional cloud sync with consent |

**Optional ops (not built):** parent reset/score export for multi-family pilots.

---

## 13. Library index (all project documents)

Paths are relative to the **repository root**.

| Document | Description |
|----------|-------------|
| [principles/kids-games-guiding-principles.md](../principles/kids-games-guiding-principles.md) | **Canonical** principles, taxonomy, checklist, anti-patterns |
| [docs/game-design-guiding-principles.md](game-design-guiding-principles.md) | Parent-friendly principles summary |
| [docs/adaptive-learning-and-games-ages-5-12.md](adaptive-learning-and-games-ages-5-12.md) | Adaptive learning explainer + **17-game catalog** + implementation sketch |
| [docs/alpha-schools-austin-deep-research.md](alpha-schools-austin-deep-research.md) | Alpha Austin / Timeback research report + sources |
| [docs/kids-games-mvp-outline-age8.md](kids-games-mvp-outline-age8.md) | Original 3-quest ~30 min session outline |
| [docs/kids-profiles-age-bands.md](kids-profiles-age-bands.md) | Profiles, bands, eight-game table |
| [docs/skill-quest-production-notes.md](skill-quest-production-notes.md) | Latest production/story pass changelog |
| [docs/education-abg-project-handbook.md](education-abg-project-handbook.md) | **This handbook** |

---

## 14. References & further reading

### A. Alpha School & affiliates (research context)

- Alpha Austin: [https://alpha.school/austin/](https://alpha.school/austin/)  
- FAQ: [https://alpha.school/faq/](https://alpha.school/faq/)  
- Timeback how it works: [https://docs.timeback.com/beta/about-timeback/how-it-works](https://docs.timeback.com/beta/about-timeback/how-it-works)  
- 2 Hour Learning explainer: [https://2hourlearning.com/twice-the-learning-twice-as-fast-explaining-the-2-hour-learning-model/](https://2hourlearning.com/twice-the-learning-twice-as-fast-explaining-the-2-hour-learning-model/)  
- Austin tuition overview (PDF): [https://go.alpha.school/hubfs/Alpha%20Tuition%20Documents/Alpha%20School%20Austin%20-%20Tuition%20Overview.pdf](https://go.alpha.school/hubfs/Alpha%20Tuition%20Documents/Alpha%20School%20Austin%20-%20Tuition%20Overview.pdf)

### B. Journalism & analysis (Alpha)

- *WIRED* (Oct 2025): [https://www.wired.com/story/ai-teacher-inside-alpha-school/](https://www.wired.com/story/ai-teacher-inside-alpha-school/)  
- *The 74* classroom visit (Dec 2026): [https://www.the74million.org/article/can-artificial-intelligence-teach-reading-at-alpha-school-answer-could-be-yes/](https://www.the74million.org/article/can-artificial-intelligence-teach-reading-at-alpha-school-answer-could-be-yes/)  
- MAP “2×” critique (Peter Naimoli): [https://naimoli.com/peter/posts/2xlearning/](https://naimoli.com/peter/posts/2xlearning/)  
- Paul Kirschner commentary: [https://paulkirschner173727.substack.com/p/alpha-school-may-be-efficient-but](https://paulkirschner173727.substack.com/p/alpha-school-may-be-efficient-but)

### C. Comparables

- Acton Academy Austin FAQs: [https://www.actonmain.org/faqs](https://www.actonmain.org/faqs)  
- Khan Lab School curriculum guide: [https://khanlabschool.org/files/galleries/2026-27_US_Curriculum_Guide.pdf](https://khanlabschool.org/files/galleries/2026-27_US_Curriculum_Guide.pdf)  
- Synthesis: [https://www.synthesis.com/teams/about](https://www.synthesis.com/teams/about)

### D. Learning science (adaptive / spacing)

- Kulik et al. mastery meta-analysis: [https://journals.sagepub.com/doi/10.3102/00346543060002265](https://journals.sagepub.com/doi/10.3102/00346543060002265)  
- Spacing & retrieval (Nature Reviews Psychology): [https://www.nature.com/articles/s44159-022-00089-1](https://www.nature.com/articles/s44159-022-00089-1)  
- Decoding Adaptive (Pearson): [https://www.pearson.com/en-gb/schools/insights-and-events/making-an-impact/research-summaries/decoding-adaptive.html](https://www.pearson.com/en-gb/schools/insights-and-events/making-an-impact/research-summaries/decoding-adaptive.html)

### E. Product links

- **Live prototype:** [https://abg-skill-quest.apps.grok.bot](https://abg-skill-quest.apps.grok.bot)  
- **Source:** [https://github.com/sameep-speedstar/abg-skill-quest](https://github.com/sameep-speedstar/abg-skill-quest)

---

## Sharing this document

- **On GitHub:** browse [docs/education-abg-project-handbook.md](https://github.com/sameep-speedstar/abg-skill-quest/blob/main/docs/education-abg-project-handbook.md) in this repository.  
- **Offline:** clone the repo or export this file to Notion/Google Docs; sibling links in §13 resolve at the repository root.  
- **Attribution:** Pilot and co-builder use; principles are original to this project informed by cited public sources.

---

*Handbook version: 23 December 2026 (IST). Maintainers: update when new games ship or canonical principles change.*