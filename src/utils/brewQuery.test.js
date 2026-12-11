import { describe, expect, it } from 'vitest';
import { DEFAULT_QUERY, filterBrews, paginate, pageWindow, sortBrews } from './brewQuery.js';
import { generateBrews } from '../data/generateBrews.js';

const brews = generateBrews();

describe('generateBrews', () => {
  it('is deterministic and large enough', () => {
    expect(brews).toHaveLength(1200);
    expect(generateBrews()).toEqual(brews);
    expect(new Set(brews.map((b) => b.id)).size).toBe(1200);
  });
  it('includes five-cup espresso brews for the demo script', () => {
    expect(brews.some((b) => b.method === 'Espresso' && b.rating === 5)).toBe(true);
  });
  it('keeps temperatures in a realistic Fahrenheit range', () => {
    expect(brews.every((b) => b.tempF >= 32 && b.tempF <= 212)).toBe(true);
  });
});

describe('filter + sort + paginate', () => {
  it('filters by method and minimum rating', () => {
    const result = filterBrews(
      brews,
      { ...DEFAULT_QUERY, method: 'Espresso', rating: '4' },
      '2026-12-11',
    );
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((b) => b.method === 'Espresso' && b.rating >= 4)).toBe(true);
  });
  it('searches bean/roaster case-insensitively', () => {
    const result = filterBrews(brews, { ...DEFAULT_QUERY, q: 'copperline' }, '2026-12-11');
    expect(result.every((b) => b.bean.toLowerCase().includes('copperline'))).toBe(true);
  });
  it('sorts newest first and by rating', () => {
    const newest = sortBrews(brews, 'newest');
    expect(newest[0].date >= newest[1].date).toBe(true);
    const rated = sortBrews(brews, 'rating');
    expect(rated[0].rating).toBe(5);
  });
  it('paginates and clamps', () => {
    const { items, page, pageCount } = paginate(brews, 999, 10);
    expect(pageCount).toBe(120);
    expect(page).toBe(120);
    expect(items).toHaveLength(10);
  });
  it('builds a compact page window', () => {
    expect(pageWindow(5, 120)).toEqual([1, 'gap-4', 4, 5, 6, 'gap-120', 120]);
  });
});
