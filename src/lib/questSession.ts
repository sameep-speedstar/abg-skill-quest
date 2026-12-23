import type { MissTag } from '../types';
import { topMissTag } from './storage';

export function sessionPool<T extends { id: string; missTag: MissTag }>(
  pool: T[],
  startIndex: number,
  sessionSize: number,
): T[] {
  const tag = topMissTag();
  const base = pool.slice(startIndex);
  if (!tag || startIndex > 0) return base.slice(0, sessionSize);
  const practice = pool.find((item) => item.missTag === tag);
  if (!practice) return base.slice(0, sessionSize);
  const rest = pool.filter((item) => item.id !== practice.id).slice(startIndex);
  return [practice, ...rest].slice(0, sessionSize);
}

export function markGameComplete(
  completed: Partial<Record<string, boolean>>,
  stickers: string[],
  gameId: string,
  sticker: string,
): { completedGames: typeof completed; stickers: string[] } {
  return {
    completedGames: { ...completed, [gameId]: true },
    stickers: stickers.includes(sticker) ? stickers : [...stickers, sticker],
  };
}