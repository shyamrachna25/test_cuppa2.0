/**
 * End-to-end check of the 13-step demo workflow from the project brief,
 * driven through the real UI (keyboard + mouse) against the preview build.
 * Usage: npm run build && npm run preview, then npm run test:e2e
 */
import assert from 'node:assert/strict';
import { BASE_URL, launch } from './browser.mjs';

const BEAN = 'Copperline · Huila Pink Bourbon';
const browser = await launch();
const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const page = await context.newPage();
const step = (n, text) => console.log(`✓ ${String(n).padStart(2)}. ${text}`);
const total = async () =>
  (await page.locator('dt:has-text("Total brews") + dd').textContent()).trim();
const fiveCups = async () =>
  (await page.locator('dt:has-text("Five-cup brews") + dd').textContent()).trim();

// 1. Register an account, then switch to the demo account.
await page.goto(`${BASE_URL}/register`);
await page.getByRole('textbox', { name: 'Username' }).fill(`tester${Date.now() % 100000}`);
await page.getByRole('textbox', { name: 'Password' }).fill('abc');
await page.getByRole('button', { name: 'Create Account' }).click();
await page.getByText('Your password doesn’t meet all the requirements').waitFor();
await page.getByRole('textbox', { name: 'Password' }).fill('espresso42');
await page.getByRole('button', { name: 'Create Account' }).click();
await page.waitForURL('**/brews');
await page.getByRole('heading', { name: 'Your journal is ready for its first brew' }).waitFor();
await page.getByRole('button', { name: 'Log out' }).first().click();
await page.goto(`${BASE_URL}/login`);
await page.getByRole('button', { name: 'Continue with demo account' }).click();
await page.waitForURL('**/brews');
await page.locator('dt:has-text("Total brews")').waitFor();
assert.equal(await total(), '1,200');
step(1, 'Created an account (password rules enforced), then entered the demo account');

// 2–6. Log a new Colombia Huila pour-over brew.
await page.getByRole('link', { name: 'Log a Brew' }).first().click();
await page.waitForURL('**/brews/new');
await page.getByRole('combobox', { name: 'Bean or roaster' }).fill(BEAN);
await page.getByRole('combobox', { name: 'Origin' }).fill('Colombia, Huila');
await page.getByRole('radio', { name: 'Pour Over' }).check();
await page.getByRole('combobox', { name: 'Grind size' }).selectOption('Medium-fine');
await page.getByRole('textbox', { name: 'Coffee-to-water ratio' }).fill('1:16');
await page.getByRole('textbox', { name: 'Brew time' }).fill('3:30');
await page.getByRole('spinbutton', { name: 'Water temperature (°F)' }).fill('200');
await page.getByRole('radio', { name: /^4 cups/ }).check();
await page
  .getByRole('textbox', { name: 'Tasting notes' })
  .fill('Red apple, panela, milk chocolate.');
await page.getByRole('button', { name: 'Save Brew' }).click();
await page.waitForURL('**/brews');
await page.getByText('Brew saved').waitFor();
assert.equal(await total(), '1,201');
step(2, 'Logged a new Colombia Huila pour-over brew');
step(3, 'Ratio set to 1:16');
step(4, 'Brew time set to 3:30');
step(5, 'Water temperature set to 200°F');
step(6, 'Rated four cups — success toast shown, total brews 1,200 → 1,201');

// 7. Find the new brew.
await page.getByRole('searchbox', { name: 'Search by bean or roaster' }).fill('Huila Pink');
const newRow = page.locator('article', { hasText: BEAN });
await newRow.first().waitFor();
assert.ok(await newRow.first().getByText('1:16').isVisible());
assert.ok(await newRow.first().getByText('200°F').isVisible());
step(7, 'Found the new brew by searching “Huila Pink”');

// 8–9. Filter by Espresso and find a five-cup espresso.
await page
  .getByRole('button', { name: /Clear filters/ })
  .first()
  .click();
