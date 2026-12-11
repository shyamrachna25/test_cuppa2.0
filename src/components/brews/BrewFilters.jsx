import { useId, useState } from 'react';
import PropTypes from 'prop-types';
import { Search, SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { BREW_METHODS, DATE_FILTERS, RATING_FILTERS, SORT_OPTIONS } from '../../data/constants.js';
import { countActiveFilters } from '../../utils/brewQuery.js';
import styles from './BrewFilters.module.css';

/**
 * Search + filters for the brew history. Method/rating/sort are always visible
 * (the usability study found the method filter sufficient for most people);
 * origin and date range sit behind a "More filters" disclosure.
 */
export default function BrewFilters({ query, origins, onChange, onClear }) {
  const id = useId();
  const advancedActive = Boolean(query.origin || query.range);
  const [showMore, setShowMore] = useState(advancedActive);
  const active = countActiveFilters(query);

  const set = (key) => (event) => onChange({ [key]: event.target.value });

  return (
    <form
      className={styles.filters}
      role="search"
      aria-label="Brew history"
      onSubmit={(e) => e.preventDefault()}
    >
      <div className={styles.searchField}>
        <label htmlFor={`${id}-q`} className={styles.label}>
          Search by bean or roaster
        </label>
        <div className={styles.searchWrap}>
          <Search aria-hidden="true" className={styles.searchIcon} />
          <input
            id={`${id}-q`}
            type="search"
            className={styles.control}
            value={query.q}
            onChange={set('q')}
            placeholder="e.g. Huila, Copperline"
            autoComplete="off"
          />
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor={`${id}-method`} className={styles.label}>
          Method
        </label>
        <select
          id={`${id}-method`}
          className={styles.control}
          value={query.method}
          onChange={set('method')}
        >
          <option value="">All methods</option>
          {BREW_METHODS.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor={`${id}-rating`} className={styles.label}>
          Rating
        </label>
        <select
          id={`${id}-rating`}
          className={styles.control}
          value={query.rating}
          onChange={set('rating')}
        >
          {RATING_FILTERS.map((r) => (
            <option key={r.value} value={r.value}>
              {r.label}
            </option>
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
          value={query.sort}
          onChange={set('sort')}
        >
          {SORT_OPTIONS.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.toolbar}>
        <button
          type="button"
          className={styles.more}
          aria-expanded={showMore}
          aria-controls={`${id}-more`}
          onClick={() => setShowMore((v) => !v)}
        >
          <SlidersHorizontal aria-hidden="true" />
          More filters
          {advancedActive && <span className={styles.dot}> (active)</span>}
          <ChevronDown
            aria-hidden="true"
            className={showMore ? styles.chevronOpen : styles.chevron}
          />
        </button>
        {active > 0 && (
          <button type="button" className={styles.clear} onClick={onClear}>
            <X aria-hidden="true" />
            Clear filters <span className={styles.count}>({active})</span>
          </button>
        )}
      </div>

      <div id={`${id}-more`} className={styles.moreRow} hidden={!showMore}>
        <div className={styles.field}>
          <label htmlFor={`${id}-origin`} className={styles.label}>
            Origin
          </label>
          <select
            id={`${id}-origin`}
            className={styles.control}
            value={query.origin}
            onChange={set('origin')}
          >
            <option value="">All origins</option>
            {origins.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>
        <div className={styles.field}>
          <label htmlFor={`${id}-range`} className={styles.label}>
            Brewed
          </label>
          <select
            id={`${id}-range`}
            className={styles.control}
            value={query.range}
            onChange={set('range')}
          >
            {DATE_FILTERS.map((d) => (
              <option key={d.value} value={d.value}>
                {d.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </form>
  );
}

BrewFilters.propTypes = {
  query: PropTypes.shape({
    q: PropTypes.string,
    method: PropTypes.string,
    rating: PropTypes.string,
    origin: PropTypes.string,
    range: PropTypes.string,
    sort: PropTypes.string,
  }).isRequired,
  origins: PropTypes.arrayOf(PropTypes.string).isRequired,
  onChange: PropTypes.func.isRequired,
  onClear: PropTypes.func.isRequired,
};
