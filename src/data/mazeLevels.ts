import type { AgeBand } from '../types';
import type { MissTag } from '../types';

export type Tile = 'start' | 'goal' | 'plain' | 'red' | 'blue' | 'oneway-right';

export interface MazeLevel {
  id: string;
  title: string;
  rows: number;
  cols: number;
  grid: Tile[][];
  hiddenRule: string;
  ruleChoices: string[];
  correctRuleIndex: number;
  missTag: MissTag;
  vision: number;
  moveBudget?: number;
  /** Shown above grid on this level only (usually band level 1). */
  onboardingLine?: string;
}

const BAND_5_7: MazeLevel[] = [
  {
    id: '57-m1',
    title: 'Level 1 — Red is slow',
    onboardingLine:
      'Tip for detectives: try one red square and watch the move counter jump by 2 instead of 1.',
    rows: 3,
    cols: 3,
    vision: 2,
    moveBudget: 8,
    missTag: 'maze-color-rule',
    hiddenRule: 'Red squares use 2 moves.',
    correctRuleIndex: 0,
    ruleChoices: ['Red tiles cost double moves', 'Blue tiles teleport', 'Goals move'],
    grid: [
      ['start', 'plain', 'goal'],
      ['plain', 'red', 'plain'],
      ['plain', 'plain', 'plain'],
    ],
  },
  {
    id: '57-m2',
    title: 'Level 2 — Arrow path',
    rows: 3,
    cols: 4,
    vision: 2,
    moveBudget: 8,
    missTag: 'maze-oneway',
    hiddenRule: 'Arrow tiles only let you go right.',
    correctRuleIndex: 1,
    ruleChoices: ['Red costs double', 'Arrows go right only', 'Walls vanish'],
    grid: [
      ['start', 'oneway-right', 'plain', 'goal'],
      ['plain', 'plain', 'plain', 'plain'],
      ['plain', 'plain', 'plain', 'plain'],
    ],
  },
  {
    id: '57-m3',
    title: 'Level 3 — Skip red?',
    rows: 4,
    cols: 4,
    vision: 2,
    moveBudget: 10,
    missTag: 'maze-cost',
    hiddenRule: 'Red still costs double — walk around if you can.',
    correctRuleIndex: 0,
    ruleChoices: ['Red tiles cost double moves', 'Blue heals you', 'Fly over tiles'],
    grid: [
      ['start', 'red', 'plain', 'goal'],
      ['plain', 'plain', 'plain', 'plain'],
      ['plain', 'red', 'plain', 'plain'],
      ['plain', 'plain', 'plain', 'plain'],
    ],
  },
  {
    id: '57-m4',
    title: 'Level 4 — Short path',
    rows: 3,
    cols: 5,
    vision: 2,
    moveBudget: 9,
    missTag: 'maze-oneway',
    hiddenRule: 'On arrows you must continue to the right.',
    correctRuleIndex: 1,
    ruleChoices: ['Only blue is safe', 'Arrows force right', 'Start moves'],
    grid: [
      ['start', 'oneway-right', 'oneway-right', 'plain', 'goal'],
      ['plain', 'plain', 'plain', 'plain', 'plain'],
      ['plain', 'plain', 'plain', 'plain', 'plain'],
    ],
  },
  {
    id: '57-m5',
    title: 'Level 5 — Detective',
    rows: 4,
    cols: 4,
    vision: 2,
    moveBudget: 11,
    missTag: 'maze-color-rule',
    hiddenRule: 'Red costs double; plain tiles are normal.',
    correctRuleIndex: 0,
    ruleChoices: ['Red tiles cost double moves', 'All tiles cost zero', 'Goal is hidden'],
    grid: [
      ['start', 'plain', 'red', 'goal'],
      ['plain', 'red', 'plain', 'plain'],
      ['plain', 'plain', 'plain', 'plain'],
      ['plain', 'plain', 'plain', 'plain'],
    ],
  },
];

