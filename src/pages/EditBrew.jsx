import { useRef, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { PencilLine, Save } from 'lucide-react';
import BrewForm from '../components/brews/BrewForm.jsx';
import FormPageHeader from '../components/brews/FormPageHeader.jsx';
import DiscardDialog from '../components/brews/DiscardDialog.jsx';
import { brewToFormValues } from '../components/brews/brewFormValues.js';
import Dialog from '../components/ui/Dialog.jsx';
import Button from '../components/ui/Button.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import { useBrews } from '../context/BrewsContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import useBrewSuggestions from '../hooks/useBrewSuggestions.js';
import { formatDate } from '../utils/format.js';
import styles from './BrewFormPage.module.css';

export default function EditBrew() {
  useDocumentTitle('Edit brew');
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { ready, getBrew, updateBrew } = useBrews();
  const { notify } = useToast();
  const suggestions = useBrewSuggestions();
  const [pending, setPending] = useState(null);
  const [discardOpen, setDiscardOpen] = useState(false);
  const cancelRef = useRef(null);
  const backTo = `/brews${location.state?.from ?? ''}`;

  if (!ready) {
    return (
      <div className={styles.page}>
        <p role="status">Loading…</p>
      </div>
    );
  }

  const brew = getBrew(id);
  if (!brew) {
    return (
      <div className={styles.page}>
        <h1 className="visually-hidden">Brew not found</h1>
        <EmptyState
          headingLevel={2}
          title="We couldn’t find that brew"
          actions={<Button to="/brews">Back to My Brews</Button>}
        >
          <p>It may have been deleted, or the link is from another account.</p>
        </EmptyState>
      </div>
    );
  }

  const confirmChanges = () => {
    updateBrew(brew.id, pending);
    setPending(null);
    notify({ tone: 'success', title: 'Changes saved', message: `${pending.bean} was updated.` });
    navigate(backTo, { state: { highlightId: brew.id } });
  };

  return (
    <div className={styles.page}>
      <FormPageHeader
        eyebrow="Editing an existing brew"
        title="Edit brew"
        backTo={backTo}
        badge={
          <span className={`${styles.badge} ${styles.editBadge}`}>
            <PencilLine aria-hidden="true" /> Edit mode
          </span>
        }
        description={
          <p>
            You’re changing <strong>{brew.bean}</strong>, brewed {formatDate(brew.date)}. Nothing is
            saved until you confirm.
          </p>
        }
      />
      <BrewForm
        initialValues={brewToFormValues(brew)}
        submitLabel="Save changes"
        onSubmit={(record) => setPending(record)}
        onCancel={(dirty) => (dirty ? setDiscardOpen(true) : navigate(backTo))}
        beanSuggestions={suggestions.beans}
        originSuggestions={suggestions.origins}
      />

      <Dialog
        open={Boolean(pending)}
        onClose={() => setPending(null)}
        icon={Save}
        initialFocusRef={cancelRef}
        title="Save changes to this brew?"
        description={`Your edits to “${brew.bean}” will replace the original entry.`}
        footer={
          <>
            <Button ref={cancelRef} variant="secondary" onClick={() => setPending(null)}>
              Cancel
            </Button>
            <Button variant="success" onClick={confirmChanges}>
              Confirm changes
            </Button>
          </>
        }
      >
        <p className={styles.dialogNote}>
          Choose Cancel to keep editing — your changes stay in the form.
        </p>
      </Dialog>

      <DiscardDialog
        open={discardOpen}
        onKeepEditing={() => setDiscardOpen(false)}
        onDiscard={() => navigate(backTo)}
        editing
      />
    </div>
  );
}
