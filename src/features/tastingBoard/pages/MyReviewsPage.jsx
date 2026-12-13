import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { MessageSquarePlus, PenLine } from 'lucide-react';
import Button from '../../../components/ui/Button.jsx';
import EmptyState from '../../../components/ui/EmptyState.jsx';
import PagePurpose from '../../../components/ui/PagePurpose.jsx';
import { useAuth } from '../../../context/AuthContext.jsx';
import { useToast } from '../../../context/ToastContext.jsx';
import useDocumentTitle from '../../../hooks/useDocumentTitle.js';
import { pluralize } from '../../../utils/format.js';
import useReviews from '../hooks/useReviews.js';
import ReviewCard from '../components/ReviewCard.jsx';
import DeleteReviewDialog from '../components/DeleteReviewDialog.jsx';
import { averagesByCoffee, coffeeKey } from '../utils/coffeeAverages.js';
import styles from './TastingBoardPage.module.css';

/**
 * Every review the signed-in user has written, with Edit and Delete in one place
 * (usability study: "a user cannot easily find all of their own reviews").
 */
export default function MyReviewsPage() {
  useDocumentTitle('My Reviews');
  const { user } = useAuth();
  const { notify } = useToast();
  const location = useLocation();
  const navigate = useNavigate();
  const { reviews, isOwner, deleteReview } = useReviews(user);
  const [deleting, setDeleting] = useState(null);
  const listRef = useRef(null);
  const [justSaved] = useState(() => location.state?.highlight ?? null);
  useEffect(() => {
    if (location.state?.highlight) navigate(location.pathname, { replace: true, state: null });
  }, [location, navigate]);

  const mine = useMemo(
    () =>
      reviews
        .filter((r) => r.authorId === user.id)
        .sort((a, b) => (a.createdAt < b.createdAt ? 1 : a.createdAt > b.createdAt ? -1 : 0)),
    [reviews, user.id],
  );
  const averages = useMemo(() => averagesByCoffee(reviews), [reviews]);

  const confirmDelete = () => {
    deleteReview(deleting.id);
    notify({
      tone: 'success',
      title: 'Review deleted',
      message: `Your review of ${deleting.coffee} was removed.`,
    });
    setDeleting(null);
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>Coffee Reviews · yours</p>
          <h1 className={styles.title}>
            My <em>Reviews</em>
          </h1>
          <p className={styles.intro}>
            Every review you’ve written, in one place. Change your rating or notes, or delete a
            review you no longer want to share.
          </p>
          <div className={styles.purpose}>
            <PagePurpose linkTo="/tastings" linkLabel="Browse all coffee reviews">
              These reviews are <strong>public</strong>. Other people’s reviews are on Coffee
              Reviews.
            </PagePurpose>
          </div>
        </div>
        <div className={styles.headerAction}>
          <Button to="/tastings/new" size="lg" icon={PenLine}>
            Write a review
          </Button>
        </div>
      </header>

      <section aria-labelledby="my-reviews-title" className={styles.results}>
        <div className={styles.resultsHead}>
          <h2 id="my-reviews-title" ref={listRef} tabIndex={-1} className={styles.resultsTitle}>
            Your reviews
          </h2>
          <p className={styles.count} role="status">
            {mine.length ? `You’ve written ${pluralize(mine.length, 'review')}` : 'No reviews yet'}
          </p>
        </div>
        {mine.length ? (
          <ul className={styles.grid} role="list">
            {mine.map((review) => (
              <li key={review.id}>
                <ReviewCard
                  review={review}
                  isOwner={isOwner(review)}
                  onDelete={setDeleting}
                  average={averages.get(coffeeKey(review))}
                  justSaved={justSaved?.id === review.id ? justSaved.kind : undefined}
                  editFrom="/my-reviews"
                />
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState
            title="You haven’t written any reviews yet"
            illustration={<MessageSquarePlus className={styles.emptyIcon} />}
            actions={
              <Button to="/tastings/new" icon={PenLine}>
                Write your first review
              </Button>
            }
          >
            <p>Tried a coffee worth talking about? Rate it and share your tasting notes.</p>
          </EmptyState>
        )}
      </section>

      <DeleteReviewDialog
        review={deleting}
        onCancel={() => setDeleting(null)}
        onConfirm={confirmDelete}
        returnFocusRef={listRef}
      />
    </div>
  );
}
