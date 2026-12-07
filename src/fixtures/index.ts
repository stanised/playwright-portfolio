import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { BookingClient } from '../api/BookingClient';

type Fixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  bookingClient: BookingClient;
  /** Already authenticated client – ready for PUT/DELETE */
  authedBookingClient: BookingClient;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  inventoryPage: async ({ page }, use) => use(new InventoryPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),

  // Both clients delete the bookings they created after the test, also when the test fails.
  bookingClient: async ({ request }, use) => {
    const client = new BookingClient(request);
    await use(client);
    await client.cleanup();
  },
  authedBookingClient: async ({ request }, use) => {
    const client = new BookingClient(request);
    await client.authenticate();
    await use(client);
    await client.cleanup();
  },
});

export { expect } from '@playwright/test';
