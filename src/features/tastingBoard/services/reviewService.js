/**
 * MOCK review persistence (localStorage), shared by all accounts on this device.
 * Future API: GET/POST /api/reviews, PUT/DELETE /api/reviews/:id (owner only).
 */
import { generateReviews } from '../data/seedReviews.js';
import { createId, readJSON, writeJSON } from '../../../utils/storage.js';

const KEY = 'reviews';

export function loadReviews() {
  const stored = readJSON(KEY, null);
  if (stored) return stored;
  const seeded = generateReviews();
  writeJSON(KEY, seeded);
  return seeded;
}

export function saveReviews(reviews) {
  writeJSON(KEY, reviews);
}

export function buildReview(input, user) {
  const now = new Date().toISOString();
  return {
    ...input,
    id: createId('review'),
    authorId: user.id,
    authorName: user.username,
    date: now.slice(0, 10),
    createdAt: now,
  };
}
