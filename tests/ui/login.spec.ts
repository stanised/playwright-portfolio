import { test, expect } from '../../src/fixtures';
import { users, password } from '../../src/data/users';

// Login tests must start without the stored session
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('standard user can log in @smoke', async ({ loginPage, inventoryPage, page }) => {
    await loginPage.login(users.standard, password);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.title).toHaveText('Products');
  });

  test('locked out user sees an error', async ({ loginPage }) => {
    await loginPage.login(users.lockedOut, password);

    await expect(loginPage.errorMessage).toContainText('locked out');
  });

  const invalidCases = [
    { name: 'empty username', username: '', pwd: password, error: 'Username is required' },
    { name: 'empty password', username: users.standard, pwd: '', error: 'Password is required' },
    { name: 'wrong password', username: users.standard, pwd: 'wrong', error: 'do not match' },
  ];

  for (const { name, username, pwd, error } of invalidCases) {
    test(`shows validation error for ${name}`, async ({ loginPage }) => {
      await loginPage.login(username, pwd);

      await expect(loginPage.errorMessage).toContainText(error);
    });
  }
});