const BAND_8_10: MazeLevel[] = [
  {
    id: '810-m1',
    title: 'Level 1 — Red costs extra',
    onboardingLine:
      'Parents: kids only see nearby tiles (❓ = fog). Ask them to read moves used after stepping on a red tile.',
    rows: 4,
    cols: 4,
    vision: 2,
    moveBudget: 12,
    missTag: 'maze-color-rule',
    hiddenRule: 'Stepping on a red tile uses 2 moves instead of 1.',
    correctRuleIndex: 0,
    ruleChoices: ['Red tiles cost double moves', 'Blue tiles are teleporters', 'You can only move left'],
    grid: [
      ['start', 'plain', 'red', 'goal'],
      ['plain', 'plain', 'plain', 'plain'],
      ['plain', 'red', 'plain', 'plain'],
      ['plain', 'plain', 'plain', 'plain'],
    ],
  },
  {
    id: '810-m2',
    title: 'Level 2 — One-way arrows',
    rows: 4,
    cols: 5,
    vision: 2,
    moveBudget: 12,
    missTag: 'maze-oneway',
    hiddenRule: 'Arrow tiles only let you continue to the right.',
    correctRuleIndex: 1,
    ruleChoices: ['Red tiles cost double moves', 'Arrow tiles force you to go right', 'Goals move each turn'],
    grid: [
      ['start', 'oneway-right', 'oneway-right', 'plain', 'goal'],
      ['plain', 'plain', 'plain', 'plain', 'plain'],
      ['plain', 'plain', 'plain', 'plain', 'plain'],
      ['plain', 'plain', 'plain', 'plain', 'plain'],
    ],
  },
  {
    id: '810-m3',
    title: 'Level 3 — Red shortcut trap',
    rows: 5,
    cols: 5,
    vision: 2,
    moveBudget: 14,
    missTag: 'maze-cost',
    hiddenRule: 'Red tiles still cost double — the fast-looking red path is a trap!',
    correctRuleIndex: 0,
    ruleChoices: ['Red tiles cost double moves', 'Blue tiles heal you', 'You can walk through walls'],
    grid: [
      ['start', 'red', 'red', 'plain', 'goal'],
      ['plain', 'plain', 'plain', 'red', 'plain'],
      ['plain', 'blue', 'plain', 'plain', 'plain'],
      ['plain', 'plain', 'plain', 'plain', 'plain'],
      ['plain', 'plain', 'plain', 'plain', 'plain'],
    ],
  },
  {
    id: '810-m4',
    title: 'Level 4 — Mixed rules',
    rows: 5,
    cols: 5,
    vision: 2,
    moveBudget: 14,
    missTag: 'maze-oneway',
    hiddenRule: 'Red costs double AND arrow tiles go right only.',
    correctRuleIndex: 2,
    ruleChoices: ['Only blue tiles are safe', 'Goals disappear', 'Red costs double AND arrows go right'],
    grid: [
      ['start', 'oneway-right', 'red', 'oneway-right', 'goal'],
      ['plain', 'plain', 'plain', 'plain', 'plain'],
      ['plain', 'red', 'plain', 'plain', 'plain'],
      ['plain', 'plain', 'plain', 'plain', 'plain'],
      ['plain', 'plain', 'plain', 'plain', 'plain'],
    ],
  },
  {
    id: '810-m5',
    title: 'Level 5 — Long way wins',
    rows: 5,
    cols: 5,
    vision: 2,
    moveBudget: 15,
    missTag: 'maze-cost',
    hiddenRule: 'Red costs double — safest route may be longer.',
    correctRuleIndex: 0,
    ruleChoices: ['Red tiles cost double moves', 'Diagonal moves are free', 'Vision is unlimited'],
    grid: [
      ['start', 'red', 'red', 'plain', 'goal'],
      ['plain', 'plain', 'plain', 'red', 'plain'],
      ['plain', 'plain', 'plain', 'plain', 'plain'],
      ['plain', 'plain', 'plain', 'plain', 'plain'],
      ['plain', 'plain', 'plain', 'plain', 'plain'],
    ],
  },
];

