import { z } from 'zod';

/** Contract of restful-booker, written from its public API documentation. */
const isoDate = z.iso.date();

export const BookingSchema = z.strictObject({
  firstname: z.string().min(1),
  lastname: z.string().min(1),
  totalprice: z.number().int().nonnegative(),
  depositpaid: z.boolean(),
  bookingdates: z.strictObject({ checkin: isoDate, checkout: isoDate }),
  additionalneeds: z.string().optional(),
});

export const CreateBookingResponseSchema = z.strictObject({
  bookingid: z.number().int().positive(),
  booking: BookingSchema,
});

export const AuthSuccessSchema = z.strictObject({ token: z.string().min(10) });
export const AuthFailureSchema = z.strictObject({ reason: z.string() });

export type Booking = z.infer<typeof BookingSchema>;
