import type { AgeBand } from '../types';
import type { MissTag } from '../types';

export interface FactTrio {
  id: string;
  topic: string;
  facts: { id: string; text: string; isTrick: boolean }[];
  whyTrick: string;
  missTag: MissTag;
}

const BAND_5_7: FactTrio[] = [
  {
    id: '57-dogs',
    topic: 'Dogs',
    missTag: 'fact-detail',
    whyTrick: 'Some dogs love water, but not every dog can swim safely without help.',
    facts: [
      { id: 'a', text: 'Dogs can learn their name.', isTrick: false },
      { id: 'b', text: 'Every dog is born able to swim perfectly.', isTrick: true },
      { id: 'c', text: 'Dogs often wag when happy.', isTrick: false },
    ],
  },
  {
    id: '57-rain',
    topic: 'Rain',
    missTag: 'fact-popularity',
    whyTrick: 'Rainbows need sunlight and rain together — not every rainy day makes one.',
    facts: [
      { id: 'a', text: 'Rain helps plants grow.', isTrick: false },
      { id: 'b', text: 'It always rains candy.', isTrick: true },
      { id: 'c', text: 'Puddles form on the ground.', isTrick: false },
    ],
  },
  {
    id: '57-banana',
    topic: 'Bananas',
    missTag: 'fact-detail',
    whyTrick: 'Bananas grow on plants that are herbs — still real fruit!',
    facts: [
      { id: 'a', text: 'Bananas are yellow when ripe.', isTrick: false },
      { id: 'b', text: 'Bananas grow on tall trees like apples.', isTrick: true },
      { id: 'c', text: 'Monkeys in stories often eat bananas.', isTrick: false },
    ],
  },
  {
    id: '57-sun',
    topic: 'The Sun',
    missTag: 'fact-statistic',
    whyTrick: 'We should never stare at the bright Sun — it can hurt your eyes.',
    facts: [
      { id: 'a', text: 'The Sun gives Earth light.', isTrick: false },
      { id: 'b', text: 'It is safe to stare at the bright Sun.', isTrick: true },
      { id: 'c', text: 'Daytime is when we see the Sun.', isTrick: false },
    ],
  },
  {
    id: '57-cats',
    topic: 'Cats',
    missTag: 'fact-popularity',
    whyTrick: 'Many cats dislike baths, but not all — the tricky line said "every" cat.',
    facts: [
      { id: 'a', text: 'Cats often sleep a lot.', isTrick: false },
      { id: 'b', text: 'Every cat loves baths.', isTrick: true },
      { id: 'c', text: 'Cats use whiskers to feel around.', isTrick: false },
    ],
  },
];

const BAND_8_10: FactTrio[] = [
  {
    id: '810-octopus',
    topic: 'Octopuses',
    missTag: 'fact-detail',
    whyTrick: 'Octopuses have three hearts, not one.',
    facts: [
      { id: 'a', text: 'Octopuses have blue blood.', isTrick: false },
      { id: 'b', text: 'Every octopus has exactly one heart.', isTrick: true },
      { id: 'c', text: 'They squeeze through small holes.', isTrick: false },
    ],
  },
  {
    id: '810-moon',
    topic: 'The Moon',
    missTag: 'fact-statistic',
    whyTrick: 'Moon cheese is a joke — real moon rocks were brought back by astronauts.',
    facts: [
      { id: 'a', text: 'The Moon is smaller than Earth.', isTrick: false },
      { id: 'b', text: 'The Moon is made of cheese.', isTrick: true },
      { id: 'c', text: 'Astronauts studied moon rocks.', isTrick: false },
    ],
  },
  {
    id: '810-penguins',
    topic: 'Penguins',
    missTag: 'fact-popularity',
    whyTrick: 'Galápagos penguins live in warm places too.',
    facts: [
      { id: 'a', text: 'Penguins swim well.', isTrick: false },
      { id: 'b', text: 'All penguins only live on Antarctica ice.', isTrick: true },
      { id: 'c', text: 'They huddle for warmth.', isTrick: false },
    ],
  },
  {
    id: '810-honey',
    topic: 'Honey',
    missTag: 'fact-detail',
    whyTrick: 'Honey can change if left in heat or open air — "never changes" is too strong.',
    facts: [
      { id: 'a', text: 'Bees make honey from nectar.', isTrick: false },
      { id: 'b', text: 'Honey never changes in any situation.', isTrick: true },
      { id: 'c', text: 'Bees live in hives.', isTrick: false },
    ],
  },
  {
    id: '810-venus',
    topic: 'Venus flytraps',
    missTag: 'fact-detail',
    whyTrick: 'They eat insects — not hamburgers!',
    facts: [
      { id: 'a', text: 'The plant can snap shut.', isTrick: false },
      { id: 'b', text: 'It eats full cheeseburgers every day.', isTrick: true },
      { id: 'c', text: 'It lives in soggy soil.', isTrick: false },
    ],
  },
];

