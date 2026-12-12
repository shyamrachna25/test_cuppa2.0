import PropTypes from 'prop-types';
import styles from './Wordmark.module.css';

/** The original Cuppa mark (a steaming cup) beside the name in the display serif. */
export default function Wordmark({ tone = 'dark', size = 'md' }) {
  return (
    <span className={`${styles.wordmark} ${styles[tone]} ${styles[size]}`}>
      <svg className={styles.mark} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path className={styles.cup} d="M4 10h12v5a6 6 0 0 1-6 6 6 6 0 0 1-6-6v-5z" />
        <path
          className={styles.line}
          d="M16 11h2a2.5 2.5 0 0 1 0 5h-2"
          fill="none"
          strokeWidth="1.6"
        />
        <path
          className={`${styles.line} ${styles.steam}`}
          d="M8 7c-.8-1 .8-1.6 0-3"
          fill="none"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          className={`${styles.line} ${styles.steam} ${styles.steamLate}`}
          d="M12 7c-.8-1 .8-1.6 0-3"
          fill="none"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </svg>
      <span className={styles.text}>Cuppa</span>
    </span>
  );
}

Wordmark.propTypes = {
  tone: PropTypes.oneOf(['dark', 'light']),
  size: PropTypes.oneOf(['md', 'lg']),
};
