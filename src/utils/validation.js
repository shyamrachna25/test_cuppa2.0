import { BREW_METHODS, GRIND_SIZES } from '../data/constants.js';
import { parseBrewTime, parseRatio, todayISO } from './format.js';

export const PASSWORD_MIN_LENGTH = 6;

export const USERNAME_PATTERN = /^[a-zA-Z0-9._-]{3,20}$/;

/** Live password requirements shown beside the field (usability finding #1). */
export function passwordRequirements(password, username = '') {
  return [
    {
      id: 'length',
      label: `At least ${PASSWORD_MIN_LENGTH} characters`,
      met: password.length >= PASSWORD_MIN_LENGTH,
    },
    {
      id: 'spaces',
      label: 'No spaces',
      met: password.length > 0 && !/\s/.test(password),
    },
    {
      id: 'username',
      label: 'Different from your username',
      met:
        password.length > 0 &&
        (username.trim() === '' || password.toLowerCase() !== username.trim().toLowerCase()),
    },
  ];
}

export function validateUsername(username) {
  const value = username.trim();
  if (!value) return 'Enter a username.';
  if (!USERNAME_PATTERN.test(value)) {
    return 'Use 3–20 letters, numbers, dots, dashes or underscores.';
  }
  return '';
}

export function validateLoginPassword(password) {
  return password ? '' : 'Enter your password.';
}

/** Returns an object of field → message for every invalid brew field. */
export function validateBrew(values) {
  const errors = {};

  if (!values.bean.trim())
    errors.bean = 'Enter the bean or roaster, for example “Copperline · Pink Bourbon”.';
  else if (values.bean.trim().length > 80)
    errors.bean = 'Keep the bean or roaster under 80 characters.';

  if (!values.origin.trim())
    errors.origin = 'Enter where the coffee is from, for example “Colombia, Huila”.';

  if (!BREW_METHODS.includes(values.method)) errors.method = 'Choose a brewing method.';

  if (!GRIND_SIZES.includes(values.grind)) errors.grind = 'Choose a grind size.';

  if (parseRatio(values.ratio) === null) {
    errors.ratio = 'Enter a ratio like 1:16 (coffee to water, between 1:1 and 1:30).';
  }

  if (parseBrewTime(values.brewTime) === null) {
    errors.brewTime =
      'Enter a brew time in minutes and seconds, like 3:30 (or 14:00:00 for cold brew).';
  }

  const temp = Number(values.tempF);
  if (values.tempF === '' || !Number.isFinite(temp)) {
    errors.tempF = 'Enter the water temperature in °F, for example 200.';
  } else if (temp < 32 || temp > 212) {
    errors.tempF = 'Water temperature must be between 32°F and 212°F.';
  }

  const rating = Number(values.rating);
  if (!(rating >= 1 && rating <= 5)) errors.rating = 'Choose a rating from 1 to 5 cups.';

  if (!values.date) errors.date = 'Choose the date you brewed this.';
  else if (values.date > todayISO()) errors.date = 'The brew date can’t be in the future.';

  if (values.notes.length > 500) errors.notes = 'Keep tasting notes under 500 characters.';

  return errors;
}