const BAND_11_12: FactTrio[] = [
  {
    id: '1112-lightning',
    topic: 'Lightning',
    missTag: 'fact-statistic',
    whyTrick: 'Lightning can strike the same place twice — the old saying is misleading.',
    facts: [
      { id: 'a', text: 'Thunder is sound from hot air expanding.', isTrick: false },
      { id: 'b', text: 'Lightning never hits the same place twice.', isTrick: true },
      { id: 'c', text: 'Storms include electric discharges.', isTrick: false },
    ],
  },
  {
    id: '1112-brain',
    topic: 'Your brain',
    missTag: 'fact-popularity',
    whyTrick: 'We use much more than 10% of our brain — that myth is outdated.',
    facts: [
      { id: 'a', text: 'Brains help you think and move.', isTrick: false },
      { id: 'b', text: 'People only use 10% of their brain.', isTrick: true },
      { id: 'c', text: 'Sleep helps brains rest and sort memories.', isTrick: false },
    ],
  },
  {
    id: '1112-goldfish',
    topic: 'Goldfish memory',
    missTag: 'fact-popularity',
    whyTrick: 'Studies show fish remember things for weeks — not three seconds.',
    facts: [
      { id: 'a', text: 'Fish can learn routes in a tank.', isTrick: false },
      { id: 'b', text: 'Goldfish forget everything after three seconds.', isTrick: true },
      { id: 'c', text: 'Pet fish need clean water.', isTrick: false },
    ],
  },
  {
    id: '1112-vikings',
    topic: 'Viking helmets',
    missTag: 'fact-detail',
    whyTrick: 'Archaeology shows horned helmets were mostly ceremonial — not battle gear.',
    facts: [
      { id: 'a', text: 'Vikings sailed long distances.', isTrick: false },
      { id: 'b', text: 'Every Viking warrior wore horns in battle.', isTrick: true },
      { id: 'c', text: 'They traded goods across seas.', isTrick: false },
    ],
  },
  {
    id: '1112-chocolate',
    topic: 'Chocolate and dogs',
    missTag: 'fact-detail',
    whyTrick: 'Chocolate is toxic to dogs — never a healthy treat for them.',
    facts: [
      { id: 'a', text: 'Dogs have a strong sense of smell.', isTrick: false },
      { id: 'b', text: 'Dark chocolate is a healthy daily snack for dogs.', isTrick: true },
      { id: 'c', text: 'Vets treat chocolate poisoning.', isTrick: false },
    ],
  },
];

export const FACTS_BY_BAND: Record<AgeBand, FactTrio[]> = {
  '5-7': BAND_5_7,
  '8-10': BAND_8_10,
  '11-12': BAND_11_12,
};

export function factTriosForBand(band: AgeBand): FactTrio[] {
  return FACTS_BY_BAND[band];
}

export const FACT_TRIOS = BAND_8_10;