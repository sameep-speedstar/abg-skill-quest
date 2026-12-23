import type { AgeBand, MissTag } from '../types';

export interface CoinRound {
  id: string;
  title: string;
  price: number;
  paid: number;
  missTag: MissTag;
  hints: string[];
  options: { id: string; label: string; correct: boolean }[];
}

const coin = (c: CoinRound): CoinRound => c;

export const COIN_BY_BAND: Record<AgeBand, CoinRound[]> = {
  '5-7': [
    coin({ id: '57-c1', title: 'Apple', price: 2, paid: 5, missTag: 'coin-change', hints: ['5 − 2 = ?', 'Count up from 2 to 5.', '3 back.'], options: [{ id: '3', label: '3 coins back', correct: true }, { id: '2', label: '2 coins back', correct: false }, { id: '7', label: '7 coins back', correct: false }] }),
    coin({ id: '57-c2', title: 'Sticker', price: 1, paid: 4, missTag: 'coin-change', hints: ['4 − 1 = 3', 'Three coins.', 'Pick 3.'], options: [{ id: '3', label: '3 coins', correct: true }, { id: '4', label: '4 coins', correct: false }, { id: '1', label: '1 coin', correct: false }] }),
    coin({ id: '57-c3', title: 'Juice', price: 3, paid: 5, missTag: 'coin-value', hints: ['5 − 3 = 2', 'Two coins change.', '2.'], options: [{ id: '2', label: '2 coins', correct: true }, { id: '3', label: '3 coins', correct: false }, { id: '8', label: '8 coins', correct: false }] }),
    coin({ id: '57-c4', title: 'Pencil', price: 2, paid: 2, missTag: 'coin-value', hints: ['Paid exact amount.', 'No change.', '0 back.'], options: [{ id: '0', label: '0 coins (exact)', correct: true }, { id: '2', label: '2 coins', correct: false }, { id: '4', label: '4 coins', correct: false }] }),
    coin({ id: '57-c5', title: 'Banana', price: 4, paid: 5, missTag: 'coin-change', hints: ['5 − 4 = 1', 'One coin back.', '1.'], options: [{ id: '1', label: '1 coin', correct: true }, { id: '5', label: '5 coins', correct: false }, { id: '0', label: '0 coins', correct: false }] }),
  ],
  '8-10': [
    coin({ id: '810-c1', title: 'Muffin', price: 3, paid: 10, missTag: 'coin-change', hints: ['10 − 3 = 7', 'Seven coins.', '7 back.'], options: [{ id: '7', label: '7 coins', correct: true }, { id: '3', label: '3 coins', correct: false }, { id: '13', label: '13 coins', correct: false }] }),
    coin({ id: '810-c2', title: 'Eraser pack', price: 5, paid: 5, missTag: 'coin-value', hints: ['Exact pay.', 'Zero change.'], options: [{ id: '0', label: '0 coins', correct: true }, { id: '5', label: '5 coins', correct: false }, { id: '10', label: '10 coins', correct: false }] }),
    coin({ id: '810-c3', title: 'Notebook', price: 6, paid: 10, missTag: 'coin-change', hints: ['10 − 6 = 4', 'Four coins.'], options: [{ id: '4', label: '4 coins', correct: true }, { id: '6', label: '6 coins', correct: false }, { id: '16', label: '16 coins', correct: false }] }),
    coin({ id: '810-c4', title: 'Two pencils', price: 4, paid: 8, missTag: 'coin-change', hints: ['8 − 4 = 4', 'Same as price back — still 4 change.'], options: [{ id: '4', label: '4 coins', correct: true }, { id: '0', label: '0 coins', correct: false }, { id: '8', label: '8 coins', correct: false }] }),
    coin({ id: '810-c5', title: 'Lunch token', price: 7, paid: 10, missTag: 'coin-value', hints: ['10 − 7 = 3', 'Three coins back.'], options: [{ id: '3', label: '3 coins', correct: true }, { id: '7', label: '7 coins', correct: false }, { id: '1', label: '1 coin', correct: false }] }),
  ],
  '11-12': [
    coin({ id: '1112-c1', title: 'Charity wristband', price: 8, paid: 15, missTag: 'coin-change', hints: ['15 − 8 = 7', 'Count change carefully.'], options: [{ id: '7', label: '7 coins', correct: true }, { id: '8', label: '8 coins', correct: false }, { id: '23', label: '23 coins', correct: false }] }),
    coin({ id: '1112-c2', title: 'Combo snack', price: 9, paid: 10, missTag: 'coin-change', hints: ['10 − 9 = 1', 'One coin.'], options: [{ id: '1', label: '1 coin', correct: true }, { id: '9', label: '9 coins', correct: false }, { id: '19', label: '19 coins', correct: false }] }),
    coin({ id: '1112-c3', title: 'Bus card', price: 12, paid: 20, missTag: 'coin-value', hints: ['20 − 12 = 8', 'Eight coins back.'], options: [{ id: '8', label: '8 coins', correct: true }, { id: '2', label: '2 coins', correct: false }, { id: '32', label: '32 coins', correct: false }] }),
    coin({ id: '1112-c4', title: 'Book fair', price: 11, paid: 11, missTag: 'coin-value', hints: ['Paid exact.', 'No change.'], options: [{ id: '0', label: '0 coins', correct: true }, { id: '11', label: '11 coins', correct: false }, { id: '22', label: '22 coins', correct: false }] }),
    coin({ id: '1112-c5', title: 'Tool kit', price: 14, paid: 20, missTag: 'coin-change', hints: ['20 − 14 = 6', 'Six coins.'], options: [{ id: '6', label: '6 coins', correct: true }, { id: '4', label: '4 coins', correct: false }, { id: '34', label: '34 coins', correct: false }] }),
  ],
};

export function coinRoundsForBand(band: AgeBand): CoinRound[] {
  return COIN_BY_BAND[band];
}