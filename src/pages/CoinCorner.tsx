import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { GameShell } from '../components/GameShell';
import { GameHowToPlay } from '../components/GameHowToPlay';
import { GameOpeningHook } from '../components/GameOpeningHook';
import { GameWinBanner } from '../components/GameWinBanner';
import { StoryScene } from '../components/StoryScene';
import { WhatToDoNow } from '../components/WhatToDoNow';
import { storyFrameFor } from '../data/itemStoryFrames';
import { coinRoundsForSession } from '../lib/adaptive';
import { markGameComplete } from '../lib/questSession';
import { GAME_PRESENTATION } from '../lib/gamePresentation';
import { playSuccessChime } from '../lib/sounds';
import { GAME_STICKERS } from '../types';
import { useProgress } from '../hooks/useProgress';

const META = GAME_PRESENTATION['coin-corner'];

export function CoinCorner() {
  const { progress, profile, update, miss } = useProgress();
  const rounds = useMemo(
    () => (profile ? coinRoundsForSession(profile.band, progress.coinIndex) : []),
    [profile, progress.coinIndex],
  );
  const [idx, setIdx] = useState(0);
  const [hintStep, setHintStep] = useState(0);
  const [feedback, setFeedback] = useState<'idle' | 'yes' | 'try'>('idle');

  const r = rounds[idx];
  if (!r) {
    return (
      <GameShell title="Coin Corner Critters" subtitle={META.shellSubtitle}>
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
      if (next >= rounds.length) {
        const sticker = GAME_STICKERS['coin-corner']!;
        update({
          coinIndex: progress.coinIndex + rounds.length,
          ...markGameComplete(progress.completedGames, progress.stickers, 'coin-corner', sticker),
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
      miss(r.missTag);
    }
  };

  return (
    <GameShell title="Coin Corner Critters" subtitle={`Customer ${idx + 1}/${rounds.length} · ${r.title}`}>
      {idx === 0 && <GameOpeningHook hook={META.hook} />}
      <GameHowToPlay title={META.howToTitle} steps={META.howToSteps} />
      <StoryScene>{storyFrameFor(r.id, `Market Day: ${r.title}`)}</StoryScene>
      <WhatToDoNow>{META.whatToDoDefault}</WhatToDoNow>
      <p className="prompt decision-prompt">
        Price: <strong>{r.price}</strong> 🪙 · Customer pays <strong>{r.paid}</strong> 🪙
      </p>
      <div className="options">
        {r.options.map((o) => (
          <button
            key={o.id}
            type="button"
            className="btn btn-option"
            onClick={() => onPick(o.correct)}
            disabled={feedback === 'yes'}
          >
            {o.label}
          </button>
        ))}
      </div>
      {feedback === 'try' && (
        <div className="hint-box">
          <p>{r.hints[Math.min(hintStep, r.hints.length - 1)]}</p>
          {hintStep < r.hints.length - 1 && (
            <button type="button" className="btn btn-soft" onClick={() => setHintStep((h) => h + 1)}>
              Another hint
            </button>
          )}
        </div>
      )}
      {feedback === 'yes' && <p className="success-pop">Fair change — customer smiles.</p>}
    </GameShell>
  );
}