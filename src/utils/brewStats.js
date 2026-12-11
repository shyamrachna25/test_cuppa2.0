/** Summary statistics derived from a user's brews — never hard-coded. */
export function computeBrewStats(brews) {
  const total = brews.length;
  if (total === 0) {
    return { total: 0, averageRating: null, topMethod: null, topMethodCount: 0, fiveCupCount: 0 };
  }

  let ratingSum = 0;
  let fiveCupCount = 0;
  const methodCounts = new Map();

  for (const brew of brews) {
    ratingSum += brew.rating;
    if (brew.rating === 5) fiveCupCount += 1;
    methodCounts.set(brew.method, (methodCounts.get(brew.method) ?? 0) + 1);
  }

  let topMethod = null;
  let topMethodCount = 0;
  for (const [method, count] of methodCounts) {
    if (count > topMethodCount || (count === topMethodCount && method < topMethod)) {
      topMethod = method;
      topMethodCount = count;
    }
  }

  return {
    total,
    averageRating: Math.round((ratingSum / total) * 10) / 10,
    topMethod,
    topMethodCount,
    fiveCupCount,
  };
}

/** Highest rated brew; ties go to the most recent. */
export function pickBestBrew(brews) {
  let best = null;
  for (const brew of brews) {
    if (
      !best ||
      brew.rating > best.rating ||
      (brew.rating === best.rating && compareRecency(brew, best) > 0)
    ) {
      best = brew;
    }
  }
  return best;
}

export function compareRecency(a, b) {
  if (a.date !== b.date) return a.date < b.date ? -1 : 1;
  if (a.createdAt === b.createdAt) return 0;
  return a.createdAt < b.createdAt ? -1 : 1;
}
