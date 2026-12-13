import { useRef } from 'react';
import PropTypes from 'prop-types';
import { Trash2 } from 'lucide-react';
import Dialog from '../../../components/ui/Dialog.jsx';
import Button from '../../../components/ui/Button.jsx';
import { reviewShape } from '../reviewShape.js';

/** Confirmation before deleting one of your own reviews. Shared by Coffee Reviews and My Reviews. */
export default function DeleteReviewDialog({ review, onCancel, onConfirm, returnFocusRef }) {
  const cancelRef = useRef(null);
  return (
    <Dialog
      open={Boolean(review)}
      onClose={onCancel}
      tone="danger"
      icon={Trash2}
      initialFocusRef={cancelRef}
      returnFocusRef={returnFocusRef}
      title="Delete your review?"
      description={
        review
          ? `Your review of “${review.coffee}” by ${review.roaster} will be removed from Coffee Reviews. You can’t undo this.`
          : null
      }
      footer={
        <>
          <Button ref={cancelRef} variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
          <Button variant="danger" icon={Trash2} onClick={onConfirm}>
            Delete review
          </Button>
        </>
      }
    />
  );
}

DeleteReviewDialog.propTypes = {
  review: reviewShape,
  onCancel: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired,
  returnFocusRef: PropTypes.shape({ current: PropTypes.any }),
};
