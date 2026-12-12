import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { MapPin, Pencil, Trash2, UserRound } from 'lucide-react';
import CupScore from '../../../components/ui/CupScore.jsx';
import CoffeeBag from '../../../components/illustrations/CoffeeBag.jsx';
import { formatDate, formatRelativeDate } from '../../../utils/format.js';
import { reviewShape } from '../reviewShape.js';
import styles from './ReviewCard.module.css';

export default function ReviewCard({ review, isOwner, onDelete, average, featured = false }) {
  const country = review.origin.split(',')[0];
  const headingId = `${review.id}-title`;
  const Heading = featured ? 'h2' : 'h3';

  return (
    <article
      className={`${styles.card} ${featured ? styles.featured : ''}`}
      aria-labelledby={headingId}
    >
      <div className={styles.art} aria-hidden="true">
        <CoffeeBag
          seed={review.roaster + review.origin}
          label={country}
          sublabel={review.process}
          className={styles.bag}
        />
      </div>
      <div className={styles.body}>
        {featured && <p className={styles.kicker}>Featured review</p>}
        <div className={styles.topline}>
          <CupScore rating={review.rating} size={featured ? 'md' : 'sm'} showLabel />
          {isOwner && <span className={styles.mine}>Your review</span>}
        </div>
        <Heading id={headingId} className={styles.coffee}>
          {review.coffee}
        </Heading>
        <p className={styles.roaster}>{review.roaster}</p>
        <p className={styles.origin}>
          <MapPin aria-hidden="true" />
          {review.origin}
          {review.roastLevel && <span> · {review.roastLevel} roast</span>}
        </p>
        <ul className={styles.notes} role="list" aria-label="Tasting notes">
          {review.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
        <p className={styles.text}>{review.body}</p>
        {average && (
          <p className={styles.average}>
            <span className={styles.averageValue}>{average.average.toFixed(1)}</span>
            <span>
              Average from {average.count} {average.count === 1 ? 'review' : 'reviews'}
              <span className="visually-hidden">
                {' '}
                of {review.coffee} by {review.roaster}
              </span>
            </span>
          </p>
        )}
        <footer className={styles.footer}>
          <p className={styles.byline}>
            <UserRound aria-hidden="true" />
            <span>
              Reviewed by {review.authorName},{' '}
              <time dateTime={review.date} title={formatDate(review.date, { dateStyle: 'full' })}>
                {formatRelativeDate(review.date).toLowerCase()}
              </time>
            </span>
          </p>
          {isOwner && (
            <div className={styles.actions}>
              <Link to={`/tastings/${review.id}/edit`} className={styles.action}>
                <Pencil aria-hidden="true" /> Edit
                <span className="visually-hidden"> your review of {review.coffee}</span>
              </Link>
              <button
                type="button"
                className={`${styles.action} ${styles.danger}`}
                onClick={() => onDelete(review)}
              >
                <Trash2 aria-hidden="true" /> Delete
                <span className="visually-hidden"> your review of {review.coffee}</span>
              </button>
            </div>
          )}
        </footer>
      </div>
    </article>
  );
}

ReviewCard.propTypes = {
  review: reviewShape.isRequired,
  isOwner: PropTypes.bool.isRequired,
  onDelete: PropTypes.func.isRequired,
  average: PropTypes.shape({ average: PropTypes.number, count: PropTypes.number }),
  featured: PropTypes.bool,
};
