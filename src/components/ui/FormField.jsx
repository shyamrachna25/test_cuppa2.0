import { useId } from 'react';
import PropTypes from 'prop-types';
import { AlertCircle } from 'lucide-react';
import styles from './FormField.module.css';

/**
 * Label + hint + error wrapper. Children is a render function that receives the
 * props a native control needs to be correctly associated:
 *   {(field) => <input {...field} />}
 */
export default function FormField({
  id: idProp,
  label,
  hint,
  error,
  required = false,
  children,
  className,
  adornment,
  icon: Icon,
}) {
  const generatedId = useId();
  const id = idProp ?? generatedId;
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined;

  const field = {
    id,
    'aria-describedby': describedBy,
    'aria-invalid': error ? true : undefined,
    required,
  };

  return (
    <div
      className={[styles.field, error ? styles.hasError : '', className].filter(Boolean).join(' ')}
    >
      <label htmlFor={id} className={styles.label}>
        {label}
        {required && (
          <span className={styles.required} aria-hidden="true">
            *
          </span>
        )}
      </label>
      {hint && (
        <p id={hintId} className={styles.hint}>
          {hint}
        </p>
      )}
      <div
        className={
          [adornment ? styles.adorned : '', Icon ? styles.withIcon : '']
            .filter(Boolean)
            .join(' ') || undefined
        }
      >
        {Icon && <Icon aria-hidden="true" className={styles.leadingIcon} />}
        {children(field)}
        {adornment && (
          <span className={styles.adornment} aria-hidden="true">
            {adornment}
          </span>
        )}
      </div>
      {error && (
        <p id={errorId} className={styles.error}>
          <AlertCircle aria-hidden="true" className={styles.errorIcon} />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

FormField.propTypes = {
  id: PropTypes.string,
  label: PropTypes.node.isRequired,
  hint: PropTypes.node,
  error: PropTypes.string,
  required: PropTypes.bool,
  children: PropTypes.func.isRequired,
  className: PropTypes.string,
  adornment: PropTypes.node,
  /** Optional Lucide icon shown inside the start of the control (decorative). */
  icon: PropTypes.elementType,
};
