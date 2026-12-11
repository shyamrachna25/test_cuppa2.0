import { useId } from 'react';
import PropTypes from 'prop-types';
import { AlertCircle, Check } from 'lucide-react';
import { BREW_METHODS } from '../../data/constants.js';
import styles from './MethodPicker.module.css';

/** Brewing method as native radio "tiles" — one tap instead of a dropdown. */
export default function MethodPicker({ value, onChange, error }) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <fieldset className={styles.fieldset}>
      <legend className={styles.legend}>
        Brewing method
        <span className={styles.required} aria-hidden="true">
          *
        </span>
      </legend>
      <div className={`${styles.grid} ${error ? styles.hasError : ''}`}>
        {BREW_METHODS.map((method) => {
          const inputId = `${id}-${method}`;
          const checked = value === method;
          return (
            <div key={method} className={styles.option}>
              <input
                id={inputId}
                type="radio"
                name="method"
                value={method}
                checked={checked}
                onChange={() => onChange(method)}
                className={styles.input}
                required
                aria-describedby={error ? errorId : undefined}
              />
              <label htmlFor={inputId} className={styles.tile}>
                <span className={styles.check} aria-hidden="true">
                  {checked && <Check />}
                </span>
                {method}
              </label>
            </div>
          );
        })}
      </div>
      {error && (
        <p id={errorId} className={styles.error}>
          <AlertCircle aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </fieldset>
  );
}

MethodPicker.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  error: PropTypes.string,
};
