import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { GameShell } from '../components/GameShell';
import { GameHowToPlay } from '../components/GameHowToPlay';
import { GameOpeningHook } from '../components/GameOpeningHook';
import { GameWinBanner } from '../components/GameWinBanner';
import { StoryScene } from '../components/StoryScene';
import { WhatToDoNow } from '../components/WhatToDoNow';
import { storyFrameFor } from '../data/itemStoryFrames';
import { storyRoundsForSession } from '../lib/adaptive';
import { markGameComplete } from '../lib/questSession';
import { GAME_PRESENTATION } from '../lib/gamePresentation';
import { playSuccessChime } from '../lib/sounds';
import { GAME_STICKERS } from '../types';
import { useProgress } from '../hooks/useProgress';

function orderLabel(cards: string[]) {
  return cards.join(' → ');
}

function orderChoices(correct: string[]) {
  const wrong1 = [correct[1], correct[0], correct[2]];
  const wrong2 = [correct[2], correct[1], correct[0]];
  const opts = [
    { id: 'c', label: orderLabel(correct), correct: true },
    { id: 'w1', label: orderLabel(wrong1), correct: false },
    { id: 'w2', label: orderLabel(wrong2), correct: false },
  ];
  return opts.sort(() => Math.random() - 0.5);
}

const META = GAME_PRESENTATION['story-swap'];

export function StorySwap() {
  const { progress, profile, update, miss } = useProgress();
  const rounds = useMemo(
    () => (profile ? storyRoundsForSession(profile.band, progress.storyIndex) : []),
    [profile, progress.storyIndex],
  );
  const [idx, setIdx] = useState(0);
  const [hintStep, setHintStep] = useState(0);
  const [feedback, setFeedback] = useState<'idle' | 'yes' | 'try'>('idle');
  const choices = useMemo(() => (rounds[idx] ? orderChoices(rounds[idx].cards) : []), [rounds, idx]);

  const r = rounds[idx];
  if (!r) {
    return (
      <GameShell title="Story Swap Safari" subtitle={META.shellSubtitle}>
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
        const sticker = GAME_STICKERS['story-swap']!;
        update({
          storyIndex: progress.storyIndex + rounds.length,
          ...markGameComplete(progress.completedGames, progress.stickers, 'story-swap', sticker),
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
    <GameShell title="Story Swap Safari" subtitle={`Tale ${idx + 1}/${rounds.length} · ${r.title}`}>
      {idx === 0 && <GameOpeningHook hook={META.hook} />}
      <GameHowToPlay title={META.howToTitle} steps={META.howToSteps} />
      <StoryScene>{storyFrameFor(r.id, r.title)}</StoryScene>
      <p className="prompt">
        📖 Telling the story as: <strong>{r.viewpoint}</strong>
      </p>
      <WhatToDoNow>{META.whatToDoDefault}</WhatToDoNow>
      <div className="options">
        {choices.map((c) => (
          <button
            key={c.id}
            type="button"
            className="btn btn-option"
            onClick={() => onPick(c.correct)}
            disabled={feedback === 'yes'}
          >
            {c.label}
          </button>
        ))}
      </div>
      {feedback === 'try' && (
        <div className="hint-box">
          <p>Hint {hintStep + 1}:</p>
          <p>{r.hints[Math.min(hintStep, r.hints.length - 1)]}</p>
          {hintStep < r.hints.length - 1 && (
            <button type="button" className="btn btn-soft" onClick={() => setHintStep((h) => h + 1)}>
              Another hint
            </button>
          )}
        </div>
      )}
      {feedback === 'yes' && <p className="success-pop">Story flows from their eyes.</p>}
    </GameShell>
  );
}