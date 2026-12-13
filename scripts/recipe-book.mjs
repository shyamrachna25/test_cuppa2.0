/**
 * Recipe Book end to end: sweet spots, saving and naming a recipe, Brew this (prefilled form),
 * saving a recipe from a brew card, rename, remove, and the chart controls.
 * Usage: npm run build && npm run preview, then npm run test:recipes
 */
import assert from 'node:assert/strict';
import { BASE_URL, launch, signInDemo } from './browser.mjs';

const browser = await launch();
const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
await signInDemo(context);
const page = await context.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
const ok = (text) => console.log(`✓ ${text}`);
const path = () => new URL(page.url()).pathname;
const nav = page.getByRole('navigation', { name: 'Main', exact: true });

// 1. Reach it from the nav; the demo account starts with three saved recipes.
await page.goto(`${BASE_URL}/brews`);
await nav.getByRole('link', { name: 'Recipe Book' }).click();
await page.getByRole('heading', { level: 1, name: 'Recipe Book' }).waitFor();
const book = page.locator('section[aria-labelledby="book-title"]');
await book.getByText('3 saved recipes').waitFor();
const spots = page.locator('section[aria-labelledby="spots-title"] article');
assert.equal(await spots.count(), 6);
ok('Recipe Book is in the nav; six sweet spots and three saved demo recipes');

// 2. Every sweet spot shows its evidence; Espresso peaks at 1:2.
const espresso = spots.filter({ hasText: 'Your Espresso sweet spot' });
await espresso.getByText(/Brews at 1:2 average 4\.\d cups/).waitFor();
ok('Sweet spots explain themselves (“Brews at 1:2 average 4.x cups…”)');

// 3. Save the AeroPress sweet spot with a name.
const aero = spots.filter({ hasText: 'Your AeroPress sweet spot' });
await aero.getByRole('button', { name: /to Recipe Book$/ }).click();
const dialog = page.getByRole('dialog', { name: 'Save to Recipe Book' });
const nameField = dialog.getByRole('textbox', { name: 'Recipe name' });
assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('type')), 'text');
await nameField.fill('');
await dialog.getByRole('button', { name: 'Save recipe' }).click();
await dialog.getByText(/Give the recipe a name/).waitFor();
await nameField.fill('Office AeroPress');
await nameField.press('Enter');
await page.getByText('Recipe saved').waitFor();
const saved = book.locator('article', { hasText: 'Office AeroPress' });
await saved.getByText('Just saved').waitFor();
await aero.getByText('In your Recipe Book as “Office AeroPress”').waitFor();
await book.getByText('4 saved recipes').waitFor();
ok('Saved a sweet spot: focus in the name field, empty name rejected, toast + “Just saved”');

// 4. Brew this → Log a Brew is prefilled with the recipe; saving lands in My Brews.
await saved.getByRole('link', { name: /^Brew this/ }).click();
await page.getByRole('heading', { level: 1, name: 'Brew this recipe' }).waitFor();
assert.equal(
  await page.getByRole('textbox', { name: /Coffee-to-water ratio/ }).inputValue(),
  '1:14',
);
await page.getByRole('link', { name: 'Back to Recipe Book' }).waitFor();
await page.getByRole('radio', { name: /^5 cups/ }).check();
await page.getByRole('button', { name: 'Save Brew' }).click();
await page.waitForURL('**/brews');
ok('Brew this opened Log a Brew prefilled with 1:14, and the brew saved');

// 5. Save a recipe straight from a brew card.
await page.getByRole('button', { name: 'Cards', exact: true }).click();
const firstCard = page.locator('main article').first();
await firstCard.getByRole('button', { name: /as a recipe$/ }).click();
const brewDialog = page.getByRole('dialog', { name: 'Save to Recipe Book' });
await brewDialog.getByRole('textbox', { name: 'Recipe name' }).fill('Card favourite');
await brewDialog.getByRole('button', { name: 'Save recipe' }).click();
await page.getByText('“Card favourite” is in your Recipe Book.').waitFor();
await firstCard
  .getByRole('link', { name: /saved in your Recipe Book as Card favourite/ })
  .waitFor();
ok('Saved a recipe from a brew card; the card now shows it is in the Recipe Book');

// 6. Rename and remove on the Recipe Book.
await page.goto(`${BASE_URL}/recipes`);
const fav = book.locator('article', { hasText: 'Card favourite' });
await fav.getByRole('button', { name: 'Rename Card favourite' }).click();
const renameField = page.getByRole('dialog', { name: 'Rename recipe' }).getByRole('textbox');
await renameField.fill('Saturday treat');
await renameField.press('Enter');
await page.getByText('Recipe renamed').waitFor();
const treat = book.locator('article', { hasText: 'Saturday treat' });
await treat.getByRole('button', { name: 'Remove Saturday treat' }).click();
await page
  .getByRole('dialog', { name: 'Remove this recipe?' })
  .getByRole('button', { name: 'Remove recipe' })
  .click();
await page.getByText('Recipe removed').waitFor();
assert.equal(await book.locator('article', { hasText: 'Saturday treat' }).count(), 0);
await page.waitForFunction(() => document.activeElement?.id === 'book-title');
ok('Renamed and removed a recipe; focus returned to the Recipe Book heading');

// 7. Charts: method select changes the ratio chart; tables open.
const ratioChart = page.locator('figure', { hasText: 'By ratio' });
await ratioChart.getByRole('combobox', { name: 'Method' }).selectOption('Espresso');
await ratioChart.getByText(/Your Espresso cups peak at 1:2,/).waitFor();
await ratioChart.getByText('Show as a table').click();
assert.ok((await ratioChart.getByRole('row').count()) > 3);
ok('Ratio chart follows the method picker; data table available');

// 8. Persistence.
await page.reload();
await book.getByText('4 saved recipes').waitFor();
assert.equal(path(), '/recipes');
assert.deepEqual(errors, []);
ok('Recipes persist after reload; no page errors');

console.log('\nAll Recipe Book checks passed.');
await browser.close();
