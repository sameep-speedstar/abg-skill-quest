import { useProgress } from '../hooks/useProgress';

export function RepairHowToPlay() {
  const { progress, update } = useProgress();

  return (
    <details
      className="maze-how-to"
      open={!progress.repairHowToSeen}
      onToggle={(e) => {
        if (!(e.target as HTMLDetailsElement).open) {
          update({ repairHowToSeen: true });
        }
      }}
    >
      <summary>How to play (kids + parents)</summary>
      <ol className="maze-how-list">
        <li>
          One role at a time: <strong>Planner 🔎</strong> (what to try first),{' '}
          <strong>Fixer 🔧</strong> (hands-on fix), <strong>Talker 💬</strong> (kind words).
        </li>
        <li>
          Read <strong>What to do now</strong>, look at the big emoji, then tap one button. Wrong
          picks show a hint — you stay on the same step.
        </li>
        <li>
          Finish all three roles to complete the mission. Engineers learn from wobbles — keep
          going!
        </li>
      </ol>
    </details>
  );
}