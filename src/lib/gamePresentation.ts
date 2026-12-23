import type { GameId } from '../types';

export interface GamePresentation {
  theme: string;
  hook: string;
  shellSubtitle: string;
  howToTitle: string;
  howToSteps: string[];
  whatToDoDefault: string;
  winLine: string;
  stickerLine: string;
}

export const GAME_PRESENTATION: Record<GameId, GamePresentation> = {
  'logic-ladder': {
    theme: 'Temple Steps',
    hook: 'You are a young explorer at the Temple of Turnstones. Each step unlocks only when you spot the right pattern.',
    shellSubtitle: 'Climb the temple — one smart step at a time',
    howToTitle: 'How to play — Temple Steps',
    howToSteps: [
      'Read the short scene, then the question.',
      'Tap one answer. Wrong tries are fine — hints appear.',
      'Clear every step before the temple door opens.',
    ],
    whatToDoDefault: 'Pick the answer that fits the story clue.',
    winLine: 'The temple door glows — you earned the ladder sticker!',
    stickerLine: '🪜 Temple path cleared!',
  },
  'two-true-one-trick': {
    theme: 'Jungle Camp Facts',
    hook: 'Night at jungle camp! Ranger Ro shares three “facts” by the fire — two are true, one is a trick.',
    shellSubtitle: 'Spot the trick before the fire goes out',
    howToTitle: 'How to play — Campfire check',
    howToSteps: [
      'Listen to all three cards.',
      'Tap the fact you think is the trick.',
      'Hit Reveal to see why — then try the next round.',
    ],
    whatToDoDefault: 'Tap the trick fact, then reveal why.',
    winLine: 'Sharp eyes — the trick facts did not fool you.',
    stickerLine: '🕵️ Campfire detective!',
  },
  'maze-detective': {
    theme: 'Fog Forest Trail',
    hook: 'Explorer Kit is lost in a foggy forest. You only see nearby tiles — discover the secret trail rule to reach the flag.',
    shellSubtitle: 'Guide the explorer through the mist',
    howToTitle: 'How to play — Fog Forest',
    howToSteps: [
      'Tap tiles or arrows to move. Watch Moves used.',
      'Reach the flag, then pick which hidden rule was true.',
      'Wrong rule guess? You retry the same map — no shame.',
    ],
    whatToDoDefault: 'Move toward the flag, then name the forest rule.',
    winLine: 'The fog lifts — forest sticker earned!',
    stickerLine: '🗺️ Trail master!',
  },
  'planet-patrol': {
    theme: 'Space Mail Route',
    hook: 'Cadet, three crewmates disagree on the mail route. Blend their briefings into one plan the whole ship likes.',
    shellSubtitle: 'Deliver packages across the stars',
    howToTitle: 'How to play — Mail route',
    howToSteps: [
      'Read Commander, Engineer, and Diplomat notes.',
      'Pick the plan that respects safety and kindness.',
      'Hints help if plans clash.',
    ],
    whatToDoDefault: 'Choose the plan that fits ALL three briefings.',
    winLine: 'Packages delivered — orbit sticker!',
    stickerLine: '🛸 Mail route hero!',
  },
  'story-swap': {
    theme: 'Safari Viewpoint Trail',
    hook: 'On safari, every animal sees the day differently. Put the scenes in order that matches who is telling the story.',
    shellSubtitle: 'Reorder the day through their eyes',
    howToTitle: 'How to play — Safari viewpoints',
    howToSteps: [
      'See whose eyes you are using (ant, tree, goalie…).',
      'Tap the scene order that matches that view.',
      'Stories can start in the middle for some creatures!',
    ],
    whatToDoDefault: 'Tap the scene order that matches this viewpoint.',
    winLine: 'Every viewpoint heard — safari sticker!',
    stickerLine: '📖 Story path found!',
  },
  'news-nest': {
    theme: 'Camp Reporter Desk',
    hook: 'You are the Camp Reporter. Sort each bulletin into the right nest before the morning edition prints.',
    shellSubtitle: 'Real, pretend, or joke?',
    howToTitle: 'How to play — Camp Reporter',
    howToSteps: [
      'Read the bulletin card.',
      'Tap Really happened, Pretend story, or Joke.',
      'Read why — then sort the next card.',
    ],
    whatToDoDefault: 'Which nest fits this bulletin?',
    winLine: 'Edition printed — nest sticker!',
    stickerLine: '🪺 Reporter badge!',
  },
  'repair-crew': {
    theme: 'Neighborhood Fix Team',
    hook: 'You are on the Repair Crew! Every job has three beats: plan, fix, and kind words — one role at a time.',
    shellSubtitle: 'Planner, Fixer, Talker — team up',
    howToTitle: 'How to play — Repair Crew',
    howToSteps: [
      'Follow the role badge (Planner / Fixer / Talker).',
      'Read What to do now and tap an icon choice.',
      'Wrong pick shows a hint — you stay on the same step.',
    ],
    whatToDoDefault: 'Tap the choice that fits this role.',
    winLine: 'Jobs done with teamwork — wrench sticker!',
    stickerLine: '🔧 Crew star!',
  },
  'coin-corner': {
    theme: 'Market Day Stall',
    hook: 'Market Day at Critter Corner! Friendly customers pay with coins — give fair change and keep smiles.',
    shellSubtitle: 'Fair change at the critter stall',
    howToTitle: 'How to play — Market Day',
    howToSteps: [
      'Read price and what the customer paid.',
      'Tap how many coins to give back.',
      'Hints count with you — no rush.',
    ],
    whatToDoDefault: 'How many coins back is fair?',
    winLine: 'Stall closed happy — coin sticker!',
    stickerLine: '🪙 Fair trader!',
  },
};