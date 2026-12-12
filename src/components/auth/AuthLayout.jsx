import PropTypes from 'prop-types';
import styles from './AuthLayout.module.css';

/**
 * The original Cuppa sign-in card, centred on the coffee-bean pattern, with the
 * caramel-to-cherry stripe and a short quote underneath.
 */
export default function AuthLayout({ title, intro, children, quote }) {
  return (
    <div className={styles.page}>
      <section className={styles.card} aria-labelledby="auth-title">
        <svg className={styles.cup} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path className={styles.cupBody} d="M4 10h12v5a6 6 0 0 1-6 6 6 6 0 0 1-6-6v-5z" />
          <path d="M16 11h2a2.5 2.5 0 0 1 0 5h-2" fill="none" strokeWidth="1.6" />
          <path
            d="M8 7c-.8-1 .8-1.6 0-3M12 7c-.8-1 .8-1.6 0-3"
            fill="none"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </svg>
        <h1 id="auth-title" className={styles.title}>
          {title}
        </h1>
        <p className={styles.intro}>{intro}</p>
        {children}
      </section>
      <p className={styles.quote} aria-hidden="true">
        “{quote}”
      </p>
    </div>
  );
}

AuthLayout.propTypes = {
  title: PropTypes.string.isRequired,
  intro: PropTypes.node.isRequired,
  children: PropTypes.node.isRequired,
  quote: PropTypes.string.isRequired,
};
