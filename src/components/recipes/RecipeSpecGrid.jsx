import PropTypes from 'prop-types';
import { formatBrewTime, formatRatio, formatTemp } from '../../utils/format.js';
import styles from './RecipeCards.module.css';

/** Ratio · grind · time · water, the same grid the brew cards use. */
export default function RecipeSpecGrid({ recipe }) {
  const specs = [
    ['Ratio', formatRatio(recipe.ratio)],
    ['Grind', recipe.grind],
    ['Time', formatBrewTime(recipe.brewTimeSec)],
    ['Water', formatTemp(recipe.tempF)],
  ];
  return (
    <dl className={styles.specs}>
      {specs.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

RecipeSpecGrid.propTypes = {
  recipe: PropTypes.shape({
    ratio: PropTypes.number.isRequired,
    grind: PropTypes.string.isRequired,
    brewTimeSec: PropTypes.number.isRequired,
    tempF: PropTypes.number.isRequired,
  }).isRequired,
};
