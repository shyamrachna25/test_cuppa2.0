import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import { useAuth } from './AuthContext.jsx';
import * as brewService from '../services/brewService.js';

const BrewsContext = createContext(null);

export function BrewsProvider({ children }) {
  const { user } = useAuth();
  // Load synchronously on first render so pages never flash a loading state
  // (avoids layout shift), then reload whenever the signed-in account changes.
  const [state, setState] = useState(() =>
    user ? { userId: user.id, brews: brewService.loadBrews(user) } : { userId: null, brews: [] },
  );

  useEffect(() => {
    setState((prev) => {
      if ((user?.id ?? null) === prev.userId) return prev;
      return user
        ? { userId: user.id, brews: brewService.loadBrews(user) }
        : { userId: null, brews: [] };
    });
  }, [user]);

  const commit = useCallback((updater) => {
    setState((prev) => {
      const brews = updater(prev.brews);
      if (prev.userId) brewService.saveBrews(prev.userId, brews);
      return { ...prev, brews };
    });
  }, []);

  const addBrew = useCallback(
    (input) => {
      const brew = brewService.buildBrew(input);
      commit((brews) => [...brews, brew]);
      return brew;
    },
    [commit],
  );

  const updateBrew = useCallback(
    (id, input) => {
      commit((brews) =>
        brews.map((b) =>
          b.id === id ? { ...b, ...input, updatedAt: new Date().toISOString() } : b,
        ),
      );
    },
    [commit],
  );

  const deleteBrew = useCallback(
    (id) => commit((brews) => brews.filter((b) => b.id !== id)),
    [commit],
  );

  const resetDemo = useCallback(() => {
    if (!user?.isDemo) return;
    setState({ userId: user.id, brews: brewService.resetDemoBrews(user) });
  }, [user]);

  const clearAll = useCallback(() => commit(() => []), [commit]);

  const value = useMemo(
    () => ({
      brews: state.brews,
      ready: Boolean(user) && state.userId === user.id,
      getBrew: (id) => state.brews.find((b) => b.id === id) ?? null,
      addBrew,
      updateBrew,
      deleteBrew,
      resetDemo,
      clearAll,
    }),
    [state, user, addBrew, updateBrew, deleteBrew, resetDemo, clearAll],
  );

  return <BrewsContext.Provider value={value}>{children}</BrewsContext.Provider>;
}

BrewsProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export function useBrews() {
  const context = useContext(BrewsContext);
  if (!context) throw new Error('useBrews must be used inside <BrewsProvider>');
  return context;
}
