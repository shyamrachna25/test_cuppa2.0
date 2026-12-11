import PropTypes from 'prop-types';
import CupGlyph from './CupGlyph.jsx';
import styles from './CupScore.module.css';

/** Read-only cup rating. The text alternative ("4 of 5 cups") carries the meaning, not the fill. */
export default function CupScore({ rating, size = 'md', showLabel = false, tone = 'dark' }) {
  return (
    <span className={`${styles.score} ${styles[size]} ${styles[tone]}`}>
      <span className={styles.cups} aria-hidden="true">
        {[1, 2, 3, 4, 5].map((n) => (
          <CupGlyph key={n} filled={n <= rating} className={n <= rating ? styles.on : styles.off} />
        ))}
      </span>
      {showLabel ? <span className={styles.label}>{rating}/5</span> : null}
      <span className="visually-hidden">{`${rating} of 5 cups`}</span>
    </span>
  );
}

CupScore.propTypes = {
  rating: PropTypes.number.isRequired,
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  showLabel: PropTypes.bool,
  tone: PropTypes.oneOf(['dark', 'light']),
};
