import type { AgeBand } from '../types';
import type { MissTag } from '../types';

export interface LogicRung {
  id: string;
  title: string;
  prompt: string;
  missTag: MissTag;
  hints: string[];
  options: { id: string; label: string; correct: boolean }[];
}

const BAND_5_7: LogicRung[] = [
  {
    id: '57-lights',
    title: 'Light pattern',
    prompt: '🔴 🟢 🔴 🟢 — what comes next?',
    missTag: 'logic-pattern',
    hints: ['Colors take turns.', 'Red, green, red, green…', 'After green comes red!'],
    options: [
      { id: 'r', label: '🔴 Red', correct: true },
      { id: 'g', label: '🟢 Green', correct: false },
      { id: 'b', label: '🔵 Blue', correct: false },
    ],
  },
  {
    id: '57-big',
    title: 'Big or small?',
    prompt: 'Which one is BIG? 🐜 🐘 🐜',
    missTag: 'logic-grid',
    hints: ['Look at size.', 'An elephant is huge!', 'Pick the elephant.'],
    options: [
      { id: 'a', label: '🐜 Ant', correct: false },
      { id: 'b', label: '🐘 Elephant', correct: true },
      { id: 'c', label: '🐜 Another ant', correct: false },
    ],
  },
  {
    id: '57-shape',
    title: 'Round things',
    prompt: 'Which shape is round like a ball?',
    missTag: 'logic-grid',
    hints: ['A ball has no corners.', 'A circle is round.', 'Pick the circle!'],
    options: [
      { id: 'sq', label: '⬜ Square', correct: false },
      { id: 'ci', label: '⚪ Circle', correct: true },
      { id: 'tri', label: '🔺 Triangle', correct: false },
    ],
  },
  {
    id: '57-count',
    title: 'Count along',
    prompt: '1, 2, 3 — what number is next?',
    missTag: 'logic-sequence',
    hints: ['Count on your fingers.', 'After 3 comes…', '4!'],
    options: [
      { id: '3', label: '3', correct: false },
      { id: '4', label: '4', correct: true },
      { id: '5', label: '5', correct: false },
    ],
  },
  {
    id: '57-rock',
    title: 'Safe step',
    prompt: 'Only step on 🪨. Which is safe?',
    missTag: 'logic-pattern',
    hints: ['Water is not safe.', 'Rocks are safe.', 'Pick the rock!'],
    options: [
      { id: 'w', label: '💧 Water', correct: false },
      { id: 'r', label: '🪨 Rock', correct: true },
      { id: 'g', label: '🌿 Grass', correct: false },
    ],
  },
];

const BAND_8_10: LogicRung[] = [
  {
    id: '810-lights',
    title: 'Warm-up lights',
    prompt: 'Which light comes next? 🔴 🟢 🔴 🟢',
    missTag: 'logic-pattern',
    hints: [
      'Look at the colors — do they switch back and forth?',
      'The pattern alternates: red, green, red, green…',
      'After green, red comes next — pick the red light!',
    ],
    options: [
      { id: 'r', label: '🔴 Red', correct: true },
      { id: 'g', label: '🟢 Green', correct: false },
      { id: 'b', label: '🔵 Blue', correct: false },
    ],
  },
  {
    id: '810-seq',
    title: 'Number neighbors',
    prompt: '3, 5, 7, 9 — what number comes next?',
    missTag: 'logic-sequence',
    hints: ['What is the same between each jump?', 'Each number is 2 bigger.', '9 + 2 = 11'],
    options: [
      { id: '10', label: '10', correct: false },
      { id: '11', label: '11', correct: true },
      { id: '12', label: '12', correct: false },
    ],
  },
  {
    id: '810-odd',
    title: 'Who fits?',
    prompt: 'Four sides on each EXCEPT one. Odd one out?',
    missTag: 'logic-grid',
    hints: ['Count sides.', 'Triangles have 3.', 'Triangle!'],
    options: [
      { id: 'sq', label: '⬜ Square', correct: false },
      { id: 'rect', label: '▭ Rectangle', correct: false },
      { id: 'tri', label: '🔺 Triangle', correct: true },
    ],
  },
  {
    id: '810-river',
    title: 'River stepping',
    prompt: 'Only 🪨 rocks are safe. Best next step?',
    missTag: 'logic-pattern',
    hints: ['No water.', 'Follow the rock line.', 'Middle rock!'],
    options: [
      { id: 'w', label: '💧 Water', correct: false },
      { id: 'r', label: '🪨 Middle rock', correct: true },
      { id: 's', label: '🌿 Grass', correct: false },
    ],
  },
  {
    id: '810-grid',
    title: 'Attribute grid',
    prompt: 'Big + Striped + Round — which fits ALL?',
    missTag: 'logic-grid',
    hints: ['Check one clue at a time.', 'Big AND striped AND round.', 'Beach ball!'],
    options: [
      { id: 'a', label: '🐝 Small bee', correct: false },
      { id: 'b', label: '🏐 Big striped ball', correct: true },
      { id: 'c', label: '🐘 Elephant', correct: false },
    ],
  },
];

