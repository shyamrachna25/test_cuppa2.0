import { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { BookmarkCheck, Repeat2 } from 'lucide-react';
import BrewForm, { EMPTY_BREW_FORM } from '../components/brews/BrewForm.jsx';
import FormPageHeader from '../components/brews/FormPageHeader.jsx';
import DiscardDialog from '../components/brews/DiscardDialog.jsx';
import { brewToFormValues } from '../components/brews/brewFormValues.js';
import { useBrews } from '../context/BrewsContext.jsx';
import { useRecipes } from '../context/RecipesContext.jsx';
import { sweetSpots } from '../utils/recipeInsights.js';
import { useToast } from '../context/ToastContext.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import useBrewSuggestions from '../hooks/useBrewSuggestions.js';
import { formatDate, formatRatio, todayISO } from '../utils/format.js';
import styles from './BrewFormPage.module.css';

export default function NewBrew() {
  const [params] = useSearchParams();
  const repeatId = params.get('repeat');
  const recipeId = params.get('recipe');
  const sweetMethod = params.get('sweet');
  const { brews, ready, getBrew, addBrew } = useBrews();
  const { getRecipe } = useRecipes();
  const source = repeatId ? getBrew(repeatId) : null;
  // "Brew this" from the Recipe Book: a saved recipe, or a method's sweet spot.
  const sweetSpot = useMemo(
    () => (sweetMethod ? (sweetSpots(brews).find((s) => s.method === sweetMethod) ?? null) : null),
    [brews, sweetMethod],
  );
  const savedRecipe = recipeId ? getRecipe(recipeId) : null;
  const recipe = savedRecipe
    ? { ...savedRecipe, label: savedRecipe.name }
    : sweetSpot
      ? { ...sweetSpot, label: `your ${sweetSpot.method} sweet spot` }
      : null;
  useDocumentTitle(source ? 'Repeat a brew' : recipe ? 'Brew a recipe' : 'Log a Brew');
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
    : recipe
      ? brewToFormValues({ ...recipe, rating: 0, notes: '', date: todayISO() }, { repeat: true })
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

  const exitTo = recipe ? '/recipes' : '/brews';
  const handleCancel = (dirty) => {
    if (dirty) setDiscardOpen(true);
    else navigate(exitTo);
  };

  return (
    <div className={styles.page}>
      <FormPageHeader
        eyebrow={
          source ? 'Repeat a recipe' : recipe ? 'From your Recipe Book' : 'New journal entry'
        }
        title={source ? 'Repeat this brew' : recipe ? 'Brew this recipe' : 'Log a Brew'}
        backTo={exitTo}
        backLabel={recipe ? 'Back to Recipe Book' : undefined}
        badge={
          (source || recipe) && (
            <span className={styles.badge}>
              {recipe ? <BookmarkCheck aria-hidden="true" /> : <Repeat2 aria-hidden="true" />}{' '}
              Prefilled
            </span>
          )
        }
        description={
          recipe && !source ? (
            <p>
              We’ve filled in <strong>{recipe.label}</strong>: {formatRatio(recipe.ratio)},{' '}
              {recipe.grind.toLowerCase()} grind, with {recipe.bean}. Brew it, then rate the cup.
            </p>
          ) : source ? (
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
        key={repeatId ?? recipeId ?? sweetMethod ?? 'new'}
        initialValues={initialValues}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        beanSuggestions={suggestions.beans}
        originSuggestions={suggestions.origins}
      />
      <DiscardDialog
        open={discardOpen}
        onKeepEditing={() => setDiscardOpen(false)}
        onDiscard={() => navigate(exitTo)}
      />
    </div>
  );
}
