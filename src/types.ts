export type AgeBand = '5-7' | '8-10' | '11-12';

export type MissTag =
  | 'logic-pattern'
  | 'logic-grid'
  | 'logic-sequence'
  | 'fact-statistic'
  | 'fact-popularity'
  | 'fact-detail'
  | 'maze-color-rule'
  | 'maze-oneway'
  | 'maze-cost'
  | 'perspective-conflict'
  | 'story-order'
  | 'story-viewpoint'
  | 'news-joke'
  | 'news-pretend'
  | 'news-real'
  | 'repair-order'
  | 'repair-talk'
  | 'coin-change'
  | 'coin-value';

export type GameId =
  | 'logic-ladder'
  | 'two-true-one-trick'
  | 'maze-detective'
  | 'planet-patrol'
  | 'story-swap'
  | 'news-nest'
  | 'repair-crew'
  | 'coin-corner';

export interface ProgressState {
  completedGames: Partial<Record<GameId, boolean>>;
  logicRung: number;
  factRound: number;
  mazeLevel: number;
  planetIndex: number;
  storyIndex: number;
  newsIndex: number;
  repairIndex: number;
  coinIndex: number;
  missTags: MissTag[];
  sessionStartedAt: number | null;
  stickers: string[];
  accentColor: string;
  reduceMotion: boolean;
  quietSounds: boolean;
  mazeHowToSeen: boolean;
  repairHowToSeen: boolean;
}

export const DEFAULT_PROGRESS: ProgressState = {
  completedGames: {},
  logicRung: 0,
  factRound: 0,
  mazeLevel: 0,
  planetIndex: 0,
  storyIndex: 0,
  newsIndex: 0,
  repairIndex: 0,
  coinIndex: 0,
  missTags: [],
  sessionStartedAt: null,
  stickers: [],
  accentColor: '#6b6bc4',
  reduceMotion: false,
  quietSounds: true,
  mazeHowToSeen: false,
  repairHowToSeen: false,
};

export interface KidProfile {
  id: string;
  name: string;
  age: number;
  band: AgeBand;
  createdAt: number;
}

export interface AppStorageV2 {
  version: 2;
  activeProfileId: string | null;
  profiles: KidProfile[];
  progressByProfileId: Record<string, ProgressState>;
}

export const MAX_PROFILES = 12;

export const GAME_STICKERS: Partial<Record<GameId, string>> = {
  'logic-ladder': '🪜',
  'two-true-one-trick': '🕵️',
  'maze-detective': '🗺️',
  'planet-patrol': '🛸',
  'story-swap': '📖',
  'news-nest': '🪺',
  'repair-crew': '🔧',
  'coin-corner': '🪙',
};