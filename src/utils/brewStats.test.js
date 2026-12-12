import { describe, expect, it } from 'vitest';
import { computeBrewStats, pickBestBrew } from './brewStats.js';

const brew = (id, rating, method, date) => ({
  id,
  rating,
  method,
  date,
  createdAt: `${date}T08:00:00Z`,
});

describe('computeBrewStats', () => {
  it('handles an empty journal', () => {
    expect(computeBrewStats([])).toMatchObject({
      total: 0,
      averageRating: null,
      topMethod: null,
      fiveCupCount: 0,
    });
  });
  it('derives totals from data', () => {
    const stats = computeBrewStats([
      brew('a', 5, 'Espresso', '2026-01-01'),
      brew('b', 4, 'Pour Over', '2026-01-02'),
      brew('c', 3, 'Pour Over', '2026-01-03'),
    ]);
    expect(stats).toMatchObject({
      total: 3,
      averageRating: 4,
      topMethod: 'Pour Over',
      topMethodCount: 2,
      fiveCupCount: 1,
    });
  });
});

describe('pickBestBrew', () => {
  it('prefers rating, then recency', () => {
    const best = pickBestBrew([
      brew('old', 5, 'Espresso', '2025-01-01'),
      brew('new', 5, 'Espresso', '2026-01-01'),
      brew('low', 3, 'Espresso', '2026-06-01'),
    ]);
    expect(best.id).toBe('new');
  });
});
