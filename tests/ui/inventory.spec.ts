import { test, expect } from '../../src/fixtures';

// saucedemo's fixed catalogue (6 products), cheapest first.
const PRICES_LOW_TO_HIGH = ['$7.99', '$9.99', '$15.99', '$15.99', '$29.99', '$49.99'];

test.describe('Inventory', { tag: '@ui' }, () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
  });

  test('INV-UI-001 shows the product list', { tag: '@smoke' }, async ({ inventoryPage }) => {
    await expect(inventoryPage.items).toHaveCount(6);
  });

  test('INV-UI-002 sorts products by price low to high', { tag: '@regression' }, async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi');

    // Web-first assertion: retries until all six prices are rendered in this exact order,
    // so an empty or unsorted list can no longer pass.
    await expect(inventoryPage.itemPrices).toHaveText(PRICES_LOW_TO_HIGH);
  });

  test('INV-UI-003 sorts products by price high to low', { tag: '@regression' }, async ({ inventoryPage }) => {
    await inventoryPage.sortBy('hilo');

    await expect(inventoryPage.itemPrices).toHaveText([...PRICES_LOW_TO_HIGH].reverse());
  });

  test('INV-UI-004 updates cart badge when adding products', { tag: '@regression' }, async ({ inventoryPage }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await expect(inventoryPage.cartBadge).toHaveText('2');
  });
});
