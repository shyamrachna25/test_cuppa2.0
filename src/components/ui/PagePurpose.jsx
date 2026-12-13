import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { ArrowRight, Info } from 'lucide-react';
import styles from './PagePurpose.module.css';

/**
 * One line at the top of a page saying what it is for, with a link to the page people
 * often confuse it with (usability study: Log a Brew vs. Write a review).
 */
export default function PagePurpose({ children, linkTo, linkLabel, tone = 'light' }) {
  return (
    <p className={`${styles.purpose} ${styles[tone]}`}>
      <Info aria-hidden="true" className={styles.icon} />
      <span>
        {children}
        {linkTo && (
          <>
            {' '}
            <Link to={linkTo} className={styles.link}>
              {linkLabel}
              <ArrowRight aria-hidden="true" />
            </Link>
          </>
        )}
      </span>
    </p>
  );
}

PagePurpose.propTypes = {
  children: PropTypes.node.isRequired,
  linkTo: PropTypes.string,
  linkLabel: PropTypes.string,
  tone: PropTypes.oneOf(['light', 'plain']),
};
