import { type Booking } from '../api/schemas';

export type { Booking };

/** Test data factory – override only what the test cares about. Unique last name per call. */
export function buildBooking(overrides: Partial<Booking> = {}): Booking {
  return {
    firstname: 'Jana',
    lastname: `Test-${Date.now()}-${Math.floor(Math.random() * 1e6)}`,
    totalprice: 150,
    depositpaid: true,
    bookingdates: { checkin: '2027-01-10', checkout: '2027-01-14' },
    additionalneeds: 'Breakfast',
    ...overrides,
  };
}
