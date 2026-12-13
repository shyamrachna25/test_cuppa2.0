import PropTypes from 'prop-types';
import { Link, useLocation } from 'react-router-dom';
import { BookmarkCheck, BookmarkPlus, Eye, Pencil, Repeat2, Sparkles, Trash2 } from 'lucide-react';
import CupScore from '../ui/CupScore.jsx';
import MethodTag from './MethodTag.jsx';
import { brewShape } from './brewShape.js';
import { METHOD_COLORS } from '../../data/constants.js';
import {
  formatBrewTime,
  formatDate,
  formatRatio,
  formatRelativeDate,
  formatTemp,
} from '../../utils/format.js';
import styles from './BrewCard.module.css';

/**
 * The original Cuppa brew card (method-coloured edge, recipe grid, cups, relative date),
 * rebuilt with labelled actions and a Repeat shortcut.
 */
export default function BrewCard({
  brew,
  highlighted = false,
  onView,
  onDelete,
  savedRecipe,
  onSaveRecipe,
}) {
  const location = useLocation();
  const context = `${brew.bean}, ${formatDate(brew.date)}`;
  const [roaster, ...rest] = brew.bean.split(' · ');
  const lot = rest.join(' · ');
  const specs = [
    ['Ratio', formatRatio(brew.ratio)],
    ['Grind', brew.grind],
    ['Time', formatBrewTime(brew.brewTimeSec)],
    ['Water', formatTemp(brew.tempF)],
  ];

  return (
    <article
      className={`${styles.card} ${highlighted ? styles.highlighted : ''}`}
      style={{ '--method': METHOD_COLORS[brew.method] ?? METHOD_COLORS.Other }}
      aria-labelledby={`${brew.id}-card-title`}
    >
      {highlighted && (
        <p className={styles.newTag}>
          <Sparkles aria-hidden="true" /> Just saved
        </p>
      )}
      <h3 id={`${brew.id}-card-title`} className={styles.title}>
        {lot ? (
          <>
            <span className={styles.roaster}>
              {roaster}
              <span className="visually-hidden"> · </span>
            </span>
            {lot}
          </>
        ) : (
          brew.bean
        )}
      </h3>
      <p className={styles.meta}>
        <MethodTag method={brew.method} />
        {brew.origin && <span className={styles.origin}>{brew.origin}</span>}
      </p>

      <dl className={styles.specs}>
        {specs.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      {brew.notes && <p className={styles.notes}>{brew.notes}</p>}

      <p className={styles.when}>
        <time dateTime={brew.date} title={formatDate(brew.date, { dateStyle: 'full' })}>
          {formatRelativeDate(brew.date)}
        </time>
      </p>

      <div className={styles.footer}>
        <CupScore rating={brew.rating} size="sm" showLabel />
        <ul className={styles.actions} role="list">
          <li>
            <button
              type="button"
              className={styles.iconButton}
              onClick={(e) => onView(brew, e.currentTarget)}
              title="Details"
            >
              <Eye aria-hidden="true" />
              <span className="visually-hidden">Details for {context}</span>
            </button>
          </li>
          <li>
            <Link to={`/brews/new?repeat=${brew.id}`} className={styles.iconButton} title="Repeat">
              <Repeat2 aria-hidden="true" />
              <span className="visually-hidden">Repeat {context}</span>
            </Link>
          </li>
          {onSaveRecipe && (
            <li>
              {savedRecipe ? (
                <Link
                  to="/recipes"
                  className={`${styles.iconButton} ${styles.saved}`}
                  title={`In Recipe Book as “${savedRecipe}”`}
                >
                  <BookmarkCheck aria-hidden="true" />
                  <span className="visually-hidden">
                    {context} is saved in your Recipe Book as {savedRecipe}
                  </span>
                </Link>
              ) : (
                <button
                  type="button"
                  className={styles.iconButton}
                  onClick={(e) => onSaveRecipe(brew, e.currentTarget)}
                  title="Save as recipe"
                >
                  <BookmarkPlus aria-hidden="true" />
                  <span className="visually-hidden">Save {context} as a recipe</span>
                </button>
              )}
            </li>
          )}
          <li>
            <Link
              to={`/brews/${brew.id}/edit`}
              state={{ from: location.search }}
              className={styles.iconButton}
              title="Edit"
            >
              <Pencil aria-hidden="true" />
              <span className="visually-hidden">Edit {context}</span>
            </Link>
          </li>
          <li>
            <button
              type="button"
              className={`${styles.iconButton} ${styles.danger}`}
              onClick={(e) => onDelete(brew, e.currentTarget)}
              title="Delete"
            >
              <Trash2 aria-hidden="true" />
              <span className="visually-hidden">Delete {context}</span>
            </button>
          </li>
        </ul>
      </div>
    </article>
  );
}

BrewCard.propTypes = {
  brew: brewShape.isRequired,
  highlighted: PropTypes.bool,
  onView: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  savedRecipe: PropTypes.string,
  onSaveRecipe: PropTypes.func,
};
