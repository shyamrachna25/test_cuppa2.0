import PropTypes from 'prop-types';
import { BookOpen, Star, FlaskConical, Trophy } from 'lucide-react';
import styles from './StatsSummary.module.css';

/** Compact summary strip. Values are computed by computeBrewStats(). */
export default function StatsSummary({ stats }) {
  const share = stats.total ? Math.round((stats.topMethodCount / stats.total) * 100) : 0;
  const items = [
    {
      icon: BookOpen,
      label: 'Total brews',
      value: stats.total.toLocaleString('en-US'),
      detail: 'in your journal',
    },
    {
      icon: Star,
      label: 'Average rating',
      value: stats.averageRating ?? '—',
      detail: 'out of 5 cups',
    },
    {
      icon: FlaskConical,
      label: 'Most-used method',
      value: stats.topMethod ?? '—',
      detail: stats.topMethod ? `${share}% of your brews` : 'no brews yet',
    },
    {
      icon: Trophy,
      label: 'Five-cup brews',
      value: stats.fiveCupCount.toLocaleString('en-US'),
      detail: 'your exceptional cups',
    },
  ];

  return (
    <section aria-labelledby="stats-title" className={styles.wrap}>
      <h2 id="stats-title" className="visually-hidden">
        Journal summary
      </h2>
      <dl className={styles.stats}>
        {items.map(({ icon: Icon, label, value, detail }) => (
          <div key={label} className={styles.stat}>
            <dt className={styles.label}>
              <Icon aria-hidden="true" className={styles.icon} />
              {label}
            </dt>
            <dd className={styles.value}>{value}</dd>
            <dd className={styles.detail}>{detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

StatsSummary.propTypes = {
  stats: PropTypes.shape({
    total: PropTypes.number.isRequired,
    averageRating: PropTypes.number,
    topMethod: PropTypes.string,
    topMethodCount: PropTypes.number.isRequired,
    fiveCupCount: PropTypes.number.isRequired,
  }).isRequired,
};
