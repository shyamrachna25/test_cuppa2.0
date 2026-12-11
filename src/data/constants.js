/** Shared vocabulary for brews. Mirrors the option lists the Express API should accept. */

export const BREW_METHODS = [
  'Pour-over',
  'Espresso',
  'AeroPress',
  'French Press',
  'Chemex',
  'Moka Pot',
  'Cold Brew',
];

export const GRIND_SIZES = [
  'Extra fine',
  'Fine',
  'Medium-fine',
  'Medium',
  'Medium-coarse',
  'Coarse',
  'Extra coarse',
];

export const RATING_LABELS = {
  1: 'Not for me',
  2: 'Drinkable',
  3: 'Solid cup',
  4: 'Really good',
  5: 'Exceptional',
};

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'rating', label: 'Highest rated' },
];

export const RATING_FILTERS = [
  { value: '', label: 'Any rating' },
  { value: '5', label: '5 cups only' },
  { value: '4', label: '4 cups & up' },
  { value: '3', label: '3 cups & up' },
  { value: 'low', label: '2 cups & below' },
];

export const DATE_FILTERS = [
  { value: '', label: 'All time' },
  { value: '30', label: 'Last 30 days' },
  { value: '90', label: 'Last 90 days' },
  { value: '365', label: 'Last 12 months' },
];

export const PAGE_SIZE = 10;

/** Fixed "today" for deterministic demo data. Real dates are used for new entries. */
export const DEMO_ANCHOR_DATE = '2026-12-10';

export const DEMO_USER = {
  id: 'user-demo',
  username: 'avery',
};
