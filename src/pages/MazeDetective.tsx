import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { GameShell } from '../components/GameShell';
import { GameOpeningHook } from '../components/GameOpeningHook';
import { GameWinBanner } from '../components/GameWinBanner';
import { StoryScene } from '../components/StoryScene';
import { WhatToDoNow } from '../components/WhatToDoNow';
import { MazeHowToPlay, MazeTileLegend } from '../components/MazeHowToPlay';
import { storyFrameFor } from '../data/itemStoryFrames';
import { moveCost, tileLabel, type MazeLevel, type Tile } from '../data/mazeLevels';
import { mazeLevelsForSession } from '../lib/adaptive';
import { GAME_PRESENTATION } from '../lib/gamePresentation';
import { playSuccessChime } from '../lib/sounds';
import { useProgress } from '../hooks/useProgress';

const META = GAME_PRESENTATION['maze-detective'];

type Pos = { r: number; c: number };

export function MazeDetective() {
  const { progress, profile, update, miss } = useProgress();
  const levels = useMemo(
    () => (profile ? mazeLevelsForSession(profile.band, progress.mazeLevel) : []),
    [profile, progress.mazeLevel],
  );
  const [levelIdx, setLevelIdx] = useState(0);
  const level = levels[levelIdx];

  const findStart = (lvl: MazeLevel): Pos => {
    for (let r = 0; r < lvl.rows; r++) {
      for (let c = 0; c < lvl.cols; c++) {
        if (lvl.grid[r][c] === 'start') return { r, c };
      }
    }
    return { r: 0, c: 0 };
  };

  const [pos, setPos] = useState<Pos>(() => (level ? findStart(level) : { r: 0, c: 0 }));
  const [moves, setMoves] = useState(0);
  const budget = level?.moveBudget ?? 12;
  const [hypothesis, setHypothesis] = useState<number | null>(null);
  const [phase, setPhase] = useState<'play' | 'guess' | 'won'>('play');

  if (!level) {
    return (
      <GameShell title="Maze Rules Detective" subtitle={META.shellSubtitle}>
        <GameWinBanner message={META.winLine} stickerLine={META.stickerLine} />
        <Link to="/" className="btn btn-primary">
          Back home
        </Link>
      </GameShell>
    );
  }

  const resetLevel = () => {
    setPos(findStart(level));
    setMoves(0);
    setHypothesis(null);
    setPhase('play');
  };

  const atGoal = level.grid[pos.r]?.[pos.c] === 'goal';

  const tryMove = (nr: number, nc: number) => {
    if (phase !== 'play') return;
    const tile = level.grid[nr]?.[nc] as Tile | undefined;
    if (!tile) return;

    const dc = nc - pos.c;
    const current = level.grid[pos.r][pos.c];
    if (current === 'oneway-right' && dc !== 1) return;

    const cost = moveCost(tile);
    if (moves + cost > budget) return;
    setMoves((m) => m + cost);
    setPos({ r: nr, c: nc });
    if (tile === 'goal') setPhase('guess');
  };

  const submitRule = () => {
    if (hypothesis === null) return;
    const correct = hypothesis === level.correctRuleIndex;
    if (correct) {
      playSuccessChime();
      setPhase('won');
      const newMazeLevel = progress.mazeLevel + 1;
      const sessionDone = levelIdx + 1 >= levels.length;
      update({
        mazeLevel: newMazeLevel,
        ...(sessionDone
          ? {
              completedGames: { ...progress.completedGames, 'maze-detective': true },
              stickers: progress.stickers.includes('🗺️')
                ? progress.stickers
                : [...progress.stickers, '🗺️'],
            }
          : {}),
      });
    } else {
      miss(level.missTag);
      setPhase('play');
      setHypothesis(null);
      setPos(findStart(level));
      setMoves(0);
    }
  };

  const visible = (r: number, c: number) => {
    return Math.abs(r - pos.r) + Math.abs(c - pos.c) <= level.vision;
  };

  const nextLevel = () => {
    setLevelIdx((i) => i + 1);
    resetLevel();
  };

  return (
    <GameShell title="Maze Rules Detective" subtitle={`${META.theme} · ${level.title}`}>
      {levelIdx === 0 && phase === 'play' && moves === 0 && <GameOpeningHook hook={META.hook} />}
      <MazeHowToPlay />
      <StoryScene>{storyFrameFor(level.id, level.title)}</StoryScene>
      <WhatToDoNow>{META.whatToDoDefault}</WhatToDoNow>
      <MazeTileLegend />
      <div
        className={`maze-move-hud ${moves / budget >= 0.75 ? 'maze-move-hud-tight' : ''}`}
        role="status"
        aria-live="polite"
        aria-label={`Moves used ${moves} of ${budget}`}
      >
        <span className="maze-move-label">Moves used</span>
        <span className="maze-move-value">
          <strong>{moves}</strong>
          <span className="maze-move-sep">/</span>
          <span className="maze-move-budget">{budget}</span>
        </span>
      </div>
      {level.onboardingLine && (
        <p className="maze-onboarding calm-win">{level.onboardingLine}</p>
      )}

      <div
        className="maze-grid"
        style={{ gridTemplateColumns: `repeat(${level.cols}, minmax(2.5rem, 1fr))` }}
      >
        {level.grid.map((row, r) =>
          row.map((tile, c) => {
            const isPlayer = pos.r === r && pos.c === c;
            const seen = visible(r, c);
            return (
              <button
                key={`${r}-${c}`}
                type="button"
                className={`maze-cell ${isPlayer ? 'player' : ''} ${!seen ? 'fog' : ''}`}
                onClick={() => tryMove(r, c)}
                disabled={!seen || phase !== 'play'}
                aria-label={`tile ${r} ${c}`}
              >
                {isPlayer ? '🧭' : seen ? tileLabel(tile) : '❓'}
              </button>
            );
          }),
        )}
      </div>

      <MovePad pos={pos} onMove={tryMove} />

      {atGoal && phase === 'guess' && (
        <div className="hypothesis-box">
          <p>What rule was governing this maze?</p>
          {level.ruleChoices.map((choice, i) => (
            <button
              key={choice}
              type="button"
              className={`btn btn-option ${hypothesis === i ? 'selected' : ''}`}
              onClick={() => setHypothesis(i)}
            >
              {choice}
            </button>
          ))}
          <button type="button" className="btn btn-primary" onClick={submitRule}>
            Test my hypothesis
          </button>
        </div>
      )}

      {phase === 'won' && (
        <div className="reveal-box">
          <p className="success-pop">Level cleared. Rule: {level.hiddenRule}</p>
          <button type="button" className="btn btn-primary" onClick={nextLevel}>
            Next level
          </button>
        </div>
      )}

      <button type="button" className="btn btn-soft" onClick={resetLevel}>
        Reset try
      </button>
    </GameShell>
  );
}

function MovePad({
  pos,
  onMove,
}: {
  pos: Pos;
  onMove: (r: number, c: number) => void;
}) {
  const go = (dr: number, dc: number) => onMove(pos.r + dr, pos.c + dc);
  return (
    <div className="d-pad" aria-label="Move one step">
      <button type="button" onClick={() => go(-1, 0)}>
        ↑
      </button>
      <div className="d-pad-row">
        <button type="button" onClick={() => go(0, -1)}>
          ←
        </button>
        <span />
        <button type="button" onClick={() => go(0, 1)}>
          →
        </button>
      </div>
      <button type="button" onClick={() => go(1, 0)}>
        ↓
      </button>
    </div>
  );
}