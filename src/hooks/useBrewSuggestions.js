import { useMemo } from 'react';
import { useBrews } from '../context/BrewsContext.jsx';

/** Distinct beans/origins the user has logged, for <datalist> autocomplete. */
export default function useBrewSuggestions(limit = 60) {
  const { brews } = useBrews();
  return useMemo(() => {
    const beans = new Set();
    const origins = new Set();
    for (let i = brews.length - 1; i >= 0; i -= 1) {
      if (beans.size < limit) beans.add(brews[i].bean);
      if (origins.size < limit) origins.add(brews[i].origin);
    }
    return { beans: [...beans], origins: [...origins].sort() };
  }, [brews, limit]);
}
