import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import PagePurpose from '../ui/PagePurpose.jsx';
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
      <div className={styles.purpose}>
        <PagePurpose linkTo="/tastings/new" linkLabel="Write a review instead">
          This saves a recipe you brewed at home to your <strong>private</strong> journal. Want to
          tell other people what you thought of a coffee you bought?
        </PagePurpose>
      </div>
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
