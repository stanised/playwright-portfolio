import { test, expect } from '../../src/fixtures';
import { buildBooking } from '../../src/data/bookings';
import { expectJson } from '../../src/api/assertions';
import { AuthFailureSchema, BookingSchema, CreateBookingResponseSchema } from '../../src/api/schemas';

test.describe('Booking API', { tag: '@api' }, () => {
  test('BKG-API-001 creates a booking that matches the contract and the sent data', { tag: ['@smoke'] }, async ({ bookingClient }) => {
    const booking = buildBooking();

    const created = await expectJson(await bookingClient.create(booking), 200, CreateBookingResponseSchema);
    expect(created.booking).toEqual(booking);

    const stored = await expectJson(await bookingClient.get(created.bookingid), 200, BookingSchema);
    expect(stored).toEqual(booking);
  });

  test('BKG-API-002 updates a booking with a valid token', { tag: ['@regression'] }, async ({ authedBookingClient }) => {
    const { bookingid } = await expectJson(await authedBookingClient.create(buildBooking()), 200, CreateBookingResponseSchema);
    const updated = buildBooking({ totalprice: 999, additionalneeds: 'Late checkout' });

    const body = await expectJson(await authedBookingClient.update(bookingid, updated), 200, BookingSchema);
    expect(body).toEqual(updated);

    // The update must be persisted, not only echoed back.
    const stored = await expectJson(await authedBookingClient.get(bookingid), 200, BookingSchema);
    expect(stored).toEqual(updated);
  });

  test('BKG-API-003 rejects an update without a token', { tag: ['@smoke'] }, async ({ bookingClient }) => {
    const original = buildBooking();
    const { bookingid } = await expectJson(await bookingClient.create(original), 200, CreateBookingResponseSchema);

    const response = await bookingClient.update(bookingid, buildBooking({ totalprice: 1 }));

    expect(response.status()).toBe(403);
    // the control must actually protect the data, not just answer 403
    expect(await expectJson(await bookingClient.get(bookingid), 200, BookingSchema)).toEqual(original);
  });

  test('BKG-API-004 deletes a booking', { tag: ['@regression'] }, async ({ authedBookingClient }) => {
    const { bookingid } = await expectJson(await authedBookingClient.create(buildBooking()), 200, CreateBookingResponseSchema);

    const deleteResponse = await authedBookingClient.delete(bookingid);
    expect(deleteResponse.status()).toBe(201); // restful-booker answers 201 Created on delete (documented quirk)

    expect((await authedBookingClient.get(bookingid)).status()).toBe(404);
  });

  test('BKG-API-005 returns 404 for an unknown booking id', { tag: ['@regression'] }, async ({ bookingClient }) => {
    const response = await bookingClient.get(2_000_000_000);

    expect(response.status()).toBe(404);
  });

  test('BKG-API-006 returns no token for wrong credentials', { tag: ['@regression'] }, async ({ bookingClient }) => {
    // restful-booker signals a failed login in the body with HTTP 200 (documented behaviour)
    const body = await expectJson(await bookingClient.login('admin', 'wrong-password'), 200, AuthFailureSchema);

    expect(body.reason).toBe('Bad credentials');
  });
});
