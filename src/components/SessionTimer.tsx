import { useEffect, useState } from 'react';
import { useProgress } from '../hooks/useProgress';

const SESSION_MS = 30 * 60 * 1000;

interface Props {
  startedAt: number | null;
  onStart: () => void;
}

export function SessionTimer({ startedAt, onStart }: Props) {
  const { progress } = useProgress();
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!startedAt) {
    return (
      <button type="button" className="btn btn-soft timer-start" onClick={onStart}>
        Start today&apos;s quest (30 min gentle timer)
      </button>
    );
  }

  const elapsed = now - startedAt;
  const remaining = Math.max(0, SESSION_MS - elapsed);
  const mins = Math.floor(remaining / 60000);
  const secs = Math.floor((remaining % 60000) / 1000);
  const gentleNudge =
    !progress.reduceMotion && remaining > 0 && remaining <= 5 * 60 * 1000;
  const done = remaining === 0;

  return (
    <div
      className={`session-timer ${gentleNudge ? 'nudge' : ''} ${done ? 'done' : ''}`}
      role="timer"
      aria-live="polite"
    >
      <span className="timer-label">{done ? 'Great session!' : 'Quest time left'}</span>
      <span className="timer-digits">
        {done ? 'Done' : `${mins}:${secs.toString().padStart(2, '0')}`}
      </span>
      {gentleNudge && !done && <span className="timer-hint">Nice work — wrap up when ready</span>}
    </div>
  );
}