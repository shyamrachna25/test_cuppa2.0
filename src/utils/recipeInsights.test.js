import { describe, expect, it } from 'vitest';
import {
  methodAverages,
  ratioBreakdown,
  recipeStats,
  sweetSpots,
  yearlyAverages,
} from './recipeInsights.js';

let n = 0;
const brew = (method, ratio, rating, extra = {}) => ({
  id: `b${(n += 1)}`,
  bean: 'Copperline · Huila',
  origin: 'Colombia, Huila',
  method,
  grind: 'Medium-fine',
  ratio,
  brewTimeSec: 200,
  tempF: 200,
  rating,
  date: `2026-01-${String(n).padStart(2, '0')}`,
  createdAt: `2026-01-${String(n).padStart(2, '0')}T08:00:00.000Z`,
  ...extra,
});

const pourOvers = [
  brew('Pour Over', 16, 5),
  brew('Pour Over', 16, 4),
  brew('Pour Over', 16.5, 4),
  brew('Pour Over', 15, 2),
  brew('Pour Over', 17, 2),
  brew('Pour Over', 16, 5, { grind: 'Medium' }),
];

describe('recipe insights', () => {
  it('averages ratings per method in method order', () => {
    const rows = methodAverages([...pourOvers, brew('Espresso', 2, 3)]);
    expect(rows.map((r) => r.method)).toEqual(['Pour Over', 'Espresso']);
    expect(rows[0]).toEqual({ method: 'Pour Over', count: 6, average: 3.7 });
  });

  it('finds the sweet spot from the 4- and 5-cup brews', () => {
    const [spot] = sweetSpots(pourOvers);
    expect(spot.method).toBe('Pour Over');
    expect(spot.ratio).toBe(16);
    expect(spot.grind).toBe('Medium-fine');
    expect(spot.topCount).toBe(4);
    expect(spot.nearAverage).toBeGreaterThan(spot.methodAverage);
  });

  it('skips methods without enough brews', () => {
    expect(sweetSpots([brew('Espresso', 2, 5), brew('Espresso', 2, 5)])).toEqual([]);
  });

  it('buckets ratios and drops thin buckets', () => {
    const rows = ratioBreakdown(pourOvers, 'Pour Over', { min: 2 });
    expect(rows).toEqual([
      { ratio: 16, count: 3, average: 4.7 },
      { ratio: 17, count: 2, average: 3 },
    ]);
  });

  it('groups by year, oldest first', () => {
    const rows = yearlyAverages([brew('Other', 8, 2, { date: '2025-03-01' }), ...pourOvers]);
    expect(rows.map((r) => r.year)).toEqual(['2025', '2026']);
  });

  it('tracks a saved recipe and its recent trend', () => {
    const stats = recipeStats({ bean: 'Copperline · Huila', method: 'Pour Over' }, pourOvers);
    expect(stats.count).toBe(6);
    expect(stats.recent).toHaveLength(6);
    expect(stats.trend).toBe(round((2 + 2 + 5 - (5 + 4 + 4)) / 3));
    expect(recipeStats({ bean: 'Nope', method: 'Pour Over' }, pourOvers).count).toBe(0);
  });
});

function round(v) {
  return Math.round(v * 10) / 10;
}
