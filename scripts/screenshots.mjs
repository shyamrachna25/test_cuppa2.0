/**
 * Capture desktop + mobile screenshots of every major page into docs/screenshots.
 * Usage: npm run build && npm run preview (in another terminal) && npm run screenshots
 *   ONLY=home,login  VIEWPORTS=desktop,mobile  FULL=0  to narrow the run.
 */
import { mkdir } from 'node:fs/promises';
import { BASE_URL, ROUTES, VIEWPORTS, launch, signInDemo } from './browser.mjs';

const only = process.env.ONLY?.split(',');
const viewports = (process.env.VIEWPORTS ?? 'desktop,mobile').split(',');
const fullPage = process.env.FULL !== '0';
const outDir = process.env.OUT_DIR ?? 'docs/screenshots';

await mkdir(outDir, { recursive: true });
const browser = await launch();

for (const vpName of viewports) {
  for (const route of ROUTES) {
    if (only && !only.includes(route.name)) continue;
    const context = await browser.newContext({
      viewport: VIEWPORTS[vpName],
      deviceScaleFactor: 1,
      reducedMotion: 'reduce',
    });
    if (route.auth) await signInDemo(context);
    const page = await context.newPage();
    await page.goto(BASE_URL + route.path, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    const file = `${outDir}/${route.name}-${vpName}.png`;
    await page.screenshot({ path: file, fullPage });
    console.log('saved', file);
    await context.close();
  }
}

await browser.close();
