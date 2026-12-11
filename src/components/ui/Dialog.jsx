import { useEffect, useId, useRef } from 'react';
import PropTypes from 'prop-types';
import { X } from 'lucide-react';
import styles from './Dialog.module.css';

/**
 * Modal dialog built on the native <dialog> element (showModal), which gives us
 * an inert background, a focus trap and Escape handling for free. We add:
 *  - initial focus on a chosen element (e.g. "Cancel" for destructive dialogs)
 *  - focus restoration to the trigger, or to `returnFocusRef` if the trigger is gone
 *  - React-controlled open state (Escape calls onClose instead of closing directly)
 */
export default function Dialog({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  tone = 'default',
  size = 'sm',
  initialFocusRef,
  returnFocusRef,
  closeOnBackdrop = false,
  icon: Icon,
}) {
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);
  const titleId = useId();
  const descId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    if (open && !dialog.open) {
      triggerRef.current = document.activeElement;
      dialog.showModal();
      const target = initialFocusRef?.current;
      if (target) target.focus();
    }

    if (!open && dialog.open) {
      dialog.close();
    }

    return undefined;
  }, [open, initialFocusRef]);

  // Restore focus once the dialog has closed.
  useEffect(() => {
    if (open) return;
    const trigger = triggerRef.current;
    if (!trigger) return;
    triggerRef.current = null;
    const fallback = returnFocusRef?.current;
    const target = trigger.isConnected ? trigger : fallback;
    if (target && typeof target.focus === 'function') {
      requestAnimationFrame(() => target.focus());
    }
  }, [open, returnFocusRef]);

  const handleCancel = (event) => {
    event.preventDefault();
    onClose();
  };

  const handleClick = (event) => {
    if (closeOnBackdrop && event.target === dialogRef.current) onClose();
  };

  return (
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions, jsx-a11y/click-events-have-key-events -- backdrop click is a mouse convenience; Escape and the close button cover keyboard users
    <dialog
      ref={dialogRef}
      className={`${styles.dialog} ${styles[size]} ${styles[tone]}`}
      aria-labelledby={titleId}
      aria-describedby={description ? descId : undefined}
      onCancel={handleCancel}
      onClick={handleClick}
    >
      {open && (
        <div className={styles.panel}>
          <header className={styles.header}>
            {Icon && (
              <span className={styles.iconWrap} aria-hidden="true">
                <Icon className={styles.icon} />
              </span>
            )}
            <div className={styles.headings}>
              <h2 id={titleId} className={styles.title}>
                {title}
              </h2>
              {description && (
                <div id={descId} className={styles.description}>
                  {description}
                </div>
              )}
            </div>
            <button
              type="button"
              className={styles.close}
              onClick={onClose}
              aria-label="Close dialog"
            >
              <X aria-hidden="true" />
            </button>
          </header>
          {children && <div className={styles.body}>{children}</div>}
          {footer && <footer className={styles.footer}>{footer}</footer>}
        </div>
      )}
    </dialog>
  );
}

Dialog.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  title: PropTypes.node.isRequired,
  description: PropTypes.node,
  children: PropTypes.node,
  footer: PropTypes.node,
  tone: PropTypes.oneOf(['default', 'danger']),
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  initialFocusRef: PropTypes.shape({ current: PropTypes.any }),
  returnFocusRef: PropTypes.shape({ current: PropTypes.any }),
  closeOnBackdrop: PropTypes.bool,
  icon: PropTypes.elementType,
};
