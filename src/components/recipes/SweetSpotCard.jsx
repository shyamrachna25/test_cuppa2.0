import PropTypes from 'prop-types';
import { BookmarkCheck, BookmarkPlus, Coffee } from 'lucide-react';
import Button from '../ui/Button.jsx';
import MethodTag from '../brews/MethodTag.jsx';
import RecipeSpecGrid from './RecipeSpecGrid.jsx';
import BeanName from './BeanName.jsx';
import { sweetSpotShape } from './recipeShape.js';
import { METHOD_COLORS } from '../../data/constants.js';
import { formatRatio, pluralize } from '../../utils/format.js';
import styles from './RecipeCards.module.css';

/** One method's sweet spot: the recipe behind your best cups, with the evidence for it. */
export default function SweetSpotCard({ spot, saved, onSave }) {
  const id = `spot-${spot.method.replace(/\s+/g, '-').toLowerCase()}`;
  const lift =
    spot.nearAverage != null ? Math.round((spot.nearAverage - spot.methodAverage) * 10) / 10 : 0;
  return (
    <article
      className={styles.card}
      style={{ '--method': METHOD_COLORS[spot.method] ?? METHOD_COLORS.Other }}
      aria-labelledby={`${id}-title`}
    >
      <div className={styles.cardHead}>
        <MethodTag method={spot.method} />
        {lift > 0 && <p className={styles.lift}>+{lift.toFixed(1)} cups</p>}
      </div>
      <h3 id={`${id}-title`} className={styles.title}>
        Your {spot.method} sweet spot
      </h3>
      <p className={styles.bean}>
        <span className={styles.beanLabel}>Best with </span>
        <BeanName bean={spot.bean} />
      </p>
      <RecipeSpecGrid recipe={spot} />
      <p className={styles.evidence}>
        Brews at {formatRatio(spot.ratio)} average{' '}
        <strong>{spot.nearAverage?.toFixed(1)} cups</strong> across{' '}
        {pluralize(spot.nearCount, 'brew')}. Your {spot.method} average is{' '}
        {spot.methodAverage.toFixed(1)}.
      </p>
      <div className={styles.cardActions}>
        <Button to={`/brews/new?sweet=${encodeURIComponent(spot.method)}`} size="sm" icon={Coffee}>
          Brew this<span className="visually-hidden">: {spot.method} sweet spot</span>
        </Button>
        {saved ? (
          <p className={styles.savedNote}>
            <BookmarkCheck aria-hidden="true" /> In your Recipe Book as “{saved}”
          </p>
        ) : (
          <Button
            variant="secondary"
            size="sm"
            icon={BookmarkPlus}
            onClick={(e) => onSave(spot, e.currentTarget)}
          >
            Save<span className="visually-hidden"> {spot.method} sweet spot</span> to Recipe Book
          </Button>
        )}
      </div>
    </article>
  );
}

SweetSpotCard.propTypes = {
  spot: sweetSpotShape.isRequired,
  saved: PropTypes.string,
  onSave: PropTypes.func.isRequired,
};
