/* Formatting and parsing helpers for brew parameters and dates. */

/** Parse "YYYY-MM-DD" as a local calendar date (avoids UTC off-by-one). */
export function parseISODate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function toISODate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDays(iso, days) {
  const date = parseISODate(iso);
  date.setDate(date.getDate() + days);
  return date;
}

export function todayISO() {
  return toISODate(new Date());
}

export function formatDate(iso, options = { month: 'short', day: 'numeric', year: 'numeric' }) {
  return new Intl.DateTimeFormat('en-US', options).format(parseISODate(iso));
}

export function formatDateParts(iso) {
  const date = parseISODate(iso);
  return {
    day: date.getDate(),
    month: new Intl.DateTimeFormat('en-US', { month: 'short' }).format(date),
    year: date.getFullYear(),
    weekday: new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(date),
  };
}

/** 16 → "1:16", 2.2 → "1:2.2" */
export function formatRatio(ratio) {
  return `1:${Number.isInteger(ratio) ? ratio : ratio.toFixed(1).replace(/\.0$/, '')}`;
}

/** Accepts "1:16", "1 : 16.5" or "16". Returns a number or null. */
export function parseRatio(input) {
  const value = String(input ?? '').trim();
  const match = value.match(/^(?:1\s*:\s*)?(\d{1,2}(?:\.\d)?)$/);
  if (!match) return null;
  const ratio = Number(match[1]);
  return ratio >= 1 && ratio <= 30 ? ratio : null;
}

/** 210 → "3:30", 28 → "0:28", 50400 → "14:00:00" (for form inputs). */
export function formatBrewTimeInput(totalSeconds) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const ss = String(seconds).padStart(2, '0');
  if (hours > 0) return `${hours}:${String(minutes).padStart(2, '0')}:${ss}`;
  return `${minutes}:${ss}`;
}

/** Human readable: 210 → "3:30", 28 → "28 sec", 50400 → "14 hr". */
export function formatBrewTime(totalSeconds) {
  if (totalSeconds >= 3600) {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.round((totalSeconds % 3600) / 60);
    return minutes ? `${hours} hr ${minutes} min` : `${hours} hr`;
  }
  if (totalSeconds < 60) return `${totalSeconds} sec`;
  return formatBrewTimeInput(totalSeconds);
}

/** Accepts "m:ss", "h:mm:ss" or a plain number of seconds. Returns seconds or null. */
export function parseBrewTime(input) {
  const value = String(input ?? '').trim();
  if (/^\d{1,3}$/.test(value)) {
    const seconds = Number(value);
    return seconds > 0 ? seconds : null;
  }
  const parts = value.match(/^(?:(\d{1,2}):)?(\d{1,3}):([0-5]\d)$/);
  if (!parts) return null;
  const [, h = '0', m, s] = parts;
  const total = Number(h) * 3600 + Number(m) * 60 + Number(s);
  return total > 0 && total <= 86400 ? total : null;
}

export function formatTemp(tempF) {
  return `${tempF}°F`;
}

export function pluralize(count, singular, plural = `${singular}s`) {
  return `${count.toLocaleString('en-US')} ${count === 1 ? singular : plural}`;
}

export function greetingFor(date = new Date()) {
  const hour = date.getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export function capitalize(text) {
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : '';
}

/**
 * "Today", "Yesterday", "3 days ago", "2 weeks ago", "4 months ago", "2 years ago",
 * the relative dates the original Cuppa showed on every card.
 */
export function formatRelativeDate(iso, today = todayISO()) {
  const days = Math.round((parseISODate(today) - parseISODate(iso)) / 86400000);
  if (days <= 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 14) return `${days} days ago`;
  if (days < 60) return `${Math.floor(days / 7)} weeks ago`;
  if (days < 730) return `${Math.floor(days / 30)} months ago`;
  return `${Math.floor(days / 365)} years ago`;
}
