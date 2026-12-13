/**
 * Shared Playwright helpers for the screenshot and accessibility scripts.
 * Uses the locally installed Google Chrome (no browser download needed).
 * Override with CHROME_PATH=/path/to/chrome if Chrome lives elsewhere.
 */
import { chromium } from 'playwright-core';

export const BASE_URL = process.env.BASE_URL ?? 'http://localhost:4173';

export async function launch() {
  const executablePath = process.env.CHROME_PATH;
  return chromium.launch(executablePath ? { executablePath } : { channel: 'chrome' });
}

/** Sign the demo user in before any page script runs. */
export async function signInDemo(context) {
  await context.addInitScript(() => {
    if (!window.localStorage.getItem('cuppa:v3:session')) {
      window.localStorage.setItem(
        'cuppa:v3:session',
        JSON.stringify({ id: 'user-demo', username: 'avery', isDemo: true }),
      );
    }
  });
}

export const VIEWPORTS = {
  desktop: { width: 1440, height: 900 },
  laptop: { width: 1280, height: 800 },
  small: { width: 1024, height: 768 },
  tablet: { width: 768, height: 1024 },
  mobile: { width: 390, height: 844 },
  narrow: { width: 320, height: 640 },
};

export const ROUTES = [
  { name: 'home', path: '/', auth: false },
  { name: 'my-brews', path: '/brews', auth: true },
  { name: 'log-brew', path: '/brews/new', auth: true },
  { name: 'edit-brew', path: '/brews/brew-1200/edit', auth: true },
  { name: 'recipe-book', path: '/recipes', auth: true },
  { name: 'tasting-board', path: '/tastings', auth: true },
  { name: 'my-reviews', path: '/my-reviews', auth: true },
  { name: 'login', path: '/login', auth: false },
  { name: 'register', path: '/register', auth: false },
];
