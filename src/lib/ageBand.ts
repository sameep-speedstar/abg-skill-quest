import type { AgeBand } from '../types';

export function ageToBand(age: number): AgeBand | null {
  if (age >= 5 && age <= 7) return '5-7';
  if (age >= 8 && age <= 10) return '8-10';
  if (age >= 11 && age <= 12) return '11-12';
  return null;
}

export function bandLabel(band: AgeBand): string {
  switch (band) {
    case '5-7':
      return 'Ages 5–7';
    case '8-10':
      return 'Ages 8–10';
    case '11-12':
      return 'Ages 11–12';
  }
}