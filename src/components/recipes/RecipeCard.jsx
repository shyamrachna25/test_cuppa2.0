import PropTypes from 'prop-types';
import { Coffee, PencilLine, Sparkles, Trash2 } from 'lucide-react';
import Button from '../ui/Button.jsx';
import MethodTag from '../brews/MethodTag.jsx';
import RecipeSpecGrid from './RecipeSpecGrid.jsx';
import RecipeTrend from './RecipeTrend.jsx';
import BeanName from './BeanName.jsx';
import { recipeShape } from './recipeShape.js';
import { METHOD_COLORS } from '../../data/constants.js';
import { formatRelativeDate, pluralize } from '../../utils/format.js';
import styles from './RecipeCards.module.css';

/** A saved recipe with how it has been going, and one-tap Brew this. */
export default function RecipeCard({ recipe, stats, justSaved = false, onRename, onRemove }) {
  return (
    <article
      className={`${styles.card} ${styles.saved} ${justSaved ? styles.justSaved : ''}`}
      style={{ '--method': METHOD_COLORS[recipe.method] ?? METHOD_COLORS.Other }}
      aria-labelledby={`${recipe.id}-title`}
    >
      {justSaved && (
        <p className={styles.newTag}>
          <Sparkles aria-hidden="true" /> Just saved
        </p>
      )}
      <div className={styles.cardHead}>
        <MethodTag method={recipe.method} />
      </div>
      <h3 id={`${recipe.id}-title`} className={styles.title}>
        {recipe.name}
      </h3>
      <p className={styles.bean}>
        <BeanName bean={recipe.bean} />
      </p>
      <RecipeSpecGrid recipe={recipe} />
      {stats.count > 0 ? (
        <>
          <p className={styles.evidence}>
            Brewed {pluralize(stats.count, 'time')} · averages{' '}
            <strong>{stats.average.toFixed(1)} cups</strong> · last brewed{' '}
            {formatRelativeDate(stats.lastDate)}
          </p>
          <RecipeTrend ratings={stats.recent} trend={stats.trend} />
        </>
      ) : (
        <p className={styles.evidence}>Not brewed with this coffee yet.</p>
      )}
      <div className={styles.cardActions}>
        <Button to={`/brews/new?recipe=${recipe.id}`} size="sm" icon={Coffee}>
          Brew this<span className="visually-hidden">: {recipe.name}</span>
        </Button>
        <div className={styles.iconActions}>
          <button
            type="button"
            className={styles.iconButton}
            onClick={(e) => onRename(recipe, e.currentTarget)}
            title="Rename"
          >
            <PencilLine aria-hidden="true" />
            <span className="visually-hidden">Rename {recipe.name}</span>
          </button>
          <button
            type="button"
            className={`${styles.iconButton} ${styles.danger}`}
            onClick={(e) => onRemove(recipe, e.currentTarget)}
            title="Remove"
          >
            <Trash2 aria-hidden="true" />
            <span className="visually-hidden">Remove {recipe.name}</span>
          </button>
        </div>
      </div>
    </article>
  );
}

RecipeCard.propTypes = {
  recipe: recipeShape.isRequired,
  stats: PropTypes.shape({
    count: PropTypes.number.isRequired,
    average: PropTypes.number,
    lastDate: PropTypes.string,
    recent: PropTypes.arrayOf(PropTypes.number).isRequired,
    trend: PropTypes.number,
  }).isRequired,
  justSaved: PropTypes.bool,
  onRename: PropTypes.func.isRequired,
  onRemove: PropTypes.func.isRequired,
};
