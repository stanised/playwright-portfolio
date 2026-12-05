import { type APIRequestContext, type APIResponse } from '@playwright/test';
import { type Booking } from '../data/bookings';

/**
 * Thin client for the restful-booker API.
 * Returns raw APIResponse so tests can assert on status codes, headers and body.
 */
export class BookingClient {
  private token?: string;

  constructor(private readonly request: APIRequestContext) {}

  async authenticate(
    username = process.env.API_USERNAME ?? 'admin',
    password = process.env.API_PASSWORD ?? 'password123',
  ): Promise<string> {
    const response = await this.request.post('/auth', { data: { username, password } });
    const body = await response.json();
    if (!body.token) {
      throw new Error(`Authentication failed: ${JSON.stringify(body)}`);
    }
    this.token = body.token;
    return body.token;
  }

  create(booking: Booking): Promise<APIResponse> {
    return this.request.post('/booking', { data: booking });
  }

  get(id: number): Promise<APIResponse> {
    return this.request.get(`/booking/${id}`);
  }

  update(id: number, booking: Booking): Promise<APIResponse> {
    return this.request.put(`/booking/${id}`, { data: booking, headers: this.authHeader() });
  }

  delete(id: number): Promise<APIResponse> {
    return this.request.delete(`/booking/${id}`, { headers: this.authHeader() });
  }

  private authHeader(): Record<string, string> {
    return this.token ? { Cookie: `token=${this.token}` } : {};
  }
}
