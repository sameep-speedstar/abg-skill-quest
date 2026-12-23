import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { GameShell } from '../components/GameShell';
import { GameHowToPlay } from '../components/GameHowToPlay';
import { GameOpeningHook } from '../components/GameOpeningHook';
import { GameWinBanner } from '../components/GameWinBanner';
import { StoryScene } from '../components/StoryScene';
import { WhatToDoNow } from '../components/WhatToDoNow';
import { storyFrameFor } from '../data/itemStoryFrames';
import { newsItemsForSession } from '../lib/adaptive';
import type { NestKind } from '../data/newsNest';
import { markGameComplete } from '../lib/questSession';
import { GAME_PRESENTATION } from '../lib/gamePresentation';
import { playSuccessChime } from '../lib/sounds';
import { GAME_STICKERS } from '../types';
import { useProgress } from '../hooks/useProgress';

const NESTS: { id: NestKind; label: string }[] = [
  { id: 'real', label: '✅ Really happened' },
  { id: 'pretend', label: '🎭 Pretend story' },
  { id: 'joke', label: '😄 Joke' },
];

const META = GAME_PRESENTATION['news-nest'];

export function NewsNest() {
  const { progress, profile, update, miss } = useProgress();
  const items = useMemo(
    () => (profile ? newsItemsForSession(profile.band, progress.newsIndex) : []),
    [profile, progress.newsIndex],
  );
  const [idx, setIdx] = useState(0);
  const [hintStep, setHintStep] = useState(0);
  const [showWhy, setShowWhy] = useState(false);
  const [lastOk, setLastOk] = useState(false);

  const item = items[idx];
  if (!item) {
    return (
      <GameShell title="Sorting News Nest" subtitle={META.shellSubtitle}>
        <GameWinBanner message={META.winLine} stickerLine={META.stickerLine} />
        <Link to="/" className="btn btn-primary">
          Back home
        </Link>
      </GameShell>
    );
  }

  const onNest = (nest: NestKind) => {
    const ok = nest === item.correctNest;
    if (ok) {
      playSuccessChime();
    } else {
      miss(item.missTag);
    }
    setLastOk(ok);
    setShowWhy(true);
  };

  const nextItem = () => {
    const next = idx + 1;
    if (next >= items.length) {
      const sticker = GAME_STICKERS['news-nest']!;
      update({
        newsIndex: progress.newsIndex + items.length,
        ...markGameComplete(progress.completedGames, progress.stickers, 'news-nest', sticker),
      });
    }
    setIdx(next);
    setHintStep(0);
    setShowWhy(false);
  };

  const tryAgain = () => {
    setShowWhy(false);
  };

  return (
    <GameShell title="Sorting News Nest" subtitle={`Bulletin ${idx + 1}/${items.length} · ${META.theme}`}>
      {idx === 0 && <GameOpeningHook hook={META.hook} />}
      <GameHowToPlay title={META.howToTitle} steps={META.howToSteps} />
      <StoryScene>{storyFrameFor(item.id, '')}</StoryScene>
      <WhatToDoNow>{META.whatToDoDefault}</WhatToDoNow>
      <p className="news-card-text">{item.text}</p>
      {!showWhy ? (
        <div className="nest-row">
          {NESTS.map((n) => (
            <button key={n.id} type="button" className="btn btn-soft nest-btn" onClick={() => onNest(n.id)}>
              {n.label}
            </button>
          ))}
        </div>
      ) : (
        <div className="reveal-box">
          {lastOk ? <p className="success-pop">Right nest!</p> : <p className="try-again">Good try — read why, then pick again.</p>}
          <p>{item.why}</p>
          {lastOk ? (
            <button type="button" className="btn btn-primary" onClick={nextItem}>
              {idx + 1 >= items.length ? 'Finish edition' : 'Next bulletin'}
            </button>
          ) : (
            <button type="button" className="btn btn-primary" onClick={tryAgain}>
              Sort again
            </button>
          )}
        </div>
      )}
      {!showWhy && (
        <div className="hint-box">
          <p>Hint {hintStep + 1}:</p>
          <p>{item.hints[Math.min(hintStep, item.hints.length - 1)]}</p>
          {hintStep < item.hints.length - 1 && (
            <button type="button" className="btn btn-soft" onClick={() => setHintStep((h) => h + 1)}>
              Another hint
            </button>
          )}
        </div>
      )}
    </GameShell>
  );
}