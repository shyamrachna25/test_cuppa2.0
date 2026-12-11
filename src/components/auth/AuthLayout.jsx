import PropTypes from 'prop-types';
import HeroStillLife from '../illustrations/HeroStillLife.jsx';
import styles from './AuthLayout.module.css';

/** Split screen: illustration + quote on the left, form on the right. Art is hidden on small screens. */
export default function AuthLayout({ title, intro, children, quote }) {
  return (
    <div className={styles.split}>
      <div className={styles.art} aria-hidden="true">
        <HeroStillLife variant="dusk" className={styles.illustration} />
        <div className={styles.overlay}>
          <blockquote className={styles.quote}>
            <p>{quote}</p>
          </blockquote>
          <p className={styles.attribution}>Cuppa · brew journal &amp; tasting board</p>
        </div>
      </div>
      <section className={styles.panel} aria-labelledby="auth-title">
        <div className={styles.inner}>
          <h1 id="auth-title" className={styles.title}>
            {title}
          </h1>
          <p className={styles.intro}>{intro}</p>
          {children}
        </div>
      </section>
    </div>
  );
}

AuthLayout.propTypes = {
  title: PropTypes.string.isRequired,
  intro: PropTypes.node.isRequired,
  children: PropTypes.node.isRequired,
  quote: PropTypes.string.isRequired,
};
