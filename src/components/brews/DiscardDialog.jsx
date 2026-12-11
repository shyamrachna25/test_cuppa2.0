import { useRef } from 'react';
import PropTypes from 'prop-types';
import { Undo2 } from 'lucide-react';
import Dialog from '../ui/Dialog.jsx';
import Button from '../ui/Button.jsx';

export default function DiscardDialog({ open, onKeepEditing, onDiscard, editing = false }) {
  const keepRef = useRef(null);
  return (
    <Dialog
      open={open}
      onClose={onKeepEditing}
      icon={Undo2}
      tone="danger"
      initialFocusRef={keepRef}
      title={editing ? 'Discard your changes?' : 'Discard this brew?'}
      description={
        editing
          ? 'Your edits haven’t been saved. The original brew will stay as it was.'
          : 'You’ve started filling in this brew. If you leave now, it won’t be saved.'
      }
      footer={
        <>
          <Button ref={keepRef} variant="secondary" onClick={onKeepEditing}>
            Keep editing
          </Button>
          <Button variant="danger" onClick={onDiscard}>
            Discard
          </Button>
        </>
      }
    />
  );
}

DiscardDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  onKeepEditing: PropTypes.func.isRequired,
  onDiscard: PropTypes.func.isRequired,
  editing: PropTypes.bool,
};
