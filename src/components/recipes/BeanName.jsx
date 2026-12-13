import PropTypes from 'prop-types';
import styles from './RecipeCards.module.css';

/** "Roaster · Lot" with the roaster in cherry, as on the brew cards. */
export default function BeanName({ bean }) {
  const [roaster, ...rest] = bean.split(' · ');
  const lot = rest.join(' · ');
  if (!lot) return <span className={styles.lot}>{bean}</span>;
  return (
    <>
      <span className={styles.roaster}>{roaster}</span>
      <span className={styles.sep}> · </span>
      <span className={styles.lot}>{lot}</span>
    </>
  );
}

BeanName.propTypes = { bean: PropTypes.string.isRequired };
