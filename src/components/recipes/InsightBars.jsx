import { useId } from 'react';
import PropTypes from 'prop-types';
import styles from './InsightBars.module.css';

/**
 * A small horizontal bar chart of average cup ratings on an honest 0–5 scale.
 * One series, so no legend: each bar is named and valued in text, the highlighted bar
 * is also marked in words, and the numbers are available as a table.
 */
export default function InsightBars({ title, summary, rows, highlightKey, unitLabel, controls }) {
  const id = useId();
  return (
    <figure className={styles.chart} aria-labelledby={`${id}-title`}>
      <div className={styles.head}>
        <h3 id={`${id}-title`} className={styles.title}>
          {title}
        </h3>
        {controls}
      </div>
      <figcaption className={styles.summary}>{summary}</figcaption>

      <div className={styles.plot}>
        <ul className={styles.bars} role="list">
          {rows.map((row) => {
            const best = row.key === highlightKey;
            return (
              <li
                key={row.key}
                className={`${styles.row} ${best ? styles.best : ''}`}
                title={`${row.label}: ${row.value.toFixed(1)} cups from ${row.count} brews`}
              >
                <span className={styles.label}>
                  {row.label}
                  {best && <span className={styles.bestTag}>Best</span>}
                </span>
                <span className={styles.track} aria-hidden="true">
                  <span className={styles.bar} style={{ '--value': row.value / 5 }} />
                </span>
                <span className={styles.value}>
                  {row.value.toFixed(1)}
                  <span className="visually-hidden"> cups on average from {row.count} brews</span>
                </span>
              </li>
            );
          })}
        </ul>
        <div className={styles.axis} aria-hidden="true">
          <span className={styles.scale}>
            {[0, 1, 2, 3, 4, 5].map((n) => (
              <span key={n} style={{ '--at': n / 5 }}>
                {n}
              </span>
            ))}
          </span>
        </div>
      </div>

      <details className={styles.table}>
        <summary>Show as a table</summary>
        <table>
          <caption className="visually-hidden">{title}</caption>
          <thead>
            <tr>
              <th scope="col">{unitLabel}</th>
              <th scope="col">Average cups</th>
              <th scope="col">Brews</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.key}>
                <th scope="row">{row.label}</th>
                <td>{row.value.toFixed(1)}</td>
                <td>{row.count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}

InsightBars.propTypes = {
  title: PropTypes.string.isRequired,
  summary: PropTypes.node.isRequired,
  rows: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      value: PropTypes.number.isRequired,
      count: PropTypes.number.isRequired,
    }),
  ).isRequired,
  highlightKey: PropTypes.string,
  unitLabel: PropTypes.string.isRequired,
  controls: PropTypes.node,
};
