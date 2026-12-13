import { useId } from 'react';
import PropTypes from 'prop-types';
import { Search, X } from 'lucide-react';
import { ROAST_LEVELS } from '../data/seedReviews.js';
import styles from './ReviewFilters.module.css';

export default function ReviewFilters({
  filters,
  origins,
  roasters,
  popularNotes,
  onChange,
  onClear,
  signedIn,
}) {
  const id = useId();
  const set = (key) => (e) =>
    onChange({ [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
  const active =
    ['q', 'roaster', 'origin', 'roast', 'rating', 'note'].some((k) => filters[k]) || filters.mine;

  return (
    <div className={styles.wrap}>
      <form
        className={styles.filters}
        role="search"
        aria-label="Tasting reviews"
        onSubmit={(e) => e.preventDefault()}
      >
        <div className={styles.search}>
          <label htmlFor={`${id}-q`} className={styles.label}>
            Search coffees, roasters or notes
          </label>
          <div className={styles.searchWrap}>
            <Search aria-hidden="true" />
            <input
              id={`${id}-q`}
              type="search"
              className={styles.control}
              value={filters.q}
              onChange={set('q')}
              placeholder="e.g. Gesha, jasmine, Hearth & Kiln"
              autoComplete="off"
            />
          </div>
        </div>
        <div className={styles.field}>
          <label htmlFor={`${id}-roaster`} className={styles.label}>
            Roaster
          </label>
          <select
            id={`${id}-roaster`}
            className={styles.control}
            value={filters.roaster}
            onChange={set('roaster')}
          >
            <option value="">All roasters</option>
            {roasters.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </div>
        <div className={styles.field}>
          <label htmlFor={`${id}-origin`} className={styles.label}>
            Origin
          </label>
          <select
            id={`${id}-origin`}
            className={styles.control}
            value={filters.origin}
            onChange={set('origin')}
          >
            <option value="">All origins</option>
            {origins.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>
        <div className={styles.field}>
          <label htmlFor={`${id}-roast`} className={styles.label}>
            Roast
          </label>
          <select
            id={`${id}-roast`}
            className={styles.control}
            value={filters.roast}
            onChange={set('roast')}
          >
            <option value="">Any roast</option>
            {ROAST_LEVELS.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </div>
        <div className={styles.field}>
          <label htmlFor={`${id}-sort`} className={styles.label}>
            Sort by
          </label>
          <select
            id={`${id}-sort`}
            className={styles.control}
            value={filters.sort}
            onChange={set('sort')}
          >
            <option value="newest">Newest</option>
            <option value="rating">Highest rated</option>
          </select>
        </div>
        <div className={styles.row}>
          <div className={styles.field}>
            <label htmlFor={`${id}-rating`} className={styles.label}>
              This review’s rating
            </label>
            <select
              id={`${id}-rating`}
              className={styles.control}
              value={filters.rating}
              onChange={set('rating')}
            >
              <option value="">Any rating</option>
              <option value="5">5 cups only</option>
              <option value="4">4 cups &amp; up</option>
              <option value="3">3 cups &amp; up</option>
            </select>
          </div>
          {signedIn && (
            <label className={styles.check}>
              <input type="checkbox" checked={filters.mine} onChange={set('mine')} />
              Only my reviews
            </label>
          )}
          {active && (
            <button type="button" className={styles.clear} onClick={onClear}>
              <X aria-hidden="true" /> Clear filters
            </button>
          )}
        </div>
      </form>

      <div className={styles.notesBlock}>
        <h2 className={styles.notesTitle} id={`${id}-notes`}>
          Popular tasting notes
        </h2>
        <ul className={styles.chips} role="list" aria-labelledby={`${id}-notes`}>
          {popularNotes.map((note) => {
            const pressed = filters.note === note;
            return (
              <li key={note}>
                <button
                  type="button"
                  className={styles.chip}
                  aria-pressed={pressed}
                  onClick={() => onChange({ note: pressed ? '' : note })}
                >
                  {note}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

ReviewFilters.propTypes = {
  filters: PropTypes.shape({
    q: PropTypes.string,
    roaster: PropTypes.string,
    origin: PropTypes.string,
    roast: PropTypes.string,
    rating: PropTypes.string,
    sort: PropTypes.string,
    note: PropTypes.string,
    mine: PropTypes.bool,
  }).isRequired,
  origins: PropTypes.arrayOf(PropTypes.string).isRequired,
  roasters: PropTypes.arrayOf(PropTypes.string).isRequired,
  popularNotes: PropTypes.arrayOf(PropTypes.string).isRequired,
  onChange: PropTypes.func.isRequired,
  onClear: PropTypes.func.isRequired,
  signedIn: PropTypes.bool.isRequired,
};
