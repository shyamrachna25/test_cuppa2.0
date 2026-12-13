import { useMemo, useRef, useState } from 'react';
import { BookOpenText, Plus } from 'lucide-react';
import Button from '../components/ui/Button.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import EmptyCup from '../components/illustrations/EmptyCup.jsx';
import SweetSpotCard from '../components/recipes/SweetSpotCard.jsx';
import RecipeCard from '../components/recipes/RecipeCard.jsx';
import InsightBars from '../components/recipes/InsightBars.jsx';
import { NameRecipeDialog, RemoveRecipeDialog } from '../components/recipes/RecipeDialogs.jsx';
import { useBrews } from '../context/BrewsContext.jsx';
import { useRecipes } from '../context/RecipesContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import { recipeFields } from '../services/recipeService.js';
import {
  methodAverages,
  ratioBreakdown,
  recipeStats,
  sweetSpots,
  yearlyAverages,
} from '../utils/recipeInsights.js';
import { formatRatio, pluralize } from '../utils/format.js';
import styles from './RecipeBook.module.css';

const bestOf = (rows) => [...rows].sort((a, b) => b.average - a.average || b.count - a.count)[0];

/**
 * Recipe Book: Cuppa reads your brew log, finds the recipe behind your best cups for each
 * method (sweet spots), and keeps the ones you save so you can brew them again in one tap.
 */
