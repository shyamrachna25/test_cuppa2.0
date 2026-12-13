import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import { useAuth } from './AuthContext.jsx';
import { useBrews } from './BrewsContext.jsx';
import * as recipeService from '../services/recipeService.js';

const RecipesContext = createContext(null);

/** Saved recipes for the signed-in user (the Recipe Book). Lives inside BrewsProvider. */
export function RecipesProvider({ children }) {
  const { user } = useAuth();
  const { brews, ready } = useBrews();
  const [state, setState] = useState({ userId: null, recipes: [] });

  useEffect(() => {
    setState((prev) => {
      if (!user) return prev.userId ? { userId: null, recipes: [] } : prev;
      if (prev.userId === user.id || !ready) return prev;
      return { userId: user.id, recipes: recipeService.loadRecipes(user, brews) };
    });
  }, [user, ready, brews]);

  const commit = useCallback((updater) => {
    setState((prev) => {
      const recipes = updater(prev.recipes);
      if (prev.userId) recipeService.saveRecipes(prev.userId, recipes);
      return { ...prev, recipes };
    });
  }, []);

  const addRecipe = useCallback(
    (input) => {
      const recipe = recipeService.buildRecipe(input);
      commit((recipes) => [recipe, ...recipes]);
      return recipe;
    },
    [commit],
  );

  const renameRecipe = useCallback(
    (id, name) => commit((recipes) => recipes.map((r) => (r.id === id ? { ...r, name } : r))),
    [commit],
  );

  const removeRecipe = useCallback(
    (id) => commit((recipes) => recipes.filter((r) => r.id !== id)),
    [commit],
  );

  const value = useMemo(
    () => ({
      recipes: state.recipes,
      ready: Boolean(user) && state.userId === user.id,
      getRecipe: (id) => state.recipes.find((r) => r.id === id) ?? null,
      findBySource: (source, sourceId) =>
        state.recipes.find((r) => r.source === source && r.sourceId === sourceId) ?? null,
      addRecipe,
      renameRecipe,
      removeRecipe,
    }),
    [state, user, addRecipe, renameRecipe, removeRecipe],
  );

  return <RecipesContext.Provider value={value}>{children}</RecipesContext.Provider>;
}

RecipesProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export function useRecipes() {
  const context = useContext(RecipesContext);
  if (!context) throw new Error('useRecipes must be used inside <RecipesProvider>');
  return context;
}