const BAND_11_12: LogicRung[] = [
  {
    id: '1112-fib',
    title: 'Number weave',
    prompt: '1, 1, 2, 3, 5 — what comes next?',
    missTag: 'logic-sequence',
    hints: ['Each number can add the one before it.', '3 + 5 = ?', '8 is next.'],
    options: [
      { id: '6', label: '6', correct: false },
      { id: '8', label: '8', correct: true },
      { id: '10', label: '10', correct: false },
    ],
  },
  {
    id: '1112-combo',
    title: 'Combo rule',
    prompt: 'Start 🔵, then ⭐, then 🔵. Full set?',
    missTag: 'logic-sequence',
    hints: ['Order matters.', 'Blue, star, blue.', '🔵 ⭐ 🔵'],
    options: [
      { id: 'x', label: '🔵 ⭐ 🔵', correct: true },
      { id: 'y', label: '⭐ 🔵 🔵', correct: false },
      { id: 'z', label: '🔵 🔵 ⭐', correct: false },
    ],
  },
  {
    id: '1112-abc',
    title: 'Letter pattern',
    prompt: 'A, B, C, A, B, C — what letter is next?',
    missTag: 'logic-pattern',
    hints: ['The trio repeats.', 'After C the pattern restarts.', 'A'],
    options: [
      { id: 'a', label: 'A', correct: true },
      { id: 'd', label: 'D', correct: false },
      { id: 'b', label: 'B', correct: false },
    ],
  },
  {
    id: '1112-venn',
    title: 'Two rules',
    prompt: 'Items must be 🔷 shape AND cold-themed. Which fits?',
    missTag: 'logic-grid',
    hints: ['Diamond shape is 🔷.', 'Snowflake is cold.', 'Blue diamond snowflake tile!'],
    options: [
      { id: 'a', label: '🔷 Sun tile', correct: false },
      { id: 'b', label: '🔷 Snow tile', correct: true },
      { id: 'c', label: '🔶 Snow tile', correct: false },
    ],
  },
  {
    id: '1112-deduce',
    title: 'If-then step',
    prompt: 'Rule: if you see ⭐, next step must be 🔵. After ⭐ you should pick…',
    missTag: 'logic-sequence',
    hints: ['Follow the if-then rule.', 'Star forces blue next.', 'Blue!'],
    options: [
      { id: 'r', label: '🔴 Red', correct: false },
      { id: 'b', label: '🔵 Blue', correct: true },
      { id: 'g', label: '🟢 Green', correct: false },
    ],
  },
];

export const LOGIC_BY_BAND: Record<AgeBand, LogicRung[]> = {
  '5-7': BAND_5_7,
  '8-10': BAND_8_10,
  '11-12': BAND_11_12,
};

export function logicRungsForBand(band: AgeBand): LogicRung[] {
  return LOGIC_BY_BAND[band];
}

/** @deprecated use logicRungsForBand */
export const LOGIC_RUNGS = BAND_8_10;