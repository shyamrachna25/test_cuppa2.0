/**
 * Insights for the Recipe Book, all derived from the user's own brews (never hard-coded).
 * Every function is pure so it can move to the API later unchanged.
 */
import { BREW_METHODS } from '../data/constants.js';

const average = (values) => values.reduce((sum, v) => sum + v, 0) / values.length;
export const round1 = (n) => Math.round(n * 10) / 10;

function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = sorted.length >> 1;
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

function mostCommon(values) {
  const counts = new Map();
  let best = values[0];
  for (const v of values) {
    counts.set(v, (counts.get(v) ?? 0) + 1);
    if (counts.get(v) > counts.get(best)) best = v;
  }
  return best;
}

const roundTo = (value, step) => Math.round(value / step) * step;

/** Espresso-style ratios are grouped by tenths, everything else by whole numbers. */
const bucketOf = (ratio) => (ratio < 4 ? round1(ratio) : Math.round(ratio));
const timeStep = (sec) => (sec >= 3600 ? 1800 : 5);

/** Brews made with the same coffee and method count as brews of the same recipe. */
export const recipeKey = ({ bean, method }) => `${bean}|${method}`;

/** Average rating per method, in the app's method order. */
export function methodAverages(brews) {
  return BREW_METHODS.map((method) => {
    const ratings = brews.filter((b) => b.method === method).map((b) => b.rating);
    return {
      method,
      count: ratings.length,
      average: ratings.length ? round1(average(ratings)) : null,
    };
  }).filter((row) => row.count > 0);
}

/**
 * The recipe behind your best cups for each method: the median settings of your 4- and 5-cup
 * brews, plus how brews near that ratio rate against the method as a whole.
 */
export function sweetSpots(brews, { minBrews = 5 } = {}) {
  const spots = [];
  for (const method of BREW_METHODS) {
    const all = brews.filter((b) => b.method === method);
    const top = all.filter((b) => b.rating >= 4);
    if (all.length < minBrews || top.length < 3) continue;

    // The ratio is the one your cups rate highest at; the other settings come from the
    // 4- and 5-cup brews at that ratio.
    const buckets = ratioBreakdown(all, method, { min: 5 });
    const bestBucket = [...buckets].sort((a, b) => b.average - a.average || b.count - a.count)[0];
    const ratio = bestBucket
      ? bestBucket.ratio
      : round1(roundTo(median(top.map((b) => b.ratio)), 0.5));
    const near = all.filter((b) => bucketOf(b.ratio) === ratio);
    const nearTop = near.filter((b) => b.rating >= 4);
    const basis = nearTop.length >= 3 ? nearTop : top;
    const rawTime = median(basis.map((b) => b.brewTimeSec));

    const beanCounts = new Map();
    for (const b of basis) beanCounts.set(b.bean, (beanCounts.get(b.bean) ?? 0) + 1);
    const favourite = [...basis].sort(
      (a, b) =>
        beanCounts.get(b.bean) - beanCounts.get(a.bean) ||
        b.rating - a.rating ||
        (a.date < b.date ? 1 : -1),
    )[0];

    spots.push({
      method,
      bean: favourite.bean,
      origin: favourite.origin,
      grind: mostCommon(basis.map((b) => b.grind)),
      ratio,
      brewTimeSec: roundTo(rawTime, timeStep(rawTime)),
      tempF: Math.round(median(basis.map((b) => b.tempF))),
      topCount: top.length,
      nearCount: near.length,
      nearAverage: near.length ? round1(average(near.map((b) => b.rating))) : null,
      methodAverage: round1(average(all.map((b) => b.rating))),
    });
  }
  return spots.sort((a, b) => (b.nearAverage ?? 0) - (a.nearAverage ?? 0));
}

/** Average rating by ratio for one method (buckets with fewer than `min` brews are dropped). */
export function ratioBreakdown(brews, method, { min = 3 } = {}) {
  const groups = new Map();
  for (const b of brews) {
    if (b.method !== method) continue;
    const bucket = bucketOf(b.ratio);
    if (!groups.has(bucket)) groups.set(bucket, []);
    groups.get(bucket).push(b.rating);
  }
  return [...groups]
    .filter(([, ratings]) => ratings.length >= min)
    .map(([ratio, ratings]) => ({
      ratio,
      count: ratings.length,
      average: round1(average(ratings)),
    }))
    .sort((a, b) => a.ratio - b.ratio);
}

/** Average rating per calendar year, oldest first. */
export function yearlyAverages(brews) {
  const groups = new Map();
  for (const b of brews) {
    const year = b.date.slice(0, 4);
    if (!groups.has(year)) groups.set(year, []);
    groups.get(year).push(b.rating);
  }
  return [...groups]
    .map(([year, ratings]) => ({ year, count: ratings.length, average: round1(average(ratings)) }))
    .sort((a, b) => (a.year < b.year ? -1 : 1));
}

/** How a saved recipe has been going: brews of the same coffee + method, oldest first. */
export function recipeStats(recipe, brews) {
  const key = recipeKey(recipe);
  const matches = brews
    .filter((b) => recipeKey(b) === key)
    .sort((a, b) =>
      a.date === b.date ? (a.createdAt < b.createdAt ? -1 : 1) : a.date < b.date ? -1 : 1,
    );
  if (matches.length === 0) {
    return { count: 0, average: null, lastDate: null, recent: [], trend: null };
  }
  const ratings = matches.map((b) => b.rating);
  let trend = null;
  if (ratings.length >= 4) {
    const last = ratings.slice(-3);
    const before = ratings.slice(-6, -3);
    trend = round1(average(last) - average(before));
  }
  return {
    count: matches.length,
    average: round1(average(ratings)),
    lastDate: matches[matches.length - 1].date,
    recent: ratings.slice(-8),
    trend,
  };
}
