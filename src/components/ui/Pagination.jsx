import PropTypes from 'prop-types';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { pageWindow } from '../../utils/brewQuery.js';
import styles from './Pagination.module.css';

export default function Pagination({ page, pageCount, onChange, label = 'Pagination' }) {
  if (pageCount <= 1) return null;
  const items = pageWindow(page, pageCount);

  return (
    <nav className={styles.nav} aria-label={label}>
      <button
        type="button"
        className={`${styles.step} ${styles.prev}`}
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
      >
        <ChevronLeft aria-hidden="true" />
        <span>
          Previous<span className="visually-hidden"> page</span>
        </span>
      </button>

      <ol className={styles.pages} role="list">
        {items.map((item) =>
          typeof item === 'string' ? (
            <li key={item} className={styles.gap} aria-hidden="true">
              …
            </li>
          ) : (
            <li key={item}>
              <button
                type="button"
                className={styles.page}
                aria-current={item === page ? 'page' : undefined}
                onClick={() => onChange(item)}
              >
                <span className="visually-hidden">Page </span>
                {item}
              </button>
            </li>
          ),
        )}
      </ol>

      <p className={styles.compact}>
        Page {page} of {pageCount}
      </p>

      <button
        type="button"
        className={`${styles.step} ${styles.next}`}
        onClick={() => onChange(page + 1)}
        disabled={page === pageCount}
      >
        <span>
          Next<span className="visually-hidden"> page</span>
        </span>
        <ChevronRight aria-hidden="true" />
      </button>
    </nav>
  );
}

Pagination.propTypes = {
  page: PropTypes.number.isRequired,
  pageCount: PropTypes.number.isRequired,
  onChange: PropTypes.func.isRequired,
  label: PropTypes.string,
};
