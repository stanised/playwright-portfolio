import AxeBuilder from '@axe-core/playwright';
import { type Page } from '@playwright/test';
import { test, expect } from '../../src/fixtures';
import baseline from './a11y/baseline.json';

const WCAG = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'];

/**
 * saucedemo is a third-party demo we cannot fix, so the test guards against NEW violations:
 * known ones are recorded per page in a11y/baseline.json, everything else fails the test.
 * The full axe report is attached to the test result.
 */
async function expectNoNewViolations(page: Page, known: string[]): Promise<void> {
  const results = await new AxeBuilder({ page }).withTags(WCAG).analyze();
  await test.info().attach('axe-results.json', { body: JSON.stringify(results.violations, null, 2), contentType: 'application/json' });

  const fresh = results.violations
    .filter((v) => !known.includes(v.id))
    .map((v) => `${v.id} (${v.impact}): ${v.help} – ${v.nodes.length} element(s)`);
  expect(fresh, 'New accessibility violations (see the attached axe-results.json)').toEqual([]);
}

test.describe('Accessibility', { tag: ['@ui', '@a11y', '@regression'] }, () => {
  test.describe('logged out', () => {
    test.use({ storageState: { cookies: [], origins: [] } });

    test('A11Y-UI-001 login page has no new WCAG violations', async ({ loginPage, page }) => {
      await loginPage.goto();
      await expect(loginPage.loginButton).toBeVisible();

      await expectNoNewViolations(page, baseline.login);
    });
  });

  test('A11Y-UI-002 product list has no new WCAG violations', async ({ inventoryPage, page }) => {
    await inventoryPage.goto();
    await expect(inventoryPage.items.first()).toBeVisible();

    await expectNoNewViolations(page, baseline.inventory);
  });
});
