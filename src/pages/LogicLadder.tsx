import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { GameShell } from '../components/GameShell';
import { GameHowToPlay } from '../components/GameHowToPlay';
import { GameOpeningHook } from '../components/GameOpeningHook';
import { GameWinBanner } from '../components/GameWinBanner';
import { StoryScene } from '../components/StoryScene';
import { WhatToDoNow } from '../components/WhatToDoNow';
import { storyFrameFor } from '../data/itemStoryFrames';
import { logicRungsForSession } from '../lib/adaptive';
import { GAME_PRESENTATION } from '../lib/gamePresentation';
import { playSuccessChime } from '../lib/sounds';
import { useProgress } from '../hooks/useProgress';

const META = GAME_PRESENTATION['logic-ladder'];

export function LogicLadder() {
  const { progress, profile, update, miss } = useProgress();
  const rungs = useMemo(
    () => (profile ? logicRungsForSession(profile.band, progress.logicRung) : []),
    [profile, progress.logicRung],
  );
  const [index, setIndex] = useState(0);
  const [hintStep, setHintStep] = useState(0);
  const [feedback, setFeedback] = useState<'idle' | 'yes' | 'try'>('idle');

  const rung = rungs[index];
  if (!rung) {
    return (
      <GameShell title="Logic Ladder League" subtitle={META.shellSubtitle}>
        <GameWinBanner message={META.winLine} stickerLine={META.stickerLine} />
        <Link to="/" className="btn btn-primary">
          Back home
        </Link>
      </GameShell>
    );
  }

  const scene = storyFrameFor(rung.id, rung.prompt);

  const onPick = (correct: boolean) => {
    if (correct) {
      playSuccessChime();
      setFeedback('yes');
      const nextIndex = index + 1;
      if (nextIndex >= rungs.length) {
        update({
          logicRung: progress.logicRung + rungs.length,
          completedGames: { ...progress.completedGames, 'logic-ladder': true },
          stickers: progress.stickers.includes('🪜')
            ? progress.stickers
            : [...progress.stickers, '🪜'],
        });
      } else {
        window.setTimeout(() => {
          setIndex(nextIndex);
          setHintStep(0);
          setFeedback('idle');
        }, 700);
      }
    } else {
      setFeedback('try');
      miss(rung.missTag);
    }
  };

  return (
    <GameShell
      title="Logic Ladder League"
      subtitle={`Step ${index + 1} of ${rungs.length} · ${META.theme}`}
    >
      {index === 0 && <GameOpeningHook hook={META.hook} />}
      <GameHowToPlay title={META.howToTitle} steps={META.howToSteps} />
      <StoryScene>{scene}</StoryScene>
      <WhatToDoNow>{META.whatToDoDefault}</WhatToDoNow>
      <p className="prompt decision-prompt">{rung.prompt}</p>
      <div className="options">
        {rung.options.map((opt) => (
          <button
            key={opt.id}
            type="button"
            className="btn btn-option"
            onClick={() => onPick(opt.correct)}
            disabled={feedback === 'yes'}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {feedback === 'try' && (
        <div className="hint-box" role="status">
          <p>Good try — engineers learn from wobbles. Hint {hintStep + 1}:</p>
          <p>{rung.hints[Math.min(hintStep, rung.hints.length - 1)]}</p>
          {hintStep < rung.hints.length - 1 && (
            <button type="button" className="btn btn-soft" onClick={() => setHintStep((h) => h + 1)}>
              Another hint
            </button>
          )}
        </div>
      )}
      {feedback === 'yes' && <p className="success-pop">Step unlocks — climbing up.</p>}
    </GameShell>
  );
}