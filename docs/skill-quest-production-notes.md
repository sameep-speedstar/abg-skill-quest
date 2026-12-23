# Skill Quest — production pass (story-first)

*December 2026 · abg-skill-quest · Principle 22*

## Cross-cutting

- **`gamePresentation.ts`** — per-game theme, hook, shell subtitle, how-to steps, win/sticker lines.
- **`itemStoryFrames.ts`** — situational copy for all 120 content ids (age-banded banks unchanged structurally).
- **Shared UI** — `GameOpeningHook`, `StoryScene`, `WhatToDoNow`, `GameHowToPlay`, `GameWinBanner`.
- **Home** — quest cards show story theme + subtitle; lead copy says “story quests.”
- **Engineering** — larger tap targets on options/nest/d-pad; `GameShell` subtitles aligned per game.

## Per-game changes

| Game | Story theme | Production fixes |
|------|-------------|------------------|
| Logic Ladder League | Temple Steps | Hook, how-to, story scene per rung, hint tone, win sticker line |
| Two True, One Trick | Jungle Camp Facts | Campfire hook, story lead-in, pick-again on wrong before advance |
| Maze Rules Detective | Fog Forest Trail | Explorer hook, per-level scene, What to do now, 🧭 avatar |
| Planet Perspective Patrol | Space Mail Route | Scene before briefings, guided how-to, consistent subtitles |
| Story Swap Safari | Safari Viewpoint Trail | Story scene + viewpoint line, how-to, win banner |
| Sorting News Nest | Camp Reporter Desk | Reporter lead-in, sort-again on wrong nest |
| Repair Crew Co-op | Neighborhood Fix Team | Mission story frame; **8–10 jungle camp at night** mission (rustle / food / buddy) |
| Coin Corner Critters | Market Day Stall | Market scene per round, how-to, fair-change prompts |

## Pilot note

**Planet Perspective Patrol** remains the densest read for ~8-year-olds (three briefings + long plan labels). Consider a v0.2 “picture briefing” mode; other seven games are stronger for solo kid entry.