await page.getByRole('combobox', { name: 'Method' }).selectOption('Espresso');
step(
  8,
  `Filtered by Espresso (${await page.locator('p:has-text("Showing")').first().textContent()})`,
);
await page.getByRole('combobox', { name: 'Rating' }).selectOption('5');
const firstRow = page.locator('main ol article').first();
assert.ok(await firstRow.getByText('Espresso', { exact: true }).isVisible());
assert.ok(await firstRow.getByText('5/5').isVisible());
step(9, `Identified a five-cup espresso: ${(await firstRow.locator('h3').textContent()).trim()}`);

// 10–11. Edit the original brew's rating to five and confirm.
const beforeFive = await fiveCups();
await page
  .getByRole('button', { name: /Clear filters/ })
  .first()
  .click();
await page.getByRole('searchbox', { name: 'Search by bean or roaster' }).fill('Huila Pink');
await page
  .locator('article', { hasText: BEAN })
  .first()
  .getByRole('link', { name: /^Edit/ })
  .click();
await page.getByRole('heading', { name: 'Edit brew' }).waitFor();
await page.getByRole('radio', { name: /^5 cups/ }).check();
const saveChanges = page.getByRole('button', { name: 'Save changes' });
await saveChanges.click();
const dialog = page.getByRole('dialog', { name: 'Save changes to this brew?' });
await dialog.waitFor();
assert.equal(await page.evaluate(() => document.activeElement.textContent), 'Cancel');
await page.keyboard.press('Escape');
await dialog.waitFor({ state: 'hidden' });
assert.ok(
  await page.getByRole('radio', { name: /^5 cups/ }).isChecked(),
  'changes kept after cancel',
);
await page.waitForFunction(() => document.activeElement?.textContent?.includes('Save changes'));
await saveChanges.click();
await dialog.getByRole('button', { name: 'Confirm changes' }).click();
await page.waitForURL('**/brews**');
await page.getByText('Changes saved').waitFor();
assert.equal(Number(await fiveCups()), Number(beforeFive) + 1);
step(10, 'Edited the brew rating to five (Escape kept the edits and returned focus to Save)');
step(11, `Confirmed changes — five-cup brews ${beforeFive} → ${await fiveCups()}`);

// 12. Repeat an existing recipe.
await page.goto(`${BASE_URL}/brews`);
await page.getByRole('link', { name: 'Repeat this brew' }).click();
await page.getByRole('heading', { name: 'Repeat this brew' }).waitFor();
const ratio = await page.getByRole('textbox', { name: 'Coffee-to-water ratio' }).inputValue();
assert.ok(ratio.startsWith('1:'), 'ratio prefilled');
await page.getByRole('radio', { name: /^3 cups/ }).check();
await page.getByRole('button', { name: 'Save Brew' }).click();
await page.waitForURL('**/brews');
assert.equal(await total(), '1,202');
step(12, `Repeated the best brew (recipe prefilled, ratio ${ratio}) — total 1,202`);

// 13. Delete a brew via the confirmation dialog.
const target = page.locator('main ol article').first();
const targetName = (await target.locator('h3').textContent()).trim();
await target.getByRole('button', { name: /^Delete/ }).click();
const del = page.getByRole('dialog', { name: 'Delete this brew?' });
await del.waitFor();
assert.ok(await del.getByText(targetName).first().isVisible(), 'dialog names the brew');
assert.equal(await page.evaluate(() => document.activeElement.textContent), 'Cancel');
await del.getByRole('button', { name: 'Delete brew' }).click();
await page.getByText(/Deleted “/).waitFor();
assert.equal(await total(), '1,201');
// Focus moves on the next animation frame, so wait for it rather than racing it.
await page.waitForFunction(() => document.activeElement?.textContent === 'Brew history', null, {
  timeout: 2000,
});
step(13, `Deleted “${targetName}” via the confirmation dialog — focus moved to Brew history`);

// Persistence: reload and confirm data survived.
await page.reload();
assert.equal(await total(), '1,201');
console.log('✓ Data persisted across reload (localStorage)');

await browser.close();
console.log('\nAll workflow steps passed.');
