import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { PenLine, SearchX } from 'lucide-react';
import Button from '../../../components/ui/Button.jsx';
import EmptyState from '../../../components/ui/EmptyState.jsx';
import Pagination from '../../../components/ui/Pagination.jsx';
import PagePurpose from '../../../components/ui/PagePurpose.jsx';
import { useAuth } from '../../../context/AuthContext.jsx';
import { useToast } from '../../../context/ToastContext.jsx';
import useDocumentTitle from '../../../hooks/useDocumentTitle.js';
import useDebouncedValue from '../../../hooks/useDebouncedValue.js';
import { pluralize } from '../../../utils/format.js';
import useReviews from '../hooks/useReviews.js';
import ReviewCard from '../components/ReviewCard.jsx';
import ReviewFilters from '../components/ReviewFilters.jsx';
import DeleteReviewDialog from '../components/DeleteReviewDialog.jsx';
import { averagesByCoffee, coffeeKey } from '../utils/coffeeAverages.js';
import styles from './TastingBoardPage.module.css';

const PAGE_SIZE = 9;
const DEFAULT_FILTERS = {
  q: '',
  roaster: '',
  origin: '',
  roast: '',
  rating: '',
  sort: 'newest',
  note: '',
  mine: false,
};

export default function TastingBoardPage() {
  useDocumentTitle('Coffee Reviews');
  const { user } = useAuth();
  const { notify } = useToast();
  const { reviews, isOwner, deleteReview } = useReviews(user);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [page, setPage] = useState(1);
  const [deleting, setDeleting] = useState(null);
  const resultsRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  // "Just posted" / "Just updated" marker after saving, then drop the one-time state.
  const [justSaved] = useState(() => location.state?.highlight ?? null);
  useEffect(() => {
    if (location.state?.highlight) navigate(location.pathname, { replace: true, state: null });
  }, [location, navigate]);

  const origins = useMemo(
    () => [...new Set(reviews.map((r) => r.origin.split(',')[0].trim()))].sort(),
    [reviews],
  );
  const roasters = useMemo(() => [...new Set(reviews.map((r) => r.roaster))].sort(), [reviews]);
  // Recomputed from every review, so averages update as soon as one is posted, edited or deleted.
  const averages = useMemo(() => averagesByCoffee(reviews), [reviews]);
  const popularNotes = useMemo(() => {
    const counts = new Map();
    reviews.forEach((r) => r.notes.forEach((n) => counts.set(n, (counts.get(n) ?? 0) + 1)));
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 10)
      .map(([n]) => n);
  }, [reviews]);

  const isFiltering = JSON.stringify(filters) !== JSON.stringify(DEFAULT_FILTERS);

  const featured = useMemo(() => {
    const top = reviews.filter((r) => r.rating === 5).sort((a, b) => (a.date < b.date ? 1 : -1));
    return top[0] ?? null;
  }, [reviews]);

  const filtered = useMemo(() => {
    const q = filters.q.trim().toLowerCase();
    const list = reviews.filter((r) => {
      if (featured && !isFiltering && r.id === featured.id && r.id !== justSaved?.id) return false;
      if (
        q &&
        ![r.coffee, r.roaster, r.origin, ...r.notes].some((s) => s.toLowerCase().includes(q))
      )
        return false;
      if (filters.roaster && r.roaster !== filters.roaster) return false;
      if (filters.origin && r.origin.split(',')[0].trim() !== filters.origin) return false;
      if (filters.roast && r.roastLevel !== filters.roast) return false;
      if (
        filters.rating &&
        (filters.rating === '5' ? r.rating !== 5 : r.rating < Number(filters.rating))
      )
        return false;
      if (filters.note && !r.notes.includes(filters.note)) return false;
      if (filters.mine && r.authorId !== user?.id) return false;
      return true;
    });
    return list.sort((a, b) =>
      filters.sort === 'rating'
        ? b.rating - a.rating || (a.date < b.date ? 1 : -1)
        : a.date < b.date
          ? 1
          : a.date > b.date
            ? -1
            : 0,
    );
  }, [reviews, filters, featured, isFiltering, user, justSaved]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pageCount);
  const items = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  // Like the original board: the total, plus how many match while a search or filter is on.
  const countText = !filtered.length
    ? 'No reviews match'
    : isFiltering
      ? `${pluralize(filtered.length, 'review')} found (of ${reviews.length.toLocaleString('en-US')})`
      : pluralize(reviews.length, 'review');
  const announced = useDebouncedValue(countText, 700);

  const updateFilters = (patch) => {
    setFilters((f) => ({ ...f, ...patch }));
    setPage(1);
  };

  const goToPage = (p) => {
    setPage(p);
    requestAnimationFrame(() => {
      resultsRef.current?.scrollIntoView({ block: 'start' });
      resultsRef.current?.focus({ preventScroll: true });
    });
  };

  const confirmDelete = () => {
    deleteReview(deleting.id);
    notify({
      tone: 'success',
      title: 'Review deleted',
      message: `Your review of ${deleting.coffee} was removed.`,
    });
    setDeleting(null);
  };

  const writeHref = user ? '/tastings/new' : '/login?next=%2Ftastings%2Fnew';

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>
            The Tasting Board · {pluralize(reviews.length, 'review')}
          </p>
          <h1 className={styles.title}>
            Coffee <em>Reviews</em>
          </h1>
          <p className={styles.intro}>
            Honest notes from people who brew at home. Find your next bag by roaster, origin or the
            flavours you love — then share what’s in your cup.
          </p>
          <div className={styles.purpose}>
            <PagePurpose
              linkTo={user ? '/brews/new' : '/login?next=%2Fbrews%2Fnew'}
              linkLabel="Log a Brew instead"
            >
              Reviews here are <strong>public</strong>: everyone can read them. Want to save your
              own brewing recipe privately?
            </PagePurpose>
          </div>
        </div>
        <div className={styles.headerAction}>
          <Button to={writeHref} size="lg" icon={PenLine}>
            Write a review
          </Button>
          {user ? (
            <Button to="/my-reviews" variant="secondary" size="sm">
              My Reviews
            </Button>
          ) : (
            <p className={styles.hint}>You’ll be asked to log in first.</p>
          )}
        </div>
      </header>

      {featured && !isFiltering && (
        <ReviewCard
          review={featured}
          isOwner={isOwner(featured)}
          onDelete={setDeleting}
          average={averages.get(coffeeKey(featured))}
          featured
        />
      )}

      <ReviewFilters
        filters={filters}
        origins={origins}
        roasters={roasters}
        popularNotes={popularNotes}
        onChange={updateFilters}
        onClear={() => updateFilters(DEFAULT_FILTERS)}
        signedIn={Boolean(user)}
      />

      <section aria-labelledby="reviews-title" className={styles.results}>
        <div className={styles.resultsHead}>
          <h2 id="reviews-title" ref={resultsRef} tabIndex={-1} className={styles.resultsTitle}>
            {isFiltering ? 'Matching reviews' : 'Latest reviews'}
          </h2>
          <p className={styles.count} aria-hidden="true">
            {countText}
          </p>
          <p className="visually-hidden" role="status">
            {announced}
          </p>
        </div>
        {items.length ? (
          <ul className={styles.grid} role="list">
            {items.map((review) => (
              <li key={review.id}>
                <ReviewCard
                  review={review}
                  isOwner={isOwner(review)}
                  onDelete={setDeleting}
                  average={averages.get(coffeeKey(review))}
                  justSaved={justSaved?.id === review.id ? justSaved.kind : undefined}
                />
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState
            title={
              filters.mine
                ? 'You haven’t written any reviews yet'
                : 'No reviews match those filters'
            }
            illustration={<SearchX className={styles.emptyIcon} />}
            actions={
              <>
                <Button variant="secondary" onClick={() => updateFilters(DEFAULT_FILTERS)}>
                  Clear filters
                </Button>
                <Button to={writeHref} icon={PenLine}>
                  Write a review
                </Button>
              </>
            }
          >
            <p>Try another origin or tasting note — or be the first to review it.</p>
          </EmptyState>
        )}
        <Pagination page={current} pageCount={pageCount} onChange={goToPage} label="Review pages" />
      </section>

      <DeleteReviewDialog
        review={deleting}
        onCancel={() => setDeleting(null)}
        onConfirm={confirmDelete}
        returnFocusRef={resultsRef}
      />
    </div>
  );
}
