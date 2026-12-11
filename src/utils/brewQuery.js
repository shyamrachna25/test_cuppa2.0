import { compareRecency } from './brewStats.js';
import { addDays, toISODate, todayISO } from './format.js';

export const DEFAULT_QUERY = {
  q: '',
  method: '',
  rating: '',
  origin: '',
  range: '',
  sort: 'newest',
  page: 1,
};

/** Read filter state from URLSearchParams, falling back to defaults. */
export function queryFromParams(params) {
  const page = Number.parseInt(params.get('page') ?? '1', 10);
  return {
    q: params.get('q') ?? '',
    method: params.get('method') ?? '',
    rating: params.get('rating') ?? '',
    origin: params.get('origin') ?? '',
    range: params.get('range') ?? '',
    sort: params.get('sort') ?? 'newest',
    page: Number.isFinite(page) && page > 0 ? page : 1,
  };
}

/** Only non-default values are written to the URL so links stay short. */
export function paramsFromQuery(query) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value !== '' && value !== DEFAULT_QUERY[key]) params.set(key, String(value));
  }
  return params;
}

export function countActiveFilters(query) {
  return ['q', 'method', 'rating', 'origin', 'range'].filter((key) => query[key] !== '').length;
}

export function originCountry(origin) {
  return origin.split(',')[0].trim();
}

function matchesRating(rating, filter) {
  if (!filter) return true;
  if (filter === 'low') return rating <= 2;
  if (filter === '5') return rating === 5;
  return rating >= Number(filter);
}

export function filterBrews(brews, query, today = todayISO()) {
  const needle = query.q.trim().toLowerCase();
  const since = query.range ? toISODate(addDays(today, -Number(query.range))) : null;

  return brews.filter((brew) => {
    if (needle && !brew.bean.toLowerCase().includes(needle)) return false;
    if (query.method && brew.method !== query.method) return false;
    if (!matchesRating(brew.rating, query.rating)) return false;
    if (query.origin && originCountry(brew.origin) !== query.origin) return false;
    if (since && brew.date < since) return false;
    return true;
  });
}

export function sortBrews(brews, sort) {
  const list = [...brews];
  if (sort === 'oldest') return list.sort(compareRecency);
  if (sort === 'rating') {
    return list.sort((a, b) => b.rating - a.rating || compareRecency(b, a));
  }
  return list.sort((a, b) => compareRecency(b, a));
}

export function paginate(list, page, pageSize) {
  const pageCount = Math.max(1, Math.ceil(list.length / pageSize));
  const current = Math.min(Math.max(1, page), pageCount);
  const start = (current - 1) * pageSize;
  return { items: list.slice(start, start + pageSize), page: current, pageCount };
}

/** Page buttons with ellipses: [1, '…', 4, 5, 6, '…', 120] */
export function pageWindow(page, pageCount, siblings = 1) {
  const pages = new Set([1, pageCount]);
  for (let p = page - siblings; p <= page + siblings; p += 1) {
    if (p >= 1 && p <= pageCount) pages.add(p);
  }
  const sorted = [...pages].sort((a, b) => a - b);
  const out = [];
  sorted.forEach((p, index) => {
    if (index > 0 && p - sorted[index - 1] > 1) out.push(`gap-${p}`);
    out.push(p);
  });
  return out;
}
