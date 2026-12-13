/**
 * axe-core audit of every route (desktop + mobile) plus key interactive states:
 * open dialogs, the mobile menu, and forms showing validation errors.
 * Usage: npm run build && npm run preview, then npm run test:a11y
 * Exits non-zero if any violation is found.
 */
import AxeBuilder from '@axe-core/playwright';
import { BASE_URL, ROUTES, VIEWPORTS, launch, signInDemo } from './browser.mjs';

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

const STATES = [
  {
    name: 'recipe-book: save dialog',
    path: '/recipes',
    auth: true,
    act: (p) =>
      p
        .getByRole('button', { name: /^Save .* to Recipe Book$/ })
        .first()
        .click(),
  },
  {
    name: 'recipe-book: remove dialog + tables open',
    path: '/recipes',
    auth: true,
    act: async (p) => {
      for (const summary of await p.getByText('Show as a table').all()) await summary.click();
      await p
        .getByRole('button', { name: /^Remove/ })
        .first()
        .click();
    },
  },
  {
    name: 'my-brews: save recipe dialog',
    path: '/brews',
    auth: true,
    act: (p) =>
      p
        .getByRole('button', { name: /as a recipe$/ })
        .first()
        .click(),
  },
  {
    name: 'my-brews: delete dialog',
    path: '/brews',
    auth: true,
    act: (p) =>
      p
        .getByRole('button', { name: /^Delete/ })
        .first()
        .click(),
  },
  {
    name: 'my-brews: details dialog',
    path: '/brews',
    auth: true,
    act: (p) =>
      p
        .getByRole('button', { name: /^Details/ })
        .first()
        .click(),
  },
  {
    name: 'my-brews: list view',
    path: '/brews',
    auth: true,
    act: (p) => p.getByRole('button', { name: 'List', exact: true }).click(),
  },
  {
    name: 'tasting-board: roaster filter',
    path: '/tastings',
    auth: false,
    act: (p) => p.getByRole('combobox', { name: 'Roaster' }).selectOption({ index: 1 }),
  },
  {
    name: 'my-brews: no results',
    path: '/brews?q=zzzz-no-match',
    auth: true,
    act: async () => {},
  },
  {
    name: 'log-brew: validation errors',
    path: '/brews/new',
    auth: true,
    act: (p) => p.getByRole('button', { name: 'Save Brew' }).click(),
  },
  {
    name: 'edit-brew: confirm dialog',
    path: '/brews/brew-1200/edit',
    auth: true,
    act: (p) => p.getByRole('button', { name: 'Save changes' }).click(),
  },
  {
    name: 'register: errors',
    path: '/register',
    auth: false,
    act: (p) => p.getByRole('button', { name: 'Create Account' }).click(),
  },
  {
    name: 'login: wrong password',
    path: '/login',
    auth: false,
    act: async (p) => {
      await p.getByRole('textbox', { name: 'Username' }).fill('nobody');
      await p.getByRole('textbox', { name: 'Password' }).fill('wrongpass');
      await p.getByRole('button', { name: 'Log in' }).click();
    },
  },
  {
    name: 'tasting-board: delete dialog',
    path: '/tastings',
    auth: true,
    act: (p) =>
      p
        .getByRole('button', { name: /^Delete your review/ })
        .first()
        .click(),
  },
  {
    name: 'my reviews: delete dialog',
    path: '/my-reviews',
    auth: true,
    act: (p) =>
      p
        .getByRole('button', { name: /^Delete your review/ })
        .first()
        .click(),
  },
  {
    name: 'review editor',
    path: '/tastings/new',
    auth: true,
    act: (p) => p.getByRole('button', { name: 'Publish review' }).click(),
  },
  {
    name: 'mobile menu open',
    path: '/',
    auth: true,
    viewport: 'mobile',
    act: (p) => p.getByRole('button', { name: 'Menu' }).click(),
  },
  {
    name: 'empty journal (new user)',
    path: '/brews',
    auth: 'new',
    act: async () => {},
  },
];

const browser = await launch();
let total = 0;
const rows = [];

async function audit(label, viewportName, path, auth, act) {
  const context = await browser.newContext({
    viewport: VIEWPORTS[viewportName],
    reducedMotion: 'reduce',
  });
  if (auth === true) await signInDemo(context);
  if (auth === 'new') {
    await context.addInitScript(() => {
      localStorage.setItem(
        'cuppa:v3:session',
        JSON.stringify({ id: 'user-new', username: 'newbie' }),
      );
      localStorage.setItem('cuppa:v3:brews:user-new', '[]');
    });
  }
  const page = await context.newPage();
  await page.goto(BASE_URL + path, { waitUntil: 'networkidle' });
  if (act) {
    await act(page);
    await page.waitForTimeout(300);
  }
  const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  const count = results.violations.reduce((n, v) => n + v.nodes.length, 0);
  total += results.violations.length;
  rows.push({
    page: label,
    viewport: viewportName,
    violations: results.violations.length,
    nodes: count,
  });
  for (const v of results.violations) {
    console.log(`\n✖ [${label} @ ${viewportName}] ${v.id} (${v.impact}): ${v.help}`);
    v.nodes
      .slice(0, 5)
      .forEach((n) =>
        console.log('   ', n.target.join(' '), '\n     ', n.failureSummary?.split('\n')[1]),
      );
  }
  await context.close();
}

for (const vp of ['desktop', 'mobile']) {
  for (const route of ROUTES) await audit(route.name, vp, route.path, route.auth);
}
for (const state of STATES)
  await audit(state.name, state.viewport ?? 'desktop', state.path, state.auth, state.act);

await browser.close();
console.table(rows);
console.log(total === 0 ? '\n✓ No axe violations found.' : `\n✖ ${total} violation types found.`);
process.exit(total === 0 ? 0 : 1);
