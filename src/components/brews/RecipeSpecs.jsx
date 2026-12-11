import PropTypes from 'prop-types';
import { Scale, Timer, Thermometer, Disc3 } from 'lucide-react';
import { brewShape } from './brewShape.js';
import { formatBrewTime, formatRatio, formatTemp } from '../../utils/format.js';
import styles from './RecipeSpecs.module.css';

/** Ratio · grind · time · temperature as a labelled description list. */
export default function RecipeSpecs({ brew, variant = 'inline' }) {
  const specs = [
    { icon: Scale, label: 'Ratio', value: formatRatio(brew.ratio) },
    { icon: Disc3, label: 'Grind', value: brew.grind },
    { icon: Timer, label: 'Brew time', value: formatBrewTime(brew.brewTimeSec) },
    { icon: Thermometer, label: 'Water temperature', value: formatTemp(brew.tempF) },
  ];

  return (
    <dl className={`${styles.specs} ${styles[variant]}`}>
      {specs.map(({ icon: Icon, label, value }) => (
        <div key={label} className={styles.spec}>
          <dt>
            <Icon aria-hidden="true" className={styles.icon} />
            <span className={variant === 'inline' ? 'visually-hidden' : styles.label}>{label}</span>
          </dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

RecipeSpecs.propTypes = {
  brew: brewShape.isRequired,
  variant: PropTypes.oneOf(['inline', 'grid', 'feature']),
};
