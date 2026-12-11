import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import styles from './FormPageHeader.module.css';

export default function FormPageHeader({ eyebrow, title, description, backTo = '/brews', badge }) {
  return (
    <header className={styles.header}>
      <Link to={backTo} className={styles.back}>
        <ArrowLeft aria-hidden="true" /> Back to My Brews
      </Link>
      <p className={styles.eyebrow}>
        {eyebrow}
        {badge}
      </p>
      <h1 className={styles.title}>{title}</h1>
      {description && <div className={styles.description}>{description}</div>}
    </header>
  );
}

FormPageHeader.propTypes = {
  eyebrow: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.node,
  backTo: PropTypes.string,
  badge: PropTypes.node,
};
