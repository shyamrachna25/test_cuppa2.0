import PropTypes from 'prop-types';
import { TrendingDown, TrendingUp, MoveRight } from 'lucide-react';
import styles from './RecipeCards.module.css';

/**
 * Last few ratings as a small line (decorative) plus the trend written out in words, so the
 * meaning never depends on reading the line.
 */
export default function RecipeTrend({ ratings, trend }) {
  if (ratings.length < 2) return null;
  const w = 96;
  const h = 28;
  const step = w / (ratings.length - 1);
  const y = (r) => h - 3 - ((r - 1) / 4) * (h - 6);
  const points = ratings.map((r, i) => `${(i * step).toFixed(1)},${y(r).toFixed(1)}`).join(' ');
  const last = ratings[ratings.length - 1];

  let Icon = MoveRight;
  let text = 'Steady over your last brews';
  if (trend != null && trend >= 0.3) {
    Icon = TrendingUp;
    text = `Up ${trend.toFixed(1)} cups over your last 3 brews`;
  } else if (trend != null && trend <= -0.3) {
    Icon = TrendingDown;
    text = `Down ${Math.abs(trend).toFixed(1)} cups over your last 3 brews`;
  } else if (trend == null) {
    text = 'Brew it a few more times to see a trend';
  }

  return (
    <div className={styles.trend}>
      <svg
        className={styles.spark}
        viewBox={`-4 0 ${w + 8} ${h}`}
        width={w + 8}
        height={h}
        aria-hidden="true"
        focusable="false"
      >
        <polyline points={points} fill="none" />
        <circle cx={(ratings.length - 1) * step} cy={y(last)} r="4" />
      </svg>
      <p className={styles.trendText}>
        <Icon aria-hidden="true" /> {text}
      </p>
    </div>
  );
}

RecipeTrend.propTypes = {
  ratings: PropTypes.arrayOf(PropTypes.number).isRequired,
  trend: PropTypes.number,
};