export default function RecipeBook() {
  useDocumentTitle('Recipe Book');
  const { brews, ready } = useBrews();
  const { recipes, addRecipe, renameRecipe, removeRecipe, findBySource } = useRecipes();
  const { notify } = useToast();
  const bookHeadingRef = useRef(null);
  const [naming, setNaming] = useState(null);
  const [removing, setRemoving] = useState(null);
  const [justSavedId, setJustSavedId] = useState(null);

  const spots = useMemo(() => sweetSpots(brews), [brews]);
  const methods = useMemo(() => methodAverages(brews), [brews]);
  const years = useMemo(() => yearlyAverages(brews), [brews]);
  const ratioMethods = useMemo(
    () => [...methods].sort((a, b) => b.count - a.count).map((m) => m.method),
    [methods],
  );
  const [ratioMethod, setRatioMethod] = useState('');
  const activeRatioMethod = ratioMethods.includes(ratioMethod) ? ratioMethod : ratioMethods[0];
  const ratios = useMemo(
    () => (activeRatioMethod ? ratioBreakdown(brews, activeRatioMethod) : []),
    [brews, activeRatioMethod],
  );
  const statsById = useMemo(
    () => Object.fromEntries(recipes.map((r) => [r.id, recipeStats(r, brews)])),
    [recipes, brews],
  );

  if (!ready) {
    return (
      <div className={styles.page}>
        <p role="status">Loading…</p>
      </div>
    );
  }

  const startSave = (spot) =>
    setNaming({
      key: `save-${spot.method}`,
      mode: 'save',
      defaultName: `My ${spot.method}`,
      description: `Your ${spot.method} sweet spot: ${formatRatio(spot.ratio)}, ${spot.grind.toLowerCase()} grind.`,
      spot,
    });
  const startRename = (recipe) =>
    setNaming({
      key: `rename-${recipe.id}`,
      mode: 'rename',
      defaultName: recipe.name,
      recipe,
    });

  const submitName = (name) => {
    if (naming.mode === 'rename') {
      renameRecipe(naming.recipe.id, name);
      notify({ tone: 'success', title: 'Recipe renamed', message: `Now called “${name}”.` });
    } else {
      const saved = addRecipe({
        ...recipeFields(naming.spot),
        name,
        source: 'sweet-spot',
        sourceId: naming.spot.method,
      });
      setJustSavedId(saved.id);
      notify({
        tone: 'success',
        title: 'Recipe saved',
        message: `“${name}” is in your Recipe Book.`,
      });
    }
    setNaming(null);
  };

  const confirmRemove = () => {
    removeRecipe(removing.id);
    notify({
      tone: 'success',
      title: 'Recipe removed',
      message: `“${removing.name}” was removed.`,
    });
    setRemoving(null);
  };

  const bestMethod = methods.length ? bestOf(methods) : null;
  const bestRatio = ratios.length ? bestOf(ratios) : null;
  const firstYear = years[0];
  const lastYear = years[years.length - 1];
  const topSpot = spots[0];

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>My Brews · what works</p>
          <h1 className={styles.title}>
            Recipe <em>Book</em>
          </h1>
          <p className={styles.intro}>
            Cuppa reads your brew log and finds the recipe behind your best cups for each method.
            Save the ones you love, then brew them again in one tap.
          </p>
        </div>
        <div className={styles.headerAction}>
          <Button to="/brews" variant="secondary" size="lg" icon={BookOpenText}>
            Open My Brews
          </Button>
        </div>
      </header>

      {brews.length === 0 ? (
        <EmptyState
          headingLevel={2}
          title="Your Recipe Book fills itself in"
          illustration={<EmptyCup />}
          actions={
            <Button to="/brews/new" icon={Plus}>
              Log a Brew
            </Button>
          }
        >
          <p>
            Log a few brews and rate them. Once a method has five brews, Cuppa shows the recipe
            behind your best cups here.
          </p>
        </EmptyState>
      ) : (
        <>
          <dl className={styles.summary}>
            <div>
              <dt>Saved recipes</dt>
              <dd>{recipes.length}</dd>
            </div>
            {topSpot && (
              <div>
                <dt>Strongest sweet spot</dt>
                <dd>
                  {topSpot.method} at {formatRatio(topSpot.ratio)}
                  <span className={styles.summaryNote}>
                    {topSpot.nearAverage.toFixed(1)} cups on average
                  </span>
                </dd>
              </div>
            )}
            {years.length > 1 && (
              <div>
                <dt>Your average cup</dt>
                <dd>
                  {firstYear.average.toFixed(1)} → {lastYear.average.toFixed(1)}
                  <span className={styles.summaryNote}>
                    from {firstYear.year} to {lastYear.year}
                  </span>
                </dd>
              </div>
            )}
          </dl>

          <section className={styles.section} aria-labelledby="spots-title">
            <div className={styles.sectionHead}>
              <h2 id="spots-title" className={styles.sectionTitle}>
                Your sweet spots
              </h2>
              <p className={styles.sectionNote}>
                For each method: the ratio your cups rate highest at, with the grind, time and water
                from your 4- and 5-cup brews.
              </p>
            </div>
            {spots.length ? (
              <ul className={styles.grid} role="list">
                {spots.map((spot) => (
                  <li key={spot.method}>
                    <SweetSpotCard
                      spot={spot}
                      saved={findBySource('sweet-spot', spot.method)?.name}
                      onSave={startSave}
                    />
                  </li>
                ))}
              </ul>
            ) : (
              <p className={styles.sectionNote}>
                Log at least five brews with one method, and rate a few of them 4 cups or more, to
                find its sweet spot.
              </p>
            )}
          </section>

          <section className={styles.section} aria-labelledby="book-title">
            <div className={styles.sectionHead}>
              <h2
                id="book-title"
                ref={bookHeadingRef}
                tabIndex={-1}
                className={styles.sectionTitle}
              >
                My Recipe Book
              </h2>
              <p className={styles.count}>{pluralize(recipes.length, 'saved recipe')}</p>
            </div>
            {recipes.length ? (
              <ul className={styles.grid} role="list">
                {recipes.map((recipe) => (
                  <li key={recipe.id}>
                    <RecipeCard
                      recipe={recipe}
                      stats={statsById[recipe.id]}
                      justSaved={recipe.id === justSavedId}
                      onRename={startRename}
                      onRemove={setRemoving}
                    />
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState title="No saved recipes yet">
                <p>
                  Save a sweet spot above, or tap the bookmark on any brew in My Brews to keep its
                  recipe here.
                </p>
              </EmptyState>
            )}
          </section>

          <section className={styles.section} aria-labelledby="insights-title">
            <div className={styles.sectionHead}>
              <h2 id="insights-title" className={styles.sectionTitle}>
                What makes your best cups
              </h2>
              <p className={styles.sectionNote}>
                Average cup rating, 0 to 5, across all {pluralize(brews.length, 'brew')} in your
                log.
              </p>
            </div>
            <div className={styles.charts}>
              <InsightBars
                title="By method"
                unitLabel="Method"
                summary={
                  <>
                    <strong>{bestMethod.method}</strong> rates highest for you, at{' '}
                    {bestMethod.average.toFixed(1)} cups on average.
                  </>
                }
                rows={methods.map((m) => ({
                  key: m.method,
                  label: m.method,
                  value: m.average,
                  count: m.count,
                }))}
                highlightKey={bestMethod.method}
              />
              {ratios.length > 0 && (
                <InsightBars
                  title="By ratio"
                  unitLabel="Ratio"
                  controls={
                    <label className={styles.inlineSelect}>
                      <span>Method</span>
                      <select
                        value={activeRatioMethod}
                        onChange={(e) => setRatioMethod(e.target.value)}
                      >
                        {ratioMethods.map((m) => (
                          <option key={m}>{m}</option>
                        ))}
                      </select>
                    </label>
                  }
                  summary={
                    <>
                      Your {activeRatioMethod} cups peak at{' '}
                      <strong>{formatRatio(bestRatio.ratio)}</strong>, averaging{' '}
                      {bestRatio.average.toFixed(1)} cups.
                    </>
                  }
                  rows={ratios.map((r) => ({
                    key: String(r.ratio),
                    label: formatRatio(r.ratio),
                    value: r.average,
                    count: r.count,
                  }))}
                  highlightKey={String(bestRatio.ratio)}
                />
              )}
              {years.length > 1 && (
                <InsightBars
                  title="By year"
                  unitLabel="Year"
                  summary={
                    <>
                      Your cups went from {firstYear.average.toFixed(1)} in {firstYear.year} to{' '}
                      <strong>{lastYear.average.toFixed(1)}</strong> in {lastYear.year}.
                    </>
                  }
                  rows={years.map((y) => ({
                    key: y.year,
                    label: y.year,
                    value: y.average,
                    count: y.count,
                  }))}
                  highlightKey={bestOf(years).year}
                />
              )}
            </div>
          </section>
        </>
      )}

      <NameRecipeDialog
        request={naming}
        onCancel={() => setNaming(null)}
        onSubmit={submitName}
        returnFocusRef={bookHeadingRef}
      />
      <RemoveRecipeDialog
        recipe={removing}
        onCancel={() => setRemoving(null)}
        onConfirm={confirmRemove}
        returnFocusRef={bookHeadingRef}
      />
    </div>
  );
}
