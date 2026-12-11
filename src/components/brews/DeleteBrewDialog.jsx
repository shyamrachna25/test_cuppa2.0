import { useRef } from 'react';
import PropTypes from 'prop-types';
import { Trash2 } from 'lucide-react';
import Dialog from '../ui/Dialog.jsx';
import Button from '../ui/Button.jsx';
import { brewShape } from './brewShape.js';
import { formatDate } from '../../utils/format.js';
import styles from './DeleteBrewDialog.module.css';

/** Destructive confirmation. Initial focus is on Cancel, the safe choice. */
export default function DeleteBrewDialog({ brew, open, onCancel, onConfirm, returnFocusRef }) {
  const cancelRef = useRef(null);
  return (
    <Dialog
      open={open}
      onClose={onCancel}
      tone="danger"
      icon={Trash2}
      initialFocusRef={cancelRef}
      returnFocusRef={returnFocusRef}
      title="Delete this brew?"
      description="This permanently removes the brew from your journal. You can’t undo this."
      footer={
        <>
          <Button ref={cancelRef} variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
          <Button variant="danger" icon={Trash2} onClick={onConfirm}>
            Delete brew
          </Button>
        </>
      }
    >
      {brew && (
        <div className={styles.target}>
          <p className={styles.bean}>{brew.bean}</p>
          <p className={styles.meta}>
            {brew.method} · {brew.origin} · {formatDate(brew.date)} · {brew.rating} of 5 cups
          </p>
        </div>
      )}
    </Dialog>
  );
}

DeleteBrewDialog.propTypes = {
  brew: brewShape,
  open: PropTypes.bool.isRequired,
  onCancel: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired,
  returnFocusRef: PropTypes.shape({ current: PropTypes.any }),
};
