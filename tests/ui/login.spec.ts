import { test, expect } from '../../src/fixtures';
import { users, password } from '../../src/data/users';

// Login tests must start without the stored session
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Login', { tag: '@ui' }, () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('LOGIN-UI-001 standard user can log in', { tag: '@smoke' }, async ({ loginPage, inventoryPage, page }) => {
    await loginPage.login(users.standard, password);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.title).toHaveText('Products');
  });

  test('LOGIN-UI-002 locked out user sees an error', { tag: '@regression' }, async ({ loginPage }) => {
    await loginPage.login(users.lockedOut, password);

    await expect(loginPage.errorMessage).toContainText('locked out');
  });

  const invalidCases = [
    { id: 'LOGIN-UI-003', name: 'empty username', username: '', pwd: password, error: 'Username is required' },
    { id: 'LOGIN-UI-004', name: 'empty password', username: users.standard, pwd: '', error: 'Password is required' },
    { id: 'LOGIN-UI-005', name: 'wrong password', username: users.standard, pwd: 'wrong', error: 'do not match' },
  ];

  for (const { id, name, username, pwd, error } of invalidCases) {
    test(`${id} shows validation error for ${name}`, { tag: '@regression' }, async ({ loginPage }) => {
      await loginPage.login(username, pwd);

      await expect(loginPage.errorMessage).toContainText(error);
    });
  }
});
