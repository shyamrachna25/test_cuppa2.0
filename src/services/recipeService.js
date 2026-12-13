/**
 * MOCK Recipe Book persistence (localStorage). Each function mirrors a future REST call:
 *   loadRecipes   → GET    /api/recipes
 *   saveRecipes   → POST   /api/recipes, PATCH /api/recipes/:id, DELETE /api/recipes/:id
 */
import { createId, readJSON, writeJSON } from '../utils/storage.js';
import { sweetSpots } from '../utils/recipeInsights.js';

const keyFor = (userId) => `recipes:${userId}`;

/** The demo account starts with three named recipes taken from its own sweet spots. */
const DEMO_NAMES = {
  'Pour Over': 'Weekday V60',
  Espresso: 'Morning shot',
  'French Press': 'Sunday French Press',
};

function seedDemoRecipes(brews) {
  const spots = sweetSpots(brews).filter((spot) => DEMO_NAMES[spot.method]);
  return spots.map((spot, i) =>
    buildRecipe(
      {
        ...recipeFields(spot),
        name: DEMO_NAMES[spot.method],
        source: 'sweet-spot',
        sourceId: spot.method,
      },
      `recipe-demo-${i + 1}`,
    ),
  );
}

export function loadRecipes(user, brews) {
  const stored = readJSON(keyFor(user.id), null);
  if (stored) return stored;
  const initial = user.isDemo ? seedDemoRecipes(brews) : [];
  writeJSON(keyFor(user.id), initial);
  return initial;
}

export function saveRecipes(userId, recipes) {
  return writeJSON(keyFor(userId), recipes);
}

/** The recipe part of a brew or sweet spot (no rating, notes or date). */
export function recipeFields({ bean, origin, method, grind, ratio, brewTimeSec, tempF }) {
  return { bean, origin, method, grind, ratio, brewTimeSec, tempF };
}

export function buildRecipe(input, id = createId('recipe')) {
  return { ...input, id, createdAt: new Date().toISOString() };
}
