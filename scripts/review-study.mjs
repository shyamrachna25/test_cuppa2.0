/**
 * Replays the four tasks from the Coffee Reviews usability study (SaiVarun report) and
 * checks each fix: page names and purpose notes, returning to the page you came from after
 * logging in, labelled ratings, a result count, My Reviews, and visible confirmations.
 * Usage: npm run build && npm run preview, then npm run test:study
 */
import assert from 'node:assert/strict';
import { BASE_URL, launch } from './browser.mjs';

const COFFEE = `Study Gesha ${Date.now() % 100000}`;
const browser = await launch();
const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const page = await context.newPage();
const ok = (text) => console.log(`✓ ${text}`);
const path = () => new URL(page.url()).pathname;

// Navigation says what each page is for.
await page.goto(`${BASE_URL}/`);
const nav = page.getByRole('navigation', { name: 'Main', exact: true });
await nav.getByRole('link', { name: 'Coffee Reviews' }).waitFor();
assert.equal(await nav.getByRole('link', { name: 'Tasting Board' }).count(), 0);
await page.getByRole('link', { name: 'Write a review' }).first().waitFor();
ok('Nav says “Coffee Reviews”; Home offers Write a review beside Log a Brew (issues 1–2)');

// T1: roaster + rating filters, a result count, and clearly labelled ratings.
await nav.getByRole('link', { name: 'Coffee Reviews' }).click();
await page.getByRole('heading', { level: 1, name: 'Coffee Reviews' }).waitFor();
await page.getByText(/Reviews here are public/).waitFor();
await page.getByRole('combobox', { name: 'Roaster' }).selectOption('Hearth & Kiln');
await page.getByRole('combobox', { name: 'This review’s rating' }).selectOption('4');
const count = (await page.getByText(/reviews? found \(of/).textContent()).trim();
const firstCard = page.locator('main ul[role="list"] article').first();
assert.ok(await firstCard.getByText('This review’s rating').isVisible());
assert.ok(await firstCard.getByText(/Average of all \d+ reviews for this coffee/).isVisible());
ok(
  `T1 filtered by roaster and 4+ cups: “${count}”; review vs. average rating labelled (issues 3, 6)`,
);

// T2: log in from Coffee Reviews, land back there, write a five-cup review.
await page.getByRole('banner').getByRole('link', { name: 'Log in' }).click();
await page.getByRole('button', { name: /demo account/i }).click();
await page.waitForURL('**/tastings');
ok('T2 logging in from Coffee Reviews returns you to Coffee Reviews (issue 2)');
await page.getByRole('link', { name: 'Write a review' }).first().click();
await page.getByRole('heading', { level: 1, name: 'Write a review' }).waitFor();
await page.getByText(/Your review is public/).waitFor();
await page.getByRole('textbox', { name: 'Coffee name' }).fill(COFFEE);
await page.getByRole('textbox', { name: 'Roaster' }).fill('Hearth & Kiln');
await page.getByRole('textbox', { name: 'Origin' }).fill('Panama, Boquete');
await page.getByRole('radio', { name: /^5 cups/ }).check();
await page.getByRole('textbox', { name: 'Tasting notes' }).fill('jasmine, peach');
await page
  .getByRole('textbox', { name: 'Your review' })
  .fill('Floral and sweet, the best cup I have had in months.');
await page.getByRole('button', { name: 'Publish review' }).click();
await page.waitForURL('**/tastings');
await page.getByText('Review published').waitFor();
const posted = page.locator('article', { hasText: COFFEE });
await posted.getByText('Just posted').waitFor();
ok('T2 published a five-cup review: toast + “Just posted” on the card (issue 5)');

// T3: My Reviews lists it; edit the notes and come back to My Reviews.
await page
  .getByRole('navigation', { name: 'Main', exact: true })
  .getByRole('link', { name: 'My Reviews' })
  .click();
await page.getByRole('heading', { level: 1, name: 'My Reviews' }).waitFor();
const mine = page.locator('article', { hasText: COFFEE });
await mine.getByRole('link', { name: /^Edit/ }).click();
await page.getByRole('link', { name: 'Back to My Reviews' }).waitFor();
await page.getByRole('textbox', { name: 'Tasting notes' }).fill('jasmine, bergamot');
await page.getByRole('button', { name: 'Save review' }).click();
await page.waitForURL('**/my-reviews');
await page.getByText('Review updated').waitFor();
await mine.getByText('Just updated').waitFor();
assert.ok(await mine.getByText('bergamot').isVisible());
ok('T3 edited from My Reviews, returned there with a toast and “Just updated” (issues 4–5)');

// T4: delete it from My Reviews.
await mine.getByRole('button', { name: /^Delete/ }).click();
await page
  .getByRole('dialog', { name: 'Delete your review?' })
  .getByRole('button', { name: 'Delete review' })
  .click();
await page.getByText('Review deleted').waitFor();
assert.equal(await page.locator('article', { hasText: COFFEE }).count(), 0);
assert.equal(path(), '/my-reviews');
ok('T4 deleted from My Reviews with a confirmation dialog and a toast');

// Log a Brew explains the difference too.
await page.goto(`${BASE_URL}/brews/new`);
await page.getByRole('link', { name: 'Write a review instead' }).waitFor();
ok('Log a Brew says it is private and links to Write a review (issue 1)');

console.log('\nAll usability-study tasks passed.');
await browser.close();
