/**
 * MOCK brew persistence (localStorage). Each function mirrors a future REST call:
 *   listBrews   → GET    /api/brews
 *   createBrew  → POST   /api/brews
 *   updateBrew  → PUT    /api/brews/:id
 *   deleteBrew  → DELETE /api/brews/:id
 */
import { generateBrews } from '../data/generateBrews.js';
import { createId, readJSON, writeJSON } from '../utils/storage.js';

const keyFor = (userId) => `brews:${userId}`;

export function loadBrews(user) {
  const stored = readJSON(keyFor(user.id), null);
  if (stored) return stored;
  const initial = user.isDemo ? generateBrews() : [];
  writeJSON(keyFor(user.id), initial);
  return initial;
}

export function saveBrews(userId, brews) {
  return writeJSON(keyFor(userId), brews);
}

export function resetDemoBrews(user) {
  const fresh = generateBrews();
  writeJSON(keyFor(user.id), fresh);
  return fresh;
}

export function buildBrew(input) {
  const now = new Date().toISOString();
  return { ...input, id: createId('brew'), createdAt: now, updatedAt: now };
}
