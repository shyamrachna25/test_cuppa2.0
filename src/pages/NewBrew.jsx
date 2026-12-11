import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Repeat2 } from 'lucide-react';
import BrewForm, { EMPTY_BREW_FORM } from '../components/brews/BrewForm.jsx';
import FormPageHeader from '../components/brews/FormPageHeader.jsx';
import DiscardDialog from '../components/brews/DiscardDialog.jsx';
import { brewToFormValues } from '../components/brews/brewFormValues.js';
import { useBrews } from '../context/BrewsContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import useBrewSuggestions from '../hooks/useBrewSuggestions.js';
import { formatDate, todayISO } from '../utils/format.js';
import styles from './BrewFormPage.module.css';

export default function NewBrew() {
  const [params] = useSearchParams();
  const repeatId = params.get('repeat');
  const { ready, getBrew, addBrew } = useBrews();
  const source = repeatId ? getBrew(repeatId) : null;
  useDocumentTitle(source ? 'Repeat a brew' : 'Log a Brew');
  const { notify } = useToast();
  const navigate = useNavigate();
  const suggestions = useBrewSuggestions();
  const [discardOpen, setDiscardOpen] = useState(false);

  if (!ready) {
    return (
      <div className={styles.page}>
        <p role="status">Loading…</p>
      </div>
    );
  }

  const initialValues = source
    ? brewToFormValues(source, { repeat: true })
    : { ...EMPTY_BREW_FORM, date: todayISO() };

  const handleSubmit = (record) => {
    const brew = addBrew(record);
    notify({
      tone: 'success',
      title: 'Brew saved',
      message: `${brew.bean} was added to your journal.`,
    });
    navigate('/brews', { state: { highlightId: brew.id } });
  };

  const handleCancel = (dirty) => {
    if (dirty) setDiscardOpen(true);
    else navigate('/brews');
  };

  return (
    <div className={styles.page}>
      <FormPageHeader
        eyebrow={source ? 'Repeat a recipe' : 'New journal entry'}
        title={source ? 'Repeat this brew' : 'Log a Brew'}
        badge={
          source && (
            <span className={styles.badge}>
              <Repeat2 aria-hidden="true" /> Prefilled
            </span>
          )
        }
        description={
          source ? (
            <p>
              We’ve copied your recipe for <strong>{source.bean}</strong> from{' '}
              {formatDate(source.date)}. Adjust anything that changed, then rate the new cup.
            </p>
          ) : (
            <p>Three short sections: the coffee, the recipe, and how it tasted.</p>
          )
        }
      />
      <BrewForm
        key={repeatId ?? 'new'}
        initialValues={initialValues}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        beanSuggestions={suggestions.beans}
        originSuggestions={suggestions.origins}
      />
      <DiscardDialog
        open={discardOpen}
        onKeepEditing={() => setDiscardOpen(false)}
        onDiscard={() => navigate('/brews')}
      />
    </div>
  );
}
