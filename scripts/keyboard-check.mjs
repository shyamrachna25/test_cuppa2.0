/**
 * Keyboard-only interaction checks: skip link, route focus, mobile menu,
 * cup rating arrow keys, dialog Escape + focus restoration.
 */
import assert from 'node:assert/strict';
import { BASE_URL, VIEWPORTS, launch, signInDemo } from './browser.mjs';

const browser = await launch();
const ok = (msg) => console.log('✓', msg);
const active = (page) =>
  page.evaluate(() => {
    const el = document.activeElement;
    return {
      tag: el.tagName,
      id: el.id,
      text: el.textContent.trim().slice(0, 40),
      expanded: el.getAttribute('aria-expanded'),
    };
  });

// Desktop
{
  const context = await browser.newContext({ viewport: VIEWPORTS.desktop });
  await signInDemo(context);
  const page = await context.newPage();
  await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });

  await page.keyboard.press('Tab');
  assert.equal((await active(page)).text, 'Skip to main content');
  await page.keyboard.press('Enter');
  assert.equal((await active(page)).id, 'main');
  ok('First Tab reaches “Skip to main content”; Enter moves focus to <main>');

  await page
    .getByRole('navigation', { name: 'Main', exact: true })
    .getByRole('link', { name: 'My Brews' })
    .click();
  await page.waitForURL('**/brews');
  await page.waitForFunction(() => document.activeElement?.tagName === 'H1');
  ok('Client-side navigation moves focus to the new page’s <h1>');

  const details = page.getByRole('button', { name: /^Details/ }).first();
  await details.focus();
  await page.keyboard.press('Enter');
  await page.getByRole('dialog').waitFor();
  await page.keyboard.press('Escape');
  await page.getByRole('dialog').waitFor({ state: 'hidden' });
  await page.waitForFunction(() => document.activeElement?.textContent?.startsWith('Details'));
  ok('Details dialog opens with Enter, closes with Escape, focus returns to its trigger');

  await page.goto(`${BASE_URL}/brews/new`, { waitUntil: 'networkidle' });
  const firstCup = page.getByRole('radio', { name: /^1 cup/ });
  await firstCup.focus();
  await page.keyboard.press('Space');
  for (let i = 0; i < 3; i += 1) await page.keyboard.press('ArrowRight');
  assert.ok(await page.getByRole('radio', { name: /^4 cups/ }).isChecked());
  assert.ok(await page.getByText('4 of 5').isVisible());
  ok('Cup rating is operable with Space + arrow keys and states the value in text');

  await page.getByRole('button', { name: 'Save Brew' }).press('Enter');
  await page.waitForFunction(() => document.activeElement?.textContent?.includes('things to fix'));
  ok('Submitting an incomplete form moves focus to the error summary');
  await context.close();
}

// Mobile menu
{
  const context = await browser.newContext({ viewport: VIEWPORTS.mobile });
  const page = await context.newPage();
  await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
  const toggle = page.getByRole('button', { name: 'Menu' });
  await toggle.focus();
  await page.keyboard.press('Enter');
  assert.equal(await toggle.getAttribute('aria-expanded'), 'true');
  await page.keyboard.press('Tab');
  assert.equal((await active(page)).text, 'Home');
  await page.keyboard.press('Escape');
  assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
  assert.equal((await active(page)).text, 'Menu');
  ok('Mobile menu: Enter opens, Tab enters the links, Escape closes and refocuses the toggle');
  await context.close();
}

await browser.close();
console.log('\nAll keyboard checks passed.');
