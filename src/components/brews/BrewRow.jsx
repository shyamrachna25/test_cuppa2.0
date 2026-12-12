import PropTypes from 'prop-types';
import { Link, useLocation } from 'react-router-dom';
import { Eye, Pencil, Repeat2, Trash2, Sparkles } from 'lucide-react';
import CupScore from '../ui/CupScore.jsx';
import RecipeSpecs from './RecipeSpecs.jsx';
import MethodTag from './MethodTag.jsx';
import { brewShape } from './brewShape.js';
import { METHOD_COLORS } from '../../data/constants.js';
import { formatDate, formatDateParts } from '../../utils/format.js';
import styles from './BrewRow.module.css';

/** One journal entry in the brew history. */
export default function BrewRow({ brew, highlighted = false, onView, onDelete }) {
  const location = useLocation();
  const { day, month, year, weekday } = formatDateParts(brew.date);
  const context = `${brew.bean}, ${formatDate(brew.date)}`;

  return (
    <article
      className={`${styles.row} ${highlighted ? styles.highlighted : ''}`}
      style={{ '--method': METHOD_COLORS[brew.method] ?? METHOD_COLORS.Other }}
      aria-labelledby={`${brew.id}-title`}
    >
      <p className={styles.date}>
        <span className={styles.weekday} aria-hidden="true">
          {weekday}
        </span>
        <span className={styles.day} aria-hidden="true">
          {day}
        </span>
        <span className={styles.month} aria-hidden="true">
          {month} {year}
        </span>
        <span className="visually-hidden">
          Brewed {formatDate(brew.date, { dateStyle: 'full' })}
        </span>
      </p>

      <div className={styles.body}>
        {highlighted && (
          <p className={styles.newTag}>
            <Sparkles aria-hidden="true" /> Just saved
          </p>
        )}
        <h3 id={`${brew.id}-title`} className={styles.title}>
          {brew.bean}
        </h3>
        <p className={styles.meta}>
          <MethodTag method={brew.method} />
          {brew.origin && <span>{brew.origin}</span>}
        </p>
        <RecipeSpecs brew={brew} />
        {brew.notes && <p className={styles.notes}>{brew.notes}</p>}
      </div>

      <div className={styles.side}>
        <CupScore rating={brew.rating} size="sm" showLabel />
        <ul className={styles.actions} role="list">
          <li>
            <button
              type="button"
              className={styles.action}
              onClick={(e) => onView(brew, e.currentTarget)}
            >
              <Eye aria-hidden="true" />
              Details<span className="visually-hidden"> for {context}</span>
            </button>
          </li>
          <li>
            <Link
              to={`/brews/${brew.id}/edit`}
              state={{ from: location.search }}
              className={styles.action}
            >
              <Pencil aria-hidden="true" />
              Edit<span className="visually-hidden"> {context}</span>
            </Link>
          </li>
          <li>
            <Link to={`/brews/new?repeat=${brew.id}`} className={styles.action}>
              <Repeat2 aria-hidden="true" />
              Repeat<span className="visually-hidden"> {context}</span>
            </Link>
          </li>
          <li>
            <button
              type="button"
              className={`${styles.action} ${styles.danger}`}
              onClick={(e) => onDelete(brew, e.currentTarget)}
            >
              <Trash2 aria-hidden="true" />
              Delete<span className="visually-hidden"> {context}</span>
            </button>
          </li>
        </ul>
      </div>
    </article>
  );
}

BrewRow.propTypes = {
  brew: brewShape.isRequired,
  highlighted: PropTypes.bool,
  onView: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};
