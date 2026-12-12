import { useState } from 'react';
import PropTypes from 'prop-types';
import { Eye, EyeOff, LockKeyhole } from 'lucide-react';
import FormField from '../ui/FormField.jsx';
import styles from './PasswordField.module.css';

/** Password input with a show/hide toggle that announces its state via aria-pressed. */
export default function PasswordField({
  label = 'Password',
  value,
  onChange,
  onBlur,
  error,
  hint,
  autoComplete,
  describedBy,
  id,
}) {
  const [visible, setVisible] = useState(false);
  return (
    <FormField id={id} label={label} error={error} hint={hint} required icon={LockKeyhole}>
      {(field) => (
        <div className={styles.wrap}>
          <input
            {...field}
            aria-describedby={
              [field['aria-describedby'], describedBy].filter(Boolean).join(' ') || undefined
            }
            name="password"
            type={visible ? 'text' : 'password'}
            value={value}
            onChange={onChange}
            onBlur={onBlur}
            autoComplete={autoComplete}
            autoCapitalize="none"
            spellCheck={false}
          />
          <button
            type="button"
            className={styles.toggle}
            aria-pressed={visible}
            onClick={() => setVisible((v) => !v)}
          >
            {visible ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
            <span>{visible ? 'Hide' : 'Show'}</span>
            <span className="visually-hidden"> password</span>
          </button>
        </div>
      )}
    </FormField>
  );
}

PasswordField.propTypes = {
  id: PropTypes.string,
  label: PropTypes.string,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  onBlur: PropTypes.func,
  error: PropTypes.string,
  hint: PropTypes.node,
  autoComplete: PropTypes.string.isRequired,
  describedBy: PropTypes.string,
};
