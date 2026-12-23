import type { AgeBand, MissTag } from '../types';

export interface StoryRound {
  id: string;
  title: string;
  viewpoint: string;
  missTag: MissTag;
  hints: string[];
  /** correct order left-to-right */
  cards: string[];
}

export const STORY_BY_BAND: Record<AgeBand, StoryRound[]> = {
  '5-7': [
    { id: '57-s1', title: 'Ant picnic', viewpoint: 'Ant', missTag: 'story-order', hints: ['Ant sees crumbs first.', 'Then friends arrive.', 'Then share snack.'], cards: ['🍞 crumb', '🐜 friends', '🧺 share'] },
    { id: '57-s2', title: 'Rain day', viewpoint: 'Tree', missTag: 'story-viewpoint', hints: ['Sky gets gray.', 'Rain falls on leaves.', 'Birds hide.'], cards: ['☁️ clouds', '🌧️ rain', '🐦 hide'] },
    { id: '57-s3', title: 'Lost toy', viewpoint: 'Kid', missTag: 'story-order', hints: ['Search room.', 'Look under bed.', 'Found!'], cards: ['🔍 search', '🛏️ under bed', '🧸 found'] },
    { id: '57-s4', title: 'Garden', viewpoint: 'Bee', missTag: 'story-viewpoint', hints: ['Flower opens.', 'Bee visits.', 'Honey time.'], cards: ['🌸 bloom', '🐝 visit', '🍯 honey'] },
    { id: '57-s5', title: 'Bedtime', viewpoint: 'Moon', missTag: 'story-order', hints: ['Sun down.', 'Moon up.', 'Quiet world.'], cards: ['🌅 sunset', '🌙 moon', '😴 sleep'] },
  ],
  '8-10': [
    { id: '810-s1', title: 'Soccer match', viewpoint: 'Goalie', missTag: 'story-order', hints: ['Ball comes fast.', 'Dive save.', 'Team cheers.'], cards: ['⚽ shot', '🧤 save', '🎉 cheer'] },
    { id: '810-s2', title: 'Bake sale', viewpoint: 'Baker', missTag: 'story-viewpoint', hints: ['Mix batter.', 'Oven timer.', 'Sell cookies.'], cards: ['🥣 mix', '⏲️ bake', '🍪 sell'] },
    { id: '810-s3', title: 'Field trip', viewpoint: 'Bus', missTag: 'story-order', hints: ['Kids board.', 'Drive to museum.', 'Learn fossils.'], cards: ['🚌 board', '🏛️ arrive', '🦴 fossils'] },
    { id: '810-s4', title: 'Storm drill', viewpoint: 'Teacher', missTag: 'story-viewpoint', hints: ['Bell rings.', 'Line up calm.', 'All safe.'], cards: ['🔔 bell', '🚶 line up', '✅ safe'] },
    { id: '810-s5', title: 'Pet sit', viewpoint: 'Hamster', missTag: 'story-order', hints: ['Empty house.', 'Wheel spin.', 'Human returns.'], cards: ['🏠 quiet', '🎡 wheel', '👋 hello'] },
  ],
  '11-12': [
    { id: '1112-s1', title: 'Debate club', viewpoint: 'Moderator', missTag: 'story-order', hints: ['State topic.', 'Each side speaks.', 'Vote respectfully.'], cards: ['📋 topic', '🗣️ speeches', '🗳️ vote'] },
    { id: '1112-s2', title: 'Hackathon', viewpoint: 'Coder', missTag: 'story-viewpoint', hints: ['Bug found.', 'Pair debug.', 'Demo works.'], cards: ['🐛 bug', '👥 debug', '💻 demo'] },
    { id: '1112-s3', title: 'Trail hike', viewpoint: 'Park ranger', missTag: 'story-order', hints: ['Check map.', 'Spot litter.', 'Pack it out.'], cards: ['🗺️ map', '🗑️ litter', '♻️ pack out'] },
    { id: '1112-s4', title: 'News podcast', viewpoint: 'Editor', missTag: 'story-viewpoint', hints: ['Fact check.', 'Cut bias line.', 'Publish episode.'], cards: ['✅ fact check', '✂️ edit', '🎙️ publish'] },
    { id: '1112-s5', title: 'Neighbor help', viewpoint: 'Neighbor kid', missTag: 'story-order', hints: ['Notice need.', 'Offer help.', 'Job done together.'], cards: ['👀 notice', '🤝 offer', '✨ done'] },
  ],
};

export function storyRoundsForBand(band: AgeBand): StoryRound[] {
  return STORY_BY_BAND[band];
}