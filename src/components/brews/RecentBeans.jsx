import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { Repeat2 } from 'lucide-react';
import CupScore from '../ui/CupScore.jsx';
import { brewShape } from './brewShape.js';
import { formatDate } from '../../utils/format.js';
import styles from './RecentBeans.module.css';

/** The last few distinct coffees brewed, each one tap from a repeat. */
export default function RecentBeans({ brews }) {
  return (
    <section className={styles.recent} aria-labelledby="recent-title">
      <h2 id="recent-title" className={styles.title}>
        Recently brewed
      </h2>
      <ol className={styles.list} role="list">
        {brews.map((brew) => (
          <li key={brew.id} className={styles.item}>
            <div className={styles.info}>
              <p className={styles.bean}>{brew.bean}</p>
              <p className={styles.meta}>
                {brew.method} · {formatDate(brew.date, { month: 'short', day: 'numeric' })}
              </p>
              <CupScore rating={brew.rating} size="sm" />
            </div>
            <Link to={`/brews/new?repeat=${brew.id}`} className={styles.repeat}>
              <Repeat2 aria-hidden="true" />
              <span className="visually-hidden">Repeat {brew.bean}</span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}

RecentBeans.propTypes = {
  brews: PropTypes.arrayOf(brewShape).isRequired,
};
