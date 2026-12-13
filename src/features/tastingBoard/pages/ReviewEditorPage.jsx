import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import EmptyState from '../../../components/ui/EmptyState.jsx';
import Button from '../../../components/ui/Button.jsx';
import PagePurpose from '../../../components/ui/PagePurpose.jsx';
import { useAuth } from '../../../context/AuthContext.jsx';
import { useToast } from '../../../context/ToastContext.jsx';
import useDocumentTitle from '../../../hooks/useDocumentTitle.js';
import useReviews from '../hooks/useReviews.js';
import ReviewForm, { EMPTY_REVIEW } from '../components/ReviewForm.jsx';
import styles from './ReviewEditorPage.module.css';

/** Create (no :id) or edit (:id) a review. Editing is limited to the review's author. */
export default function ReviewEditorPage() {
  const { id } = useParams();
  const editing = Boolean(id);
  useDocumentTitle(editing ? 'Edit review' : 'Write a review');
  const { user } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  // Go back to where the edit started (Coffee Reviews or My Reviews).
  const returnTo = location.state?.from === '/my-reviews' ? '/my-reviews' : '/tastings';
  const returnLabel = returnTo === '/my-reviews' ? 'My Reviews' : 'Coffee Reviews';
  const { reviews, isOwner, addReview, updateReview } = useReviews(user);
  const review = editing ? reviews.find((r) => r.id === id) : null;

  if (editing && (!review || !isOwner(review))) {
    return (
      <div className={styles.page}>
        <h1 className="visually-hidden">Review unavailable</h1>
        <EmptyState
          headingLevel={2}
          title="You can only edit your own reviews"
          actions={<Button to="/tastings">Back to Coffee Reviews</Button>}
        >
          <p>This review doesn’t exist or belongs to another member.</p>
        </EmptyState>
      </div>
    );
  }

  const initial = review
    ? { ...EMPTY_REVIEW, ...review, notes: review.notes.join(', ') }
    : EMPTY_REVIEW;

  const handleSubmit = (record) => {
    if (editing) {
      updateReview(review.id, record);
      notify({
        tone: 'success',
        title: 'Review updated',
        message: `Your review of ${record.coffee} was saved.`,
      });
      navigate(returnTo, { state: { highlight: { id: review.id, kind: 'updated' } } });
    } else {
      const created = addReview(record);
      notify({
        tone: 'success',
        title: 'Review published',
        message: `Thanks for sharing ${record.coffee} with the community.`,
      });
      navigate('/tastings', { state: { highlight: { id: created.id, kind: 'posted' } } });
    }
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link to={returnTo} className={styles.back}>
          <ArrowLeft aria-hidden="true" /> Back to {returnLabel}
        </Link>
        <p className={styles.eyebrow}>{editing ? 'Editing your review' : 'Share a coffee'}</p>
        <h1 className={styles.title}>
          {editing ? `Edit review: ${review.coffee}` : 'Write a review'}
        </h1>
        <p className={styles.intro}>
          {editing
            ? 'Update your rating or notes. Changes appear on the board straight away.'
            : 'Tell other brewers what you tasted and how you brewed it.'}
        </p>
        <div className={styles.purpose}>
          <PagePurpose linkTo="/brews/new" linkLabel="Log a Brew instead">
            Your review is <strong>public</strong> on Coffee Reviews. Just want to save your own
            brewing recipe privately?
          </PagePurpose>
        </div>
      </header>
      <ReviewForm
        initialValues={initial}
        submitLabel={editing ? 'Save review' : 'Publish review'}
        onSubmit={handleSubmit}
        onCancel={() => navigate(returnTo)}
      />
    </div>
  );
}
