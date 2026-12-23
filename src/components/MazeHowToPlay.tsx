import { useProgress } from '../hooks/useProgress';

export function MazeHowToPlay() {
  const { progress, update } = useProgress();
  const defaultOpen = !progress.mazeHowToSeen;

  return (
    <details
      className="maze-how-to"
      open={defaultOpen}
      onToggle={(e) => {
        if (!(e.target as HTMLDetailsElement).open) {
          update({ mazeHowToSeen: true });
        }
      }}
    >
      <summary>How to play (kids + parents)</summary>
      <ol className="maze-how-list">
        <li>
          Move 🧒 to 🏁 using the arrow buttons or by tapping a <strong>nearby</strong> square you
          can see. ❓ means that spot is too far away right now.
        </li>
        <li>
          Watch <strong>Moves used / budget</strong>. Plain ⬜ tiles usually cost{' '}
          <strong>1</strong> move. Red 🟥 tiles often cost <strong>2</strong>. On ➡️ tiles you may
          only continue to the <strong>right</strong>.
        </li>
        <li>
          When you reach the flag 🏁, guess the <strong>secret rule</strong> that explains what
          happened — then tap &quot;Test my hypothesis.&quot;
        </li>
      </ol>
    </details>
  );
}

export function MazeTileLegend() {
  return (
    <p className="maze-legend" aria-label="Tile legend">
      <span>🚀 start</span>
      <span>🏁 goal</span>
      <span>⬜ walk (1 move)</span>
      <span>🟥 slow? (often 2)</span>
      <span>➡️ arrow right</span>
      <span>❓ too far to see</span>
    </p>
  );
}