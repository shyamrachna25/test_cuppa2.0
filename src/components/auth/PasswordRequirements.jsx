import PropTypes from 'prop-types';
import { Check, Circle, X } from 'lucide-react';
import styles from './PasswordRequirements.module.css';

/**
 * Always-visible checklist (usability finding #1). Each item states its status
 * in text ("met" / "not met yet"), so colour and icon are never the only cue.
 */
export default function PasswordRequirements({ id, requirements, showFailures }) {
  return (
    <div id={id} className={styles.box}>
      <p className={styles.title}>Your password needs:</p>
      <ul className={styles.list} role="list">
        {requirements.map((req) => {
          const state = req.met ? 'met' : showFailures ? 'failed' : 'pending';
          const Icon = req.met ? Check : showFailures ? X : Circle;
          return (
            <li key={req.id} className={`${styles.item} ${styles[state]}`}>
              <Icon aria-hidden="true" className={styles.icon} />
              <span>
                {req.label}
                <span className="visually-hidden">{req.met ? ' — met' : ' — not met yet'}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

PasswordRequirements.propTypes = {
  id: PropTypes.string.isRequired,
  requirements: PropTypes.arrayOf(
    PropTypes.shape({ id: PropTypes.string, label: PropTypes.string, met: PropTypes.bool }),
  ).isRequired,
  showFailures: PropTypes.bool,
};
