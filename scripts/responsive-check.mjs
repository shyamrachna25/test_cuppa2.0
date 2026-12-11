/**
 * Loads every route at the six target widths and fails if the page scrolls
 * horizontally or if the "Log a Brew" action is not visible without scrolling.
 */
import { BASE_URL, ROUTES, VIEWPORTS, launch, signInDemo } from './browser.mjs';

const browser = await launch();
let failures = 0;
const rows = [];

for (const [vpName, viewport] of Object.entries(VIEWPORTS)) {
  for (const route of ROUTES) {
    const context = await browser.newContext({ viewport, reducedMotion: 'reduce' });
    if (route.auth) await signInDemo(context);
    const page = await context.newPage();
    await page.goto(BASE_URL + route.path, { waitUntil: 'networkidle' });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    let logVisible = '';
    if (route.name === 'my-brews') {
      const box = await page.getByRole('link', { name: 'Log a Brew' }).first().boundingBox();
      logVisible = box && box.y + box.height <= viewport.height ? 'yes' : 'NO';
      if (logVisible === 'NO') failures += 1;
    }
    if (overflow > 0) failures += 1;
    rows.push({
      viewport: `${vpName} ${viewport.width}`,
      route: route.name,
      overflowPx: overflow,
      logABrewAboveFold: logVisible,
    });
    await context.close();
  }
}
await browser.close();
console.table(rows.filter((r) => r.overflowPx > 0 || r.logABrewAboveFold));
console.log(
  failures
    ? `✖ ${failures} responsive problems`
    : `✓ No horizontal overflow on ${rows.length} route/viewport combinations; Log a Brew above the fold at every size.`,
);
process.exit(failures ? 1 : 0);
