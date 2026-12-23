# Kid profiles & age bands (MVP)

*Local-only — no server auth · ~10 testers per device*

## Age bands

| Age entered | Band | Session tone |
|-------------|------|----------------|
| 5–7 | `5-7` | Short copy, emoji-heavy prompts |
| 8–10 | `8-10` | Default MVP difficulty |
| 11–12 | `11-12` | Longer text, tighter logic |

## Home quests (8 playable games)

Pick **3–4 story quests per ~30 min session** from home; no need to clear all eight.

| Game | Story theme | Skills (primary) | Per band (bank) | Typical session |
|------|-------------|------------------|-----------------|-----------------|
| Logic Ladder League | Temple Steps | Logic, hypothesis | 5 rungs | 5 rungs |
| Two True, One Trick | Jungle Camp Facts | Critical analysis | 5 trios | 3 trios |
| Maze Rules Detective | Fog Forest Trail | Spatial, hypothesis | 5 levels | 3 levels |
| Planet Perspective Patrol | Space Mail Route | Alternate thinking, communication | 5 missions | 3 missions |
| Story Swap Safari | Safari Viewpoint Trail | Perspective, sequencing | 5 stories | 3 stories |
| Sorting News Nest | Camp Reporter Desk | Critical analysis (kid-scale) | 5 items | 4 sorts |
| Repair Crew Co-op | Neighborhood Fix Team | Life skills, planning, talk | 5 missions | 3 missions — **3 guided steps** (Planner / Fixer / Talker), jungle-camp mission at 8–10 |
| Coin Corner Critters | Market Day Stall | Financial literacy lite | 5 rounds | 3 rounds |

Each game opens with a **1–2 sentence hook**, **How to play**, **story scene per item**, and **What to do now** (Principle 22). See [skill-quest-production-notes.md](skill-quest-production-notes.md).

**Content totals:** **5 × 3 bands × 8 games = 120** authored puzzle units in the app.

## Profile flow

1. Open app → `/welcome` if no active profile  
2. Add name + age (5–12) or tap existing profile (up to 12 profiles)  
3. Home shows kid name, band, timer, **8 quest cards**  
4. **Switch kid profile** → welcome  
5. **Grown-ups: manage profiles** → remove profiles  

Progress, miss tags, stickers, and comfort settings are **per profile** in `localStorage` (`kids-skill-quest-v2`).

## v0 limits

- No cloud sync or passwords  
- **Feelings Faces Forest** and other catalog games → **v0.2**  
- Edit name/age after create: grown-up remove + re-add  