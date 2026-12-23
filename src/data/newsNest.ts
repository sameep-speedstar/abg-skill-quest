import type { AgeBand, MissTag } from '../types';

export type NestKind = 'real' | 'pretend' | 'joke';

export interface NewsItem {
  id: string;
  text: string;
  correctNest: NestKind;
  missTag: MissTag;
  hints: string[];
  why: string;
}

const nest = (
  items: NewsItem[],
): NewsItem[] => items;

export const NEWS_BY_BAND: Record<AgeBand, NewsItem[]> = {
  '5-7': nest([
    { id: '57-n1', text: 'Our class went to the library yesterday.', correctNest: 'real', missTag: 'news-real', hints: ['Could a photo from school show this?', 'Libraries are real places.', 'Real nest!'], why: 'Class trips to the library really happen.' },
    { id: '57-n2', text: 'A dragon delivered our math homework.', correctNest: 'pretend', missTag: 'news-pretend', hints: ['Dragons in stories are pretend.', 'Homework comes from teachers.', 'Pretend nest.'], why: 'Fun story — not something that happened.' },
    { id: '57-n3', text: 'Why did the cookie go to the doctor? It felt crummy.', correctNest: 'joke', missTag: 'news-joke', hints: ['Cookies do not visit doctors.', 'It is a pun joke.', 'Joke nest.'], why: 'Jokes are a genre — not lies about facts.' },
    { id: '57-n4', text: 'We planted seeds in the garden.', correctNest: 'real', missTag: 'news-real', hints: ['You can take pictures of plants growing.', 'School gardens are real.', 'Real.'], why: 'Gardening is something kids really do.' },
    { id: '57-n5', text: 'The moon turned into cheese last night.', correctNest: 'pretend', missTag: 'news-pretend', hints: ['Moon stays rock.', 'Cheese moon is a silly tale.', 'Pretend.'], why: 'Playful pretend, not a news report.' },
  ]),
  '8-10': nest([
    { id: '810-n1', text: 'Scientists measured rainfall in our town.', correctNest: 'real', missTag: 'news-real', hints: ['Weather stations collect data.', 'Could be in a newspaper.', 'Real.'], why: 'Weather records are real measurements.' },
    { id: '810-n2', text: 'Every cat can speak fluent French.', correctNest: 'pretend', missTag: 'news-pretend', hints: ['Cats meow — they do not talk languages.', 'Pretend story.', 'Pretend.'], why: 'Impossible claim used for fun or fiction.' },
    { id: '810-n3', text: 'Knock knock. Banana. Knock knock. Banana. Orange you glad…', correctNest: 'joke', missTag: 'news-joke', hints: ['Repeating banana is silly setup.', 'Joke format.', 'Joke nest.'], why: 'A joke pattern, not a factual claim.' },
    { id: '810-n4', text: 'The school play sold tickets online.', correctNest: 'real', missTag: 'news-real', hints: ['Schools really sell tickets.', 'You could find a receipt.', 'Real.'], why: 'Ordinary event that can be verified.' },
    { id: '810-n5', text: 'Breaking: homework cancelled forever worldwide.', correctNest: 'pretend', missTag: 'news-pretend', hints: ['Sounds too good — not real news.', 'Wild exaggeration.', 'Pretend.'], why: 'Satire/pretend headline style.' },
  ]),
  '11-12': nest([
    { id: '1112-n1', text: 'City council voted on park hours.', correctNest: 'real', missTag: 'news-real', hints: ['Public meetings leave records.', 'Local news covers this.', 'Real.'], why: 'Civic events are documentable.' },
    { id: '1112-n2', text: 'Time travel club meets every yesterday.', correctNest: 'joke', missTag: 'news-joke', hints: ['Yesterday cannot repeat for meetings.', 'Word play on time.', 'Joke.'], why: 'Logical joke, not factual.' },
    { id: '1112-n3', text: 'Invisible unicorns guard the cafeteria.', correctNest: 'pretend', missTag: 'news-pretend', hints: ['Cannot photograph invisible unicorns.', 'Fantasy.', 'Pretend.'], why: 'Fantasy framing.' },
    { id: '1112-n4', text: 'A photo shows the flood line on Main Street.', correctNest: 'real', missTag: 'news-real', hints: ['Photos can be evidence.', 'Floods leave marks.', 'Real report.'], why: 'Evidence-based local report.' },
    { id: '1112-n5', text: 'Studies say 200% of people love surveys.', correctNest: 'joke', missTag: 'news-joke', hints: ['Percent over 100% on everyone is silly.', 'Stat joke.', 'Joke nest.'], why: 'Bad statistic used as humor.' },
  ]),
};

export function newsItemsForBand(band: AgeBand): NewsItem[] {
  return NEWS_BY_BAND[band];
}