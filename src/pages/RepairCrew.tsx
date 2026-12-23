import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { GameShell } from '../components/GameShell';
import { GameOpeningHook } from '../components/GameOpeningHook';
import { GameWinBanner } from '../components/GameWinBanner';
import { StoryScene } from '../components/StoryScene';
import { RepairHowToPlay } from '../components/RepairHowToPlay';
import { storyFrameFor } from '../data/itemStoryFrames';
import { ROLE_LABELS } from '../data/repairCrew';
import { GAME_PRESENTATION } from '../lib/gamePresentation';
import { repairMissionsForSession } from '../lib/adaptive';
import { markGameComplete } from '../lib/questSession';
import { playSuccessChime } from '../lib/sounds';
import { GAME_STICKERS, type AgeBand } from '../types';
import { useProgress } from '../hooks/useProgress';

function softFailureBand(band: AgeBand | undefined) {
  return band === '5-7' || band === '8-10';
}

const META = GAME_PRESENTATION['repair-crew'];

export function RepairCrew() {
  const { progress, profile, update, miss } = useProgress();
  const missions = useMemo(
    () => (profile ? repairMissionsForSession(profile.band, progress.repairIndex) : []),
    [profile, progress.repairIndex],
  );
  const [mIdx, setMIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [tryFeedback, setTryFeedback] = useState<string | null>(null);

  const mission = missions[mIdx];
  if (!mission) {
    return (
      <GameShell title="Repair Crew Co-op" subtitle={META.shellSubtitle}>
        <GameWinBanner message={META.winLine} stickerLine={META.stickerLine} />
        <Link to="/" className="btn btn-primary">
          Back home
        </Link>
      </GameShell>
    );
  }

  const step = mission.steps[stepIdx];
  const role = ROLE_LABELS[step.role];

  const onPick = (correct: boolean, stepHint: string) => {
    if (!correct) {
      miss(mission.missTag);
      setTryFeedback(stepHint);
      return;
    }
    setTryFeedback(null);
    playSuccessChime();
    const nextStep = stepIdx + 1;
    if (nextStep >= mission.steps.length) {
      const nextMission = mIdx + 1;
      if (nextMission >= missions.length) {
        const sticker = GAME_STICKERS['repair-crew']!;
        update({
          repairIndex: progress.repairIndex + missions.length,
          ...markGameComplete(progress.completedGames, progress.stickers, 'repair-crew', sticker),
        });
      }
      setMIdx(nextMission);
      setStepIdx(0);
    } else {
      setStepIdx(nextStep);
    }
  };

  return (
    <GameShell
      title="Repair Crew Co-op"
      subtitle={`Mission ${mIdx + 1}/${missions.length} · ${META.theme}`}
    >
      {mIdx === 0 && stepIdx === 0 && <GameOpeningHook hook={META.hook} />}
      <RepairHowToPlay />
      <StoryScene>{storyFrameFor(mission.id, `${mission.sceneEmoji} ${mission.title}`)}</StoryScene>
      {mission.onboardingLine && mIdx === 0 && stepIdx === 0 && (
        <p className="maze-onboarding calm-win">{mission.onboardingLine}</p>
      )}

      <div className="repair-role-row" aria-label="Crew roles">
        {(Object.keys(ROLE_LABELS) as (keyof typeof ROLE_LABELS)[]).map((key) => {
          const r = ROLE_LABELS[key];
          const active = key === step.role;
          return (
            <span key={key} className={`repair-role-badge ${r.css} ${active ? 'active' : ''}`}>
              {r.emoji} {r.badge}
            </span>
          );
        })}
      </div>

      <p className="repair-your-job">
        Your job right now: <strong>{role.badge}</strong> {role.emoji}
      </p>

      <p className="repair-scene" aria-hidden="true">
        {step.situationEmoji}
      </p>
      <p className="repair-what">
        <span className="repair-what-label">What to do now:</span> {step.whatToDo}
      </p>

      <div className="options repair-options">
        {step.options.map((o) => (
          <button
            key={o.id}
            type="button"
            className="btn btn-option repair-option"
            onClick={() => onPick(o.correct, step.stepHint)}
          >
            <span className="repair-opt-icon" aria-hidden="true">
              {o.icon}
            </span>
            <span>{o.label}</span>
          </button>
        ))}
      </div>

      {tryFeedback && (
        <div className="hint-box" role="status">
          <p>Good try — {tryFeedback}</p>
          {softFailureBand(profile?.band) && (
            <p className="repair-safe">You can pick again. Same step — no restart.</p>
          )}
        </div>
      )}
    </GameShell>
  );
}