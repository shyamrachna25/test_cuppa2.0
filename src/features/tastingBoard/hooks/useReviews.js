import { useCallback, useState } from 'react';
import * as reviewService from '../services/reviewService.js';

/** Review list + CRUD. Ownership is enforced here as well as in the UI. */
export default function useReviews(user) {
  const [reviews, setReviews] = useState(() => reviewService.loadReviews());

  const commit = useCallback((updater) => {
    setReviews((prev) => {
      const next = updater(prev);
      reviewService.saveReviews(next);
      return next;
    });
  }, []);

  const isOwner = useCallback((review) => Boolean(user && review.authorId === user.id), [user]);

  const addReview = useCallback(
    (input) => {
      const review = reviewService.buildReview(input, user);
      commit((list) => [review, ...list]);
      return review;
    },
    [commit, user],
  );

  const updateReview = useCallback(
    (id, input) =>
      commit((list) =>
        list.map((r) =>
          r.id === id && r.authorId === user?.id
            ? { ...r, ...input, updatedAt: new Date().toISOString() }
            : r,
        ),
      ),
    [commit, user],
  );

  const deleteReview = useCallback(
    (id) => commit((list) => list.filter((r) => !(r.id === id && r.authorId === user?.id))),
    [commit, user],
  );

  return { reviews, isOwner, addReview, updateReview, deleteReview };
}
