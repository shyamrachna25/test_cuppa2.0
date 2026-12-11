import PropTypes from 'prop-types';
import { Repeat2, MapPin, Coffee, Eye } from 'lucide-react';
import Button from '../ui/Button.jsx';
import CupScore from '../ui/CupScore.jsx';
import RecipeSpecs from './RecipeSpecs.jsx';
import { brewShape } from './brewShape.js';
import { formatDate } from '../../utils/format.js';
import styles from './BestBrew.module.css';

/** The user's highest-rated (most recent on ties) brew, with a one-tap repeat. */
export default function BestBrew({ brew, onViewDetails }) {
  const [first, ...rest] = brew.bean.split(' · ');
  const lot = rest.join(' · ');
  return (
    <section className={styles.best} aria-labelledby="best-title">
      <div className={styles.ring} aria-hidden="true" />
      <div className={styles.head}>
        <p className={styles.eyebrow}>Your best brew</p>
        <CupScore rating={brew.rating} size="md" tone="light" showLabel />
      </div>
      <h2 id="best-title" className={styles.title}>
        {lot ? (
          <>
            <span className={styles.roaster}>{first} · </span>
            <span className={styles.lot}>{lot}</span>
          </>
        ) : (
          brew.bean
        )}
      </h2>
      <p className={styles.meta}>
        <span>
          <MapPin aria-hidden="true" /> {brew.origin}
        </span>
        <span>
          <Coffee aria-hidden="true" /> {brew.method}
        </span>
        <span>Brewed {formatDate(brew.date)}</span>
      </p>

      <RecipeSpecs brew={brew} variant="feature" />

      {brew.notes && (
        <blockquote className={styles.notes}>
          <p>
            <span className="visually-hidden">Tasting notes: </span>“{brew.notes}”
          </p>
        </blockquote>
      )}

      <div className={styles.actions}>
        <Button to={`/brews/new?repeat=${brew.id}`} variant="light" icon={Repeat2}>
          Repeat this brew
        </Button>
        <button type="button" className={styles.link} onClick={() => onViewDetails(brew)}>
          <Eye aria-hidden="true" /> View details
        </button>
      </div>
    </section>
  );
}

BestBrew.propTypes = {
  brew: brewShape.isRequired,
  onViewDetails: PropTypes.func.isRequired,
};
