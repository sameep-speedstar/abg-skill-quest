# Kids Skill Quest — MVP outline (age 8)

*~30 minutes max · one gentle session*

## Session flow

| Phase | Time | What happens |
|-------|------|----------------|
| Welcome | 2 min | Pick avatar color; see today’s three quests; session timer starts softly |
| Quest 1 — Logic Ladder League | 8–10 min | 5 rungs of micro-logic; hints on miss |
| Quest 2 — Two True, One Trick | 8–10 min | 3 fact trios; defend pick; reveal + why |
| Quest 3 — Maze Rules Detective | 8–10 min | 3 grid levels; hypothesis → test |
| Wrap-up | 2 min | Stickers/progress saved; optional “come back tomorrow” |

**Timer:** 30:00 visible but non-punitive (gentle pulse at 25 min, celebration at end—not hard stop).

## Games (MVP)

1. **Logic Ladder League** — pattern lights, attribute grids, simple constraints; **5+ rungs**; miss → hint ladder (picture → rule word).
2. **Two True, One Trick** — animal/place trios; **reveal** with kid-friendly “why the trick works.”
3. **Maze Rules Detective** — partial maze view; deduce **hidden rules** (color cost, one-way tiles); **3+ levels**.

## Adaptive-lite (local only)

- Store `missTags` in `localStorage` (e.g. `logic-pattern`, `fact-statistic`, `maze-color-rule`).
- Next session: **one** warm-up item biased toward weakest tag (no labels shown to kid).

## Rollout roadmap

1. **v0 (this prototype):** shell + 3 games + timer + local progress.
2. **v0.1:** more content packs; read-aloud (Web Speech).
3. **v0.2:** co-op “pass the plan” hot-seat on one device.
4. **v1:** parent PDF summary export (no cloud accounts).