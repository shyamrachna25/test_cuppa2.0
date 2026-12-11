import PropTypes from 'prop-types';
import styles from './Wordmark.module.css';

/** "Cuppa" set in Playfair italic beside a hand-drawn coffee-ring mark. */
export default function Wordmark({ tone = 'dark', size = 'md' }) {
  return (
    <span className={`${styles.wordmark} ${styles[tone]} ${styles[size]}`}>
      <svg className={styles.mark} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
        <path
          d="M20 5.5c8.3-.2 14.6 6.4 14.5 14.6-.1 8.1-6.7 14.5-14.8 14.4C11.6 34.4 5.4 27.9 5.5 19.8 5.6 13.6 9.5 8.6 15 6.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M12.5 11.5c-2.4 2.3-3.6 5.3-3.4 8.6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.55"
        />
        <circle cx="20" cy="20" r="4.2" className={styles.bean} />
      </svg>
      <span className={styles.text}>Cuppa</span>
    </span>
  );
}

Wordmark.propTypes = {
  tone: PropTypes.oneOf(['dark', 'light']),
  size: PropTypes.oneOf(['md', 'lg']),
};
