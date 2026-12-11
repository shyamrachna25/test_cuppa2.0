import { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';
import styles from './ToastRegion.module.css';

const ICONS = { success: CheckCircle2, error: AlertTriangle, info: Info };
const PREFIX = { success: 'Success', error: 'Error', info: 'Note' };
const AUTO_DISMISS_MS = 7000;

function Toast({ toast, onDismiss }) {
  const [paused, setPaused] = useState(false);
  const remaining = useRef(AUTO_DISMISS_MS);
  const startedAt = useRef(0);

  useEffect(() => {
    if (paused) return undefined;
    startedAt.current = Date.now();
    const timer = setTimeout(() => onDismiss(toast.id), remaining.current);
    return () => {
      clearTimeout(timer);
      remaining.current -= Date.now() - startedAt.current;
    };
  }, [paused, toast.id, onDismiss]);

  const Icon = ICONS[toast.tone] ?? Info;

  return (
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- pause-on-hover/focus is an enhancement; the dismiss button is the interactive control
    <li
      className={`${styles.toast} ${styles[toast.tone]}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <Icon aria-hidden="true" className={styles.icon} />
      <p className={styles.message}>
        <span className="visually-hidden">{PREFIX[toast.tone]}: </span>
        {toast.title && <strong className={styles.title}>{toast.title}</strong>}
        {toast.message}
      </p>
      <button
        type="button"
        className={styles.dismiss}
        onClick={() => onDismiss(toast.id)}
        aria-label="Dismiss notification"
      >
        <X aria-hidden="true" />
      </button>
    </li>
  );
}

Toast.propTypes = {
  toast: PropTypes.shape({
    id: PropTypes.number.isRequired,
    message: PropTypes.string.isRequired,
    tone: PropTypes.oneOf(['success', 'error', 'info']).isRequired,
    title: PropTypes.string,
  }).isRequired,
  onDismiss: PropTypes.func.isRequired,
};

/**
 * Live regions are always rendered (empty) so screen readers register them
 * before any message is injected. Errors use role="alert"; others role="status".
 */
export default function ToastRegion({ toasts, onDismiss }) {
  const polite = toasts.filter((t) => t.tone !== 'error');
  const assertive = toasts.filter((t) => t.tone === 'error');

  return (
    <div className={styles.region}>
      <div role="status" aria-live="polite">
        {polite.length > 0 && (
          <ul className={styles.list} aria-label="Notifications">
            {polite.map((t) => (
              <Toast key={t.id} toast={t} onDismiss={onDismiss} />
            ))}
          </ul>
        )}
      </div>
      <div role="alert">
        {assertive.length > 0 && (
          <ul className={styles.list} aria-label="Error notifications">
            {assertive.map((t) => (
              <Toast key={t.id} toast={t} onDismiss={onDismiss} />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

ToastRegion.propTypes = {
  toasts: PropTypes.arrayOf(PropTypes.object).isRequired,
  onDismiss: PropTypes.func.isRequired,
};
