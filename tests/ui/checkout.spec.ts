import { test, expect } from '../../src/fixtures';
import { defaultCustomer } from '../../src/data/customers';

test.describe('Checkout', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();
  });

  test('user can complete an order @smoke', async ({ cartPage, checkoutPage }) => {
    await expect(cartPage.items).toHaveCount(1);
    await cartPage.checkout();

    await checkoutPage.fillCustomer(defaultCustomer);
    await checkoutPage.finish();

    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });

  test('requires postal code', async ({ cartPage, checkoutPage }) => {
    await cartPage.checkout();

    await checkoutPage.fillCustomer({ ...defaultCustomer, postalCode: '' });

    await expect(checkoutPage.errorMessage).toContainText('Postal Code is required');
  });
});
