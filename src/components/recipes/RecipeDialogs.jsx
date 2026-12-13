import { useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { BookmarkPlus, Trash2 } from 'lucide-react';
import Dialog from '../ui/Dialog.jsx';
import Button from '../ui/Button.jsx';
import FormField from '../ui/FormField.jsx';
import { recipeShape } from './recipeShape.js';
import styles from './RecipeCards.module.css';

/**
 * Name a recipe (saving a new one, or renaming). Opens with the name selected, so typing
 * replaces it and Enter saves.
 */
export function NameRecipeDialog({ request, onCancel, onSubmit, returnFocusRef }) {
  const inputRef = useRef(null);
  return (
    <Dialog
      initialFocusRef={inputRef}
      returnFocusRef={returnFocusRef}
      open={Boolean(request)}
      onClose={onCancel}
      icon={BookmarkPlus}
      title={request?.mode === 'rename' ? 'Rename recipe' : 'Save to Recipe Book'}
      description={request?.description}
    >
      {request && (
        <NameForm
          key={request.key}
          inputRef={inputRef}
          defaultName={request.defaultName}
          submitLabel={request.mode === 'rename' ? 'Save name' : 'Save recipe'}
          onCancel={onCancel}
          onSubmit={onSubmit}
        />
      )}
    </Dialog>
  );
}

NameRecipeDialog.propTypes = {
  request: PropTypes.shape({
    key: PropTypes.string.isRequired,
    mode: PropTypes.oneOf(['save', 'rename']).isRequired,
    defaultName: PropTypes.string.isRequired,
    description: PropTypes.node,
  }),
  onCancel: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  returnFocusRef: PropTypes.shape({ current: PropTypes.any }),
};

function NameForm({ inputRef, defaultName, submitLabel, onCancel, onSubmit }) {
  const [name, setName] = useState(defaultName);
  const [error, setError] = useState('');
  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Give the recipe a name, like “Weekday V60”.');
      return;
    }
    onSubmit(trimmed);
  };
  return (
    <form onSubmit={handleSubmit} noValidate>
      <FormField label="Recipe name" error={error} required>
        {(field) => (
          <input
            {...field}
            ref={inputRef}
            type="text"
            value={name}
            maxLength={60}
            autoComplete="off"
            onFocus={(e) => e.target.select()}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError('');
            }}
          />
        )}
      </FormField>
      <div className={styles.formActions}>
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" icon={BookmarkPlus}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}

NameForm.propTypes = {
  inputRef: PropTypes.shape({ current: PropTypes.any }).isRequired,
  defaultName: PropTypes.string.isRequired,
  submitLabel: PropTypes.string.isRequired,
  onCancel: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
};

/** Confirmation before removing a saved recipe. The brews themselves are untouched. */
export function RemoveRecipeDialog({ recipe, onCancel, onConfirm, returnFocusRef }) {
  const cancelRef = useRef(null);
  return (
    <Dialog
      open={Boolean(recipe)}
      onClose={onCancel}
      tone="danger"
      icon={Trash2}
      initialFocusRef={cancelRef}
      returnFocusRef={returnFocusRef}
      title="Remove this recipe?"
      description={
        recipe
          ? `“${recipe.name}” will be removed from your Recipe Book. Your brews stay in My Brews.`
          : null
      }
      footer={
        <>
          <Button ref={cancelRef} variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
          <Button variant="danger" icon={Trash2} onClick={onConfirm}>
            Remove recipe
          </Button>
        </>
      }
    />
  );
}

RemoveRecipeDialog.propTypes = {
  recipe: recipeShape,
  onCancel: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired,
  returnFocusRef: PropTypes.shape({ current: PropTypes.any }),
};
