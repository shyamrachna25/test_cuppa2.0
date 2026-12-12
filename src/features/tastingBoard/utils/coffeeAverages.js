/**
 * Average rating per coffee, grouping by coffee name *and* roaster (the same lot from two
 * roasters is a different product). Matching ignores case and surrounding spaces.
 * Mirrors the original Cuppa Tasting Board (User Story 6).
 */
export function coffeeKey(review) {
  return `${review.coffee.trim().toLowerCase()}|${review.roaster.trim().toLowerCase()}`;
}

/** @returns {Map<string, { average: number, count: number }>} */
export function averagesByCoffee(reviews) {
  const totals = new Map();
  for (const review of reviews) {
    const key = coffeeKey(review);
    const entry = totals.get(key) ?? { sum: 0, count: 0 };
    entry.sum += review.rating;
    entry.count += 1;
    totals.set(key, entry);
  }
  const out = new Map();
  for (const [key, { sum, count }] of totals) {
    out.set(key, { average: Math.round((sum / count) * 10) / 10, count });
  }
  return out;
}