const BAND_11_12: MazeLevel[] = [
  {
    id: '1112-m1',
    title: 'Level 1 — Tight budget',
    onboardingLine:
      'This maze hides a rule about red tiles and your move budget — experiment before you rush to the flag.',
    rows: 5,
    cols: 5,
    vision: 2,
    moveBudget: 11,
    missTag: 'maze-color-rule',
    hiddenRule: 'Red tiles cost double moves.',
    correctRuleIndex: 0,
    ruleChoices: ['Red tiles cost double moves', 'Blue tiles reverse arrows', 'Plain tiles block you'],
    grid: [
      ['start', 'red', 'plain', 'red', 'goal'],
      ['plain', 'plain', 'plain', 'plain', 'plain'],
      ['plain', 'red', 'plain', 'plain', 'plain'],
      ['plain', 'plain', 'plain', 'plain', 'plain'],
      ['plain', 'plain', 'plain', 'plain', 'plain'],
    ],
  },
  {
    id: '1112-m2',
    title: 'Level 2 — Arrow maze',
    rows: 5,
    cols: 6,
    vision: 2,
    moveBudget: 13,
    missTag: 'maze-oneway',
    hiddenRule: 'You must follow arrow direction (right).',
    correctRuleIndex: 1,
    ruleChoices: ['Red heals you', 'Arrow tiles force right', 'Goal teleports'],
    grid: [
      ['start', 'oneway-right', 'oneway-right', 'plain', 'oneway-right', 'goal'],
      ['plain', 'plain', 'plain', 'plain', 'plain', 'plain'],
      ['plain', 'plain', 'plain', 'plain', 'plain', 'plain'],
      ['plain', 'plain', 'plain', 'plain', 'plain', 'plain'],
      ['plain', 'plain', 'plain', 'plain', 'plain', 'plain'],
    ],
  },
  {
    id: '1112-m3',
    title: 'Level 3 — Double rule',
    rows: 5,
    cols: 5,
    vision: 1,
    moveBudget: 14,
    missTag: 'maze-cost',
    hiddenRule: 'Red costs double; vision is only 1 step (harder detective work).',
    correctRuleIndex: 2,
    ruleChoices: ['Only red is safe', 'Arrows go up', 'Red costs double and vision is short'],
    grid: [
      ['start', 'plain', 'red', 'plain', 'goal'],
      ['plain', 'red', 'plain', 'red', 'plain'],
      ['plain', 'plain', 'plain', 'plain', 'plain'],
      ['plain', 'red', 'plain', 'plain', 'plain'],
      ['plain', 'plain', 'plain', 'plain', 'plain'],
    ],
  },
  {
    id: '1112-m4',
    title: 'Level 4 — Trap corridor',
    rows: 5,
    cols: 5,
    vision: 2,
    moveBudget: 12,
    missTag: 'maze-oneway',
    hiddenRule: 'Arrows force right; leaving arrow tile wrong way fails.',
    correctRuleIndex: 1,
    ruleChoices: ['Red is free', 'Arrow tiles force right', 'Goals swap places'],
    grid: [
      ['start', 'oneway-right', 'red', 'oneway-right', 'goal'],
      ['plain', 'plain', 'red', 'plain', 'plain'],
      ['plain', 'plain', 'plain', 'plain', 'plain'],
      ['plain', 'plain', 'plain', 'plain', 'plain'],
      ['plain', 'plain', 'plain', 'plain', 'plain'],
    ],
  },
  {
    id: '1112-m5',
    title: 'Level 5 — Master case',
    rows: 6,
    cols: 6,
    vision: 2,
    moveBudget: 16,
    missTag: 'maze-cost',
    hiddenRule: 'Red costs double AND arrows force right — combine both!',
    correctRuleIndex: 2,
    ruleChoices: ['Blue wins instantly', 'No hidden rules', 'Red double + arrows right'],
    grid: [
      ['start', 'oneway-right', 'red', 'oneway-right', 'plain', 'goal'],
      ['plain', 'plain', 'red', 'plain', 'red', 'plain'],
      ['plain', 'plain', 'plain', 'plain', 'plain', 'plain'],
      ['plain', 'plain', 'plain', 'plain', 'plain', 'plain'],
      ['plain', 'plain', 'plain', 'plain', 'plain', 'plain'],
      ['plain', 'plain', 'plain', 'plain', 'plain', 'plain'],
    ],
  },
];

export const MAZE_BY_BAND: Record<AgeBand, MazeLevel[]> = {
  '5-7': BAND_5_7,
  '8-10': BAND_8_10,
  '11-12': BAND_11_12,
};

export function mazeLevelsForBand(band: AgeBand): MazeLevel[] {
  return MAZE_BY_BAND[band];
}

export const MAZE_LEVELS = BAND_8_10;

export function tileLabel(t: Tile): string {
  switch (t) {
    case 'start':
      return '🚀';
    case 'goal':
      return '🏁';
    case 'red':
      return '🟥';
    case 'blue':
      return '🟦';
    case 'oneway-right':
      return '➡️';
    default:
      return '⬜';
  }
}

export function moveCost(tile: Tile): number {
  return tile === 'red' ? 2 : 1;
}