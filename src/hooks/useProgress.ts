import { useCallback, useState } from 'react';
import {
  getActiveProfile,
  loadProgress,
  patchProgress,
  recordMiss,
} from '../lib/storage';
import type { MissTag, ProgressState } from '../types';

export function useProgress() {
  const [tick, setTick] = useState(0);
  const progress = loadProgress();
  const profile = getActiveProfile();

  const refresh = useCallback(() => setTick((t) => t + 1), []);

  const update = useCallback(
    (patch: Partial<ProgressState>) => {
      patchProgress(patch);
      refresh();
    },
    [refresh],
  );

  const miss = useCallback(
    (tag: MissTag) => {
      recordMiss(tag);
      refresh();
    },
    [refresh],
  );

  void tick;

  return { progress, profile, refresh, update, miss };
}