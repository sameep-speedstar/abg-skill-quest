import type { AgeBand } from '../types';
import { logicRungsForBand } from '../data/logicLadder';
import { factTriosForBand } from '../data/twoTrue';
import { mazeLevelsForBand } from '../data/mazeLevels';
import { planetMissionsForBand } from '../data/planetPatrol';
import { storyRoundsForBand } from '../data/storySwap';
import { newsItemsForBand } from '../data/newsNest';
import { repairMissionsForBand } from '../data/repairCrew';
import { coinRoundsForBand } from '../data/coinCorner';
import { sessionPool } from './questSession';
import type { LogicRung } from '../data/logicLadder';
import type { FactTrio } from '../data/twoTrue';
import type { MazeLevel } from '../data/mazeLevels';
import type { PlanetMission } from '../data/planetPatrol';
import type { StoryRound } from '../data/storySwap';
import type { NewsItem } from '../data/newsNest';
import type { RepairMission } from '../data/repairCrew';
import type { CoinRound } from '../data/coinCorner';

export function logicRungsForSession(band: AgeBand, startRung: number): LogicRung[] {
  return sessionPool(logicRungsForBand(band), startRung, 5);
}

export function factTriosForSession(band: AgeBand, startRound: number): FactTrio[] {
  return sessionPool(factTriosForBand(band), startRound, 3);
}

export function mazeLevelsForSession(band: AgeBand, startLevel: number): MazeLevel[] {
  return mazeLevelsForBand(band).slice(startLevel, startLevel + 3);
}

export function planetMissionsForSession(band: AgeBand, start: number): PlanetMission[] {
  return sessionPool(planetMissionsForBand(band), start, 3);
}

export function storyRoundsForSession(band: AgeBand, start: number): StoryRound[] {
  return sessionPool(storyRoundsForBand(band), start, 3);
}

export function newsItemsForSession(band: AgeBand, start: number): NewsItem[] {
  return sessionPool(newsItemsForBand(band), start, 4);
}

export function repairMissionsForSession(band: AgeBand, start: number): RepairMission[] {
  return sessionPool(repairMissionsForBand(band), start, 3);
}

export function coinRoundsForSession(band: AgeBand, start: number): CoinRound[] {
  return sessionPool(coinRoundsForBand(band), start, 3);
}