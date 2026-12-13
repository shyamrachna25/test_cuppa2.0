import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { BookMarked, LayoutGrid, List, Plus, RotateCcw, SearchX } from 'lucide-react';
import Button from '../components/ui/Button.jsx';
import Dialog from '../components/ui/Dialog.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import Pagination from '../components/ui/Pagination.jsx';
import EmptyCup from '../components/illustrations/EmptyCup.jsx';
import StatsSummary from '../components/brews/StatsSummary.jsx';
import BestBrew from '../components/brews/BestBrew.jsx';
import RecentBeans from '../components/brews/RecentBeans.jsx';
import BrewFilters from '../components/brews/BrewFilters.jsx';
import BrewRow from '../components/brews/BrewRow.jsx';
import BrewCard from '../components/brews/BrewCard.jsx';
import BrewDetailsDialog from '../components/brews/BrewDetailsDialog.jsx';
import DeleteBrewDialog from '../components/brews/DeleteBrewDialog.jsx';
import { NameRecipeDialog } from '../components/recipes/RecipeDialogs.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useBrews } from '../context/BrewsContext.jsx';
import { useRecipes } from '../context/RecipesContext.jsx';
import { recipeFields } from '../services/recipeService.js';
import { useToast } from '../context/ToastContext.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import useDebouncedValue from '../hooks/useDebouncedValue.js';
import { computeBrewStats, pickBestBrew } from '../utils/brewStats.js';
import {
  DEFAULT_QUERY,
  filterBrews,
  originCountry,
  paginate,
  paramsFromQuery,
  queryFromParams,
  sortBrews,
} from '../utils/brewQuery.js';
import { capitalize, greetingFor, pluralize } from '../utils/format.js';
import { PAGE_SIZE } from '../data/constants.js';
import { readJSON, writeJSON } from '../utils/storage.js';
import styles from './MyBrews.module.css';

