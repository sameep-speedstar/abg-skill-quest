import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { GameShell } from '../components/GameShell';
import { GameHowToPlay } from '../components/GameHowToPlay';
import { GameOpeningHook } from '../components/GameOpeningHook';
import { GameWinBanner } from '../components/GameWinBanner';
import { StoryScene } from '../components/StoryScene';
import { WhatToDoNow } from '../components/WhatToDoNow';
import { storyFrameFor } from '../data/itemStoryFrames';
import { factTriosForSession } from '../lib/adaptive';
import { GAME_PRESENTATION } from '../lib/gamePresentation';
import { playSuccessChime } from '../lib/sounds';
import { useProgress } from '../hooks/useProgress';

const META = GAME_PRESENTATION['two-true-one-trick'];

export function TwoTrueOneTrick() {
  const { progress, profile, update, miss } = useProgress();
  const trios = useMemo(
    () => (profile ? factTriosForSession(profile.band, progress.factRound) : []),
    [profile, progress.factRound],
  );
  const [round, setRound] = useState(0);
  const [pick, setPick] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);

  const trio = trios[round];
  const ROUNDS_TO_WIN = 3;

  if (!trio || round >= ROUNDS_TO_WIN) {
    return (
      <GameShell title="Two True, One Trick" subtitle={META.shellSubtitle}>
        <GameWinBanner message={META.winLine} stickerLine={META.stickerLine} />
        <Link to="/" className="btn btn-primary">
          Back home
        </Link>
      </GameShell>
    );
  }

  const scene = storyFrameFor(trio.id, `Campfire topic: ${trio.topic}.`);

  const onReveal = () => {
    if (!pick) return;
    const chosen = trio.facts.find((f) => f.id === pick);
    if (chosen?.isTrick) {
      playSuccessChime();
      update({
        factRound: progress.factRound + 1,
        completedGames:
          round + 1 >= ROUNDS_TO_WIN
            ? { ...progress.completedGames, 'two-true-one-trick': true }
            : progress.completedGames,
        stickers:
          round + 1 >= ROUNDS_TO_WIN && !progress.stickers.includes('🕵️')
            ? [...progress.stickers, '🕵️']
            : progress.stickers,
      });
    } else {
      miss(trio.missTag);
    }
    setRevealed(true);
  };

  const nextRound = () => {
    setPick(null);
    setRevealed(false);
    setRound((r) => r + 1);
  };

  const retryPick = () => {
    setPick(null);
    setRevealed(false);
  };

  const wasTrick = revealed && trio.facts.find((f) => f.id === pick)?.isTrick;

  return (
    <GameShell
      title="Two True, One Trick"
      subtitle={`Round ${round + 1} of ${ROUNDS_TO_WIN} · ${META.theme}`}
    >
      {round === 0 && <GameOpeningHook hook={META.hook} />}
      <GameHowToPlay title={META.howToTitle} steps={META.howToSteps} />
      <StoryScene>{scene}</StoryScene>
      <WhatToDoNow>{META.whatToDoDefault}</WhatToDoNow>
      <div className="options fact-list">
        {trio.facts.map((f) => (
          <button
            key={f.id}
            type="button"
            className={`btn btn-option fact ${pick === f.id ? 'selected' : ''}`}
            onClick={() => !revealed && setPick(f.id)}
          >
            {f.text}
          </button>
        ))}
      </div>
      {!revealed ? (
        <button type="button" className="btn btn-primary" disabled={!pick} onClick={onReveal}>
          Reveal answer
        </button>
      ) : (
        <div className="reveal-box">
          {wasTrick ? (
            <p className="success-pop">You caught the trick.</p>
          ) : (
            <>
              <p className="try-again">Good guess — read the why and try another card.</p>
              <button type="button" className="btn btn-soft" onClick={retryPick}>
                Pick again
              </button>
            </>
          )}
          <p>
            <strong>Why the trick works:</strong> {trio.whyTrick}
          </p>
          {wasTrick && (
            <button type="button" className="btn btn-primary" onClick={nextRound}>
              Next campfire round
            </button>
          )}
        </div>
      )}
    </GameShell>
  );
}