import { useProgress } from '../hooks/useProgress';

export function ComfortSettings({ compact = false }: { compact?: boolean }) {
  const { progress, update } = useProgress();

  return (
    <fieldset className={`comfort-settings ${compact ? 'compact' : ''}`}>
      <legend>{compact ? 'Comfort' : 'Comfort settings'}</legend>
      <label className="comfort-toggle">
        <input
          type="checkbox"
          checked={progress.reduceMotion}
          onChange={(e) => update({ reduceMotion: e.target.checked })}
        />
        <span>Reduce motion</span>
      </label>
      <label className="comfort-toggle">
        <input
          type="checkbox"
          checked={progress.quietSounds}
          onChange={(e) => update({ quietSounds: e.target.checked })}
        />
        <span>Quiet sounds</span>
      </label>
    </fieldset>
  );
}