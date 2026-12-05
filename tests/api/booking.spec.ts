import { test, expect } from '../../src/fixtures';
import { buildBooking } from '../../src/data/bookings';

test.describe('Booking API', () => {
  test('creates a booking and returns it by id @smoke', async ({ bookingClient }) => {
    const booking = buildBooking();

    const createResponse = await bookingClient.create(booking);
    expect(createResponse.status()).toBe(200);
    const { bookingid } = await createResponse.json();
    expect(bookingid).toEqual(expect.any(Number));

    const getResponse = await bookingClient.get(bookingid);
    expect(getResponse.status()).toBe(200);
    expect(await getResponse.json()).toEqual(booking);
  });

  test('updates a booking with a valid token', async ({ authedBookingClient }) => {
    const { bookingid } = await (await authedBookingClient.create(buildBooking())).json();
    const updated = buildBooking({ totalprice: 999, additionalneeds: 'Late checkout' });

    const response = await authedBookingClient.update(bookingid, updated);

    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual(updated);
  });

  test('rejects update without a token', async ({ bookingClient }) => {
    const { bookingid } = await (await bookingClient.create(buildBooking())).json();

    const response = await bookingClient.update(bookingid, buildBooking());

    expect(response.status()).toBe(403);
  });

  test('deletes a booking', async ({ authedBookingClient }) => {
    const { bookingid } = await (await authedBookingClient.create(buildBooking())).json();

    const deleteResponse = await authedBookingClient.delete(bookingid);
    expect(deleteResponse.status()).toBe(201); // restful-booker returns 201 on delete

    const getResponse = await authedBookingClient.get(bookingid);
    expect(getResponse.status()).toBe(404);
  });
});
