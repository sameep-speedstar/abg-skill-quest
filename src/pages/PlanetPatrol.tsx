import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { GameShell } from '../components/GameShell';
import { GameHowToPlay } from '../components/GameHowToPlay';
import { GameOpeningHook } from '../components/GameOpeningHook';
import { GameWinBanner } from '../components/GameWinBanner';
import { StoryScene } from '../components/StoryScene';
import { WhatToDoNow } from '../components/WhatToDoNow';
import { storyFrameFor } from '../data/itemStoryFrames';
import { planetMissionsForSession } from '../lib/adaptive';
import { markGameComplete } from '../lib/questSession';
import { GAME_PRESENTATION } from '../lib/gamePresentation';
import { playSuccessChime } from '../lib/sounds';
import { GAME_STICKERS } from '../types';
import { useProgress } from '../hooks/useProgress';

const META = GAME_PRESENTATION['planet-patrol'];

export function PlanetPatrol() {
  const { progress, profile, update, miss } = useProgress();
  const missions = useMemo(
    () => (profile ? planetMissionsForSession(profile.band, progress.planetIndex) : []),
    [profile, progress.planetIndex],
  );
  const [idx, setIdx] = useState(0);
  const [hintStep, setHintStep] = useState(0);
  const [feedback, setFeedback] = useState<'idle' | 'yes' | 'try'>('idle');

  const m = missions[idx];
  if (!m) {
    return (
      <GameShell title="Planet Perspective Patrol" subtitle={META.shellSubtitle}>
        <GameWinBanner message={META.winLine} stickerLine={META.stickerLine} />
        <Link to="/" className="btn btn-primary">
          Back home
        </Link>
      </GameShell>
    );
  }

  const onPick = (correct: boolean) => {
    if (correct) {
      playSuccessChime();
      setFeedback('yes');
      const next = idx + 1;
      if (next >= missions.length) {
        const sticker = GAME_STICKERS['planet-patrol']!;
        update({
          planetIndex: progress.planetIndex + missions.length,
          ...markGameComplete(progress.completedGames, progress.stickers, 'planet-patrol', sticker),
        });
      } else {
        window.setTimeout(() => {
          setIdx(next);
          setHintStep(0);
          setFeedback('idle');
        }, 600);
      }
    } else {
      setFeedback('try');
      miss(m.missTag);
    }
  };

  return (
    <GameShell
      title="Planet Perspective Patrol"
      subtitle={`Stop ${idx + 1}/${missions.length} · ${m.title}`}
    >
      {idx === 0 && <GameOpeningHook hook={META.hook} />}
      <GameHowToPlay title={META.howToTitle} steps={META.howToSteps} />
      <StoryScene>{storyFrameFor(m.id, m.title)}</StoryScene>
      <WhatToDoNow>{META.whatToDoDefault}</WhatToDoNow>
      <ul className="briefing-list">
        <li>🎖️ Commander: {m.commander}</li>
        <li>🔧 Engineer: {m.engineer}</li>
        <li>👽 Diplomat: {m.diplomat}</li>
      </ul>
      <div className="options">
        {m.plans.map((p) => (
          <button
            key={p.id}
            type="button"
            className="btn btn-option"
            onClick={() => onPick(p.correct)}
            disabled={feedback === 'yes'}
          >
            {p.label}
          </button>
        ))}
      </div>
      {feedback === 'try' && (
        <div className="hint-box">
          <p>Hint {hintStep + 1}:</p>
          <p>{m.hints[Math.min(hintStep, m.hints.length - 1)]}</p>
          {hintStep < m.hints.length - 1 && (
            <button type="button" className="btn btn-soft" onClick={() => setHintStep((h) => h + 1)}>
              Another hint
            </button>
          )}
        </div>
      )}
      {feedback === 'yes' && <p className="success-pop">Plan locked in — mail on its way.</p>}
    </GameShell>
  );
}