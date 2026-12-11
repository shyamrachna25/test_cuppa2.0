import PropTypes from 'prop-types';
import styles from './EmptyState.module.css';

export default function EmptyState({ title, children, actions, illustration, headingLevel = 3 }) {
  const Heading = `h${headingLevel}`;
  return (
    <div className={styles.empty}>
      {illustration && (
        <div className={styles.art} aria-hidden="true">
          {illustration}
        </div>
      )}
      <Heading className={styles.title}>{title}</Heading>
      {children && <div className={styles.body}>{children}</div>}
      {actions && <div className={styles.actions}>{actions}</div>}
    </div>
  );
}

EmptyState.propTypes = {
  title: PropTypes.string.isRequired,
  children: PropTypes.node,
  actions: PropTypes.node,
  illustration: PropTypes.node,
  headingLevel: PropTypes.oneOf([2, 3]),
};
