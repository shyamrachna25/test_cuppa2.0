import { formatBrewTimeInput, formatRatio, todayISO } from '../../utils/format.js';

/** Brew record → form strings. `repeat` keeps the recipe but resets the experience. */
export function brewToFormValues(brew, { repeat = false } = {}) {
  return {
    bean: brew.bean,
    origin: brew.origin,
    method: brew.method,
    grind: brew.grind,
    ratio: formatRatio(brew.ratio),
    brewTime: formatBrewTimeInput(brew.brewTimeSec),
    tempF: String(brew.tempF),
    rating: repeat ? 0 : brew.rating,
    notes: repeat ? '' : (brew.notes ?? ''),
    date: repeat ? todayISO() : brew.date,
  };
}
