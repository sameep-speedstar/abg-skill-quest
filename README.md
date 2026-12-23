# abg-skill-quest

**Education for Alpha Beta Gamma** — kid-friendly web prototype (ages **5–12**, anchor ~8) with **eight** story quests and a gentle ~30-minute session timer. Progress and adaptive-lite miss tags live in `localStorage` only — no child login, ads, or analytics.

**Repository:** [github.com/sameep-speedstar/abg-skill-quest](https://github.com/sameep-speedstar/abg-skill-quest)

## Documentation

Sharable project handbook (research, principles, eight quests, session design):

- **[Education ABG project handbook](docs/education-abg-project-handbook.md)** — start here for parents, co-builders, and reviewers  
- [Game design principles (summary)](docs/game-design-guiding-principles.md) · [Canonical principles](principles/kids-games-guiding-principles.md)  
- [Kids profiles & age bands](docs/kids-profiles-age-bands.md) · [Production notes](docs/skill-quest-production-notes.md)

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## 30-minute session (for parents)

1. Open the home screen and tap **Start today's quest** — the 30:00 timer begins (non-punitive).
2. Pick **3–4 quests** from home (eight story games; ~7–10 min each).
3. At ~25 minutes the timer nudges gently; wrap up when the child is ready. Stickers and progress save on this device.

## Build

```bash
npm run build
npm run preview
```