export default function MyBrews() {
  useDocumentTitle('My Brews');
  const { user } = useAuth();
  const { brews, ready, deleteBrew, resetDemo } = useBrews();
  const { notify } = useToast();
  const location = useLocation();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  // Filters live in React state (instant, never stale) and are mirrored to the URL
  // so they survive a refresh and the round trip to the edit page.
  const [query, setQuery] = useState(() => queryFromParams(params));
  const queryString = paramsFromQuery(query).toString();
  useEffect(() => {
    if (queryString !== params.toString()) setParams(queryString, { replace: true });
  }, [queryString, params, setParams]);

  const [highlightId] = useState(() => location.state?.highlightId ?? null);
  const [viewing, setViewing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [resetOpen, setResetOpen] = useState(false);
  const [savingRecipe, setSavingRecipe] = useState(null);
  const { recipes, addRecipe } = useRecipes();
  const savedByBrew = useMemo(
    () =>
      Object.fromEntries(
        recipes.filter((r) => r.source === 'brew').map((r) => [r.sourceId, r.name]),
      ),
    [recipes],
  );
  // Cards (the original Cuppa layout) or the compact V1 list; remembered per browser.
  const [view, setView] = useState(() =>
    readJSON('brewView', 'cards') === 'list' ? 'list' : 'cards',
  );
  const chooseView = (next) => {
    setView(next);
    writeJSON('brewView', next);
  };
  const historyHeadingRef = useRef(null);
  const resetButtonRef = useRef(null);

  // Drop the one-time navigation state so a refresh doesn't re-highlight.
  useEffect(() => {
    if (location.state?.highlightId) {
      navigate(location.pathname + location.search, { replace: true, state: null });
    }
  }, [location, navigate]);

  const stats = useMemo(() => computeBrewStats(brews), [brews]);
  const best = useMemo(() => pickBestBrew(brews), [brews]);
  const recent = useMemo(() => {
    const seen = new Set();
    const out = [];
    for (const brew of sortBrews(brews, 'newest')) {
      if (best && brew.id === best.id) continue;
      if (seen.has(brew.bean)) continue;
      seen.add(brew.bean);
      out.push(brew);
      if (out.length === 4) break;
    }
    return out;
  }, [brews, best]);
  const origins = useMemo(
    () => [...new Set(brews.map((b) => originCountry(b.origin)))].sort(),
    [brews],
  );

  const filtered = useMemo(() => sortBrews(filterBrews(brews, query), query.sort), [brews, query]);
  const { items, page, pageCount } = paginate(filtered, query.page, PAGE_SIZE);
  const first = filtered.length ? (page - 1) * PAGE_SIZE + 1 : 0;
  const last = Math.min(page * PAGE_SIZE, filtered.length);
  const countText = filtered.length
    ? `Showing ${first}–${last} of ${pluralize(filtered.length, 'brew')}`
    : 'No brews match these filters';
  const announced = useDebouncedValue(countText, 700);

  const updateQuery = useCallback((patch) => {
    setQuery((prev) => ({ ...prev, ...patch, page: 'page' in patch ? patch.page : 1 }));
  }, []);

  const clearFilters = () => {
    setQuery((prev) => ({ ...DEFAULT_QUERY, sort: prev.sort }));
  };

  const goToPage = (nextPage) => {
    updateQuery({ page: nextPage });
    requestAnimationFrame(() => {
      historyHeadingRef.current?.scrollIntoView({ block: 'start' });
      historyHeadingRef.current?.focus({ preventScroll: true });
    });
  };

  const confirmDelete = () => {
    const target = deleting;
    deleteBrew(target.id);
    setDeleting(null);
    notify({ tone: 'success', message: `Deleted “${target.bean}” from your journal.` });
  };

  const saveRecipe = (name) => {
    const brew = savingRecipe.brew;
    addRecipe({ ...recipeFields(brew), name, source: 'brew', sourceId: brew.id });
    setSavingRecipe(null);
    notify({
      tone: 'success',
      title: 'Recipe saved',
      message: `“${name}” is in your Recipe Book.`,
    });
  };

  const confirmReset = () => {
    resetDemo();
    setResetOpen(false);
    clearFilters();
    notify({ tone: 'info', message: 'Demo journal restored to its original 1,200 brews.' });
  };

  const BrewItem = view === 'cards' ? BrewCard : BrewRow;
  const name = capitalize(user.username);
  const isEmpty = ready && brews.length === 0;

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headingGroup}>
          <p className={styles.greeting}>
            {greetingFor()}, {name}
          </p>
          <h1 className={styles.title}>My Brews</h1>
          <p className={styles.description}>
            {isEmpty
              ? 'Your coffee journal. Log a brew to start building recipes you can repeat.'
              : 'Your coffee journal — every recipe, rating and tasting note in one place.'}
          </p>
        </div>
        <div className={styles.headerActions}>
          <Button to="/brews/new" size="lg" icon={Plus} className={styles.logButton}>
            Log a Brew
          </Button>
          <Button to="/recipes" variant="secondary" icon={BookMarked}>
            Recipe Book
          </Button>
        </div>
      </header>

      {!ready ? (
        <p className={styles.loading} role="status">
          Loading your journal…
        </p>
      ) : isEmpty ? (
        <EmptyState
          headingLevel={2}
          title="Your journal is ready for its first brew"
          illustration={<EmptyCup />}
          actions={
            <Button to="/brews/new" icon={Plus}>
              Log your first brew
            </Button>
          }
        >
          <p>
            Record the bean, your recipe and how the cup tasted. Once you have a few brews, you’ll
            see your stats, your best brew and a searchable history here.
          </p>
        </EmptyState>
      ) : (
        <>
          <StatsSummary stats={stats} />

          <div className={styles.featureRow}>
            {best && <BestBrew brew={best} onViewDetails={(brew) => setViewing(brew)} />}
            {recent.length > 0 && <RecentBeans brews={recent} />}
          </div>

          <section className={styles.history} aria-labelledby="history-title">
            <div className={styles.historyHead}>
              <h2
                id="history-title"
                className={styles.historyTitle}
                ref={historyHeadingRef}
                tabIndex={-1}
              >
                Brew history
              </h2>
              <div className={styles.historyTools}>
                <p className={styles.count} aria-hidden="true">
                  {countText}
                </p>
                <div className={styles.viewToggle} role="group" aria-label="Show brews as">
                  <button
                    type="button"
                    aria-pressed={view === 'cards'}
                    onClick={() => chooseView('cards')}
                  >
                    <LayoutGrid aria-hidden="true" />
                    Cards
                  </button>
                  <button
                    type="button"
                    aria-pressed={view === 'list'}
                    onClick={() => chooseView('list')}
                  >
                    <List aria-hidden="true" />
                    List
                  </button>
                </div>
              </div>
              <p className="visually-hidden" role="status" aria-live="polite">
                {announced}
              </p>
            </div>

            <BrewFilters
              query={query}
              origins={origins}
              onChange={updateQuery}
              onClear={clearFilters}
            />

            {items.length > 0 ? (
              <ol
                className={view === 'cards' ? styles.grid : styles.list}
                role="list"
                aria-label={`Brews, page ${page} of ${pageCount}`}
              >
                {items.map((brew) => (
                  <li key={brew.id}>
                    <BrewItem
                      brew={brew}
                      highlighted={brew.id === highlightId}
                      savedRecipe={view === 'cards' ? savedByBrew[brew.id] : undefined}
                      onSaveRecipe={
                        view === 'cards'
                          ? (b) =>
                              setSavingRecipe({
                                key: b.id,
                                mode: 'save',
                                defaultName: `${b.bean.split(' · ').pop()} ${b.method}`,
                                description: `Keep the recipe for ${b.bean}: the method, ratio, grind, time and water.`,
                                brew: b,
                              })
                          : undefined
                      }
                      onView={(b) => setViewing(b)}
                      onDelete={(b) => setDeleting(b)}
                    />
                  </li>
                ))}
              </ol>
            ) : (
              <EmptyState
                title="No brews match your search"
                illustration={<SearchX className={styles.noMatchIcon} />}
                actions={
                  <Button variant="secondary" onClick={clearFilters}>
                    Clear filters
                  </Button>
                }
              >
                <p>Try a different bean or roaster name, or widen the method and rating filters.</p>
              </EmptyState>
            )}

            <Pagination
              page={page}
              pageCount={pageCount}
              onChange={goToPage}
              label="Brew history pages"
            />

            {user.isDemo && (
              <div className={styles.demoBar}>
                <p>You’re using the demo journal. Changes are saved in this browser only.</p>
                <Button
                  ref={resetButtonRef}
                  variant="ghost"
                  size="sm"
                  icon={RotateCcw}
                  onClick={() => setResetOpen(true)}
                >
                  Reset demo data
                </Button>
              </div>
            )}
          </section>
        </>
      )}

      <BrewDetailsDialog brew={viewing} open={Boolean(viewing)} onClose={() => setViewing(null)} />
      <NameRecipeDialog
        request={savingRecipe}
        onCancel={() => setSavingRecipe(null)}
        onSubmit={saveRecipe}
        returnFocusRef={historyHeadingRef}
      />
      <DeleteBrewDialog
        brew={deleting}
        open={Boolean(deleting)}
        onCancel={() => setDeleting(null)}
        onConfirm={confirmDelete}
        returnFocusRef={historyHeadingRef}
      />
      <Dialog
        open={resetOpen}
        onClose={() => setResetOpen(false)}
        icon={RotateCcw}
        title="Reset the demo journal?"
        description="This replaces every brew in the demo account with the original 1,200 sample brews. Brews you added or edited will be lost."
        footer={
          <>
            <Button variant="secondary" onClick={() => setResetOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={confirmReset}>
              Reset demo data
            </Button>
          </>
        }
      />
    </div>
  );
}
