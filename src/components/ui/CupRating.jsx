import { useId } from 'react';
import PropTypes from 'prop-types';
import { AlertCircle } from 'lucide-react';
import CupGlyph from './CupGlyph.jsx';
import { RATING_LABELS } from '../../data/constants.js';
import styles from './CupRating.module.css';

/**
 * Accessible cup rating built on native radio inputs inside a fieldset.
 * Arrow keys move between cups (native radio behaviour); hover preview is pure
 * CSS (:has). The chosen value is
 * also shown as text so it never relies on colour or fill alone.
 */
export default function CupRating({
  value,
  onChange,
  error,
  name = 'rating',
  legend = 'Cup rating',
  required = false,
}) {
  const id = useId();
  const errorId = error ? `${id}-error` : undefined;
  const statusId = `${id}-status`;
  const shown = value;

  return (
    <fieldset className={`${styles.fieldset} ${error ? styles.hasError : ''}`}>
      <legend className={styles.legend}>
        {legend}
        {required && (
          <span className={styles.required} aria-hidden="true">
            *
          </span>
        )}
      </legend>
      <div className={styles.row}>
        <div className={styles.cups}>
          {[1, 2, 3, 4, 5].map((n) => {
            const inputId = `${id}-${n}`;
            return (
              <span key={n} className={styles.option}>
                <input
                  id={inputId}
                  className={styles.input}
                  type="radio"
                  name={name}
                  value={n}
                  checked={value === n}
                  onChange={() => onChange(n)}
                  required={required}
                  aria-describedby={[errorId, statusId].filter(Boolean).join(' ')}
                />
                <label
                  htmlFor={inputId}
                  className={`${styles.label} ${n <= shown ? styles.filled : ''}`}
                >
                  <CupGlyph filled={n <= shown} size={34} />
                  <span className="visually-hidden">
                    {n} {n === 1 ? 'cup' : 'cups'}, {RATING_LABELS[n]}
                  </span>
                </label>
              </span>
            );
          })}
        </div>
        <p id={statusId} className={styles.status}>
          {shown ? (
            <>
              <strong>{shown} of 5</strong> · {RATING_LABELS[shown]}
            </>
          ) : (
            'No rating yet'
          )}
        </p>
      </div>
      {error && (
        <p id={errorId} className={styles.error}>
          <AlertCircle aria-hidden="true" className={styles.errorIcon} />
          <span>{error}</span>
        </p>
      )}
    </fieldset>
  );
}

CupRating.propTypes = {
  value: PropTypes.number.isRequired,
  onChange: PropTypes.func.isRequired,
  error: PropTypes.string,
  name: PropTypes.string,
  legend: PropTypes.string,
  required: PropTypes.bool,
};
