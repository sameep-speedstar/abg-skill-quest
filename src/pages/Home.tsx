import { Link } from 'react-router-dom';
import { bandLabel } from '../lib/ageBand';
import { ComfortSettings } from '../components/ComfortSettings';
import { SessionTimer } from '../components/SessionTimer';
import { GAME_PRESENTATION } from '../lib/gamePresentation';
import { useProgress } from '../hooks/useProgress';
import type { GameId } from '../types';

const QUESTS: {
  id: GameId;
  path: string;
  emoji: string;
  title: string;
  minutes: string;
}[] = [
  { id: 'logic-ladder', path: '/logic-ladder', emoji: '🪜', title: 'Logic Ladder League', minutes: '~8 min' },
  { id: 'two-true-one-trick', path: '/two-true-one-trick', emoji: '🕵️', title: 'Two True, One Trick', minutes: '~8 min' },
  { id: 'maze-detective', path: '/maze-detective', emoji: '🗺️', title: 'Maze Rules Detective', minutes: '~8 min' },
  { id: 'planet-patrol', path: '/planet-patrol', emoji: '🛸', title: 'Planet Perspective Patrol', minutes: '~8 min' },
  { id: 'story-swap', path: '/story-swap', emoji: '📖', title: 'Story Swap Safari', minutes: '~7 min' },
  { id: 'news-nest', path: '/news-nest', emoji: '🪺', title: 'Sorting News Nest', minutes: '~7 min' },
  { id: 'repair-crew', path: '/repair-crew', emoji: '🔧', title: 'Repair Crew Co-op', minutes: '~8 min' },
  { id: 'coin-corner', path: '/coin-corner', emoji: '🪙', title: 'Coin Corner Critters', minutes: '~7 min' },
];

const ACCENTS = ['#6b6bc4', '#b8899a', '#6aab9e', '#c4a574', '#8a7aa8'];

export function Home() {
  const { progress, profile, update } = useProgress();

  return (
    <div className="page home">
      <header className="hero">
        <p className="eyebrow">
          Hi, {profile?.name ?? 'friend'} · {profile ? bandLabel(profile.band) : ''} · ~30 min quest
        </p>
        <h1>Kids Skill Quest</h1>
        <p className="lead">
          Pick <strong>3–4 story quests</strong> today — each one is a short adventure, not a worksheet.
        </p>
        <SessionTimer
          startedAt={progress.sessionStartedAt}
          onStart={() => update({ sessionStartedAt: Date.now() })}
        />
      </header>

      <ComfortSettings />

      <section className="accent-pick" aria-label="Pick a favorite color">
        <span>Your quest color</span>
        <div className="swatches">
          {ACCENTS.map((c) => (
            <button
              key={c}
              type="button"
              className={`swatch ${progress.accentColor === c ? 'active' : ''}`}
              style={{ background: c }}
              aria-label={`Color ${c}`}
              onClick={() => update({ accentColor: c })}
            />
          ))}
        </div>
      </section>

      <section className="quest-grid">
        {QUESTS.map((q) => {
          const done = progress.completedGames[q.id];
          return (
            <Link key={q.id} to={q.path} className={`quest-card ${done ? 'done' : ''}`}>
              <span className="quest-emoji">{q.emoji}</span>
              <h2>{q.title}</h2>
              <p className="quest-theme">{GAME_PRESENTATION[q.id].theme}</p>
              <p>{GAME_PRESENTATION[q.id].shellSubtitle}</p>
              <span className="quest-meta">{q.minutes}</span>
              {done && <span className="badge">⭐ Cleared this round</span>}
            </Link>
          );
        })}
      </section>

      {progress.stickers.length > 0 && (
        <section className="stickers">
          <h3>Sticker shelf</h3>
          <div className="sticker-row">{progress.stickers.join(' ')}</div>
        </section>
      )}

      <footer className="home-foot">
        <Link to="/welcome" className="switch-kid" state={{ switch: true }}>
          Switch kid profile
        </Link>
        <p>Progress saves on this device only. Take breaks — the timer is gentle.</p>
      </footer>
    </div>
  );
}