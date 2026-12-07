import { test, expect } from '../../src/fixtures';
import { defaultCustomer } from '../../src/data/customers';

test.describe('Checkout', { tag: '@ui' }, () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();
  });

  test('CHK-UI-001 user can complete an order', { tag: '@smoke' }, async ({ cartPage, checkoutPage }) => {
    await expect(cartPage.items).toHaveCount(1);
    await cartPage.checkout();

    await checkoutPage.fillCustomer(defaultCustomer);
    await checkoutPage.finish();

    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });

  test('CHK-UI-002 requires postal code', { tag: '@regression' }, async ({ cartPage, checkoutPage }) => {
    await cartPage.checkout();

    await checkoutPage.fillCustomer({ ...defaultCustomer, postalCode: '' });

    await expect(checkoutPage.errorMessage).toContainText('Postal Code is required');
  });
});
