import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import EmptyState from '../../../components/ui/EmptyState.jsx';
import Button from '../../../components/ui/Button.jsx';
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
  const { reviews, isOwner, addReview, updateReview } = useReviews(user);
  const review = editing ? reviews.find((r) => r.id === id) : null;

  if (editing && (!review || !isOwner(review))) {
    return (
      <div className={styles.page}>
        <h1 className="visually-hidden">Review unavailable</h1>
        <EmptyState
          headingLevel={2}
          title="You can only edit your own reviews"
          actions={<Button to="/tasting-board">Back to the Tasting Board</Button>}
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
      notify({ tone: 'success', message: `Your review of ${record.coffee} was updated.` });
    } else {
      addReview(record);
      notify({
        tone: 'success',
        title: 'Review published',
        message: `Thanks for sharing ${record.coffee} with the community.`,
      });
    }
    navigate('/tasting-board');
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link to="/tasting-board" className={styles.back}>
          <ArrowLeft aria-hidden="true" /> Back to the Tasting Board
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
      </header>
      <ReviewForm
        initialValues={initial}
        submitLabel={editing ? 'Save review' : 'Publish review'}
        onSubmit={handleSubmit}
        onCancel={() => navigate('/tasting-board')}
      />
    </div>
  );
}
