import { type APIRequestContext, type APIResponse } from '@playwright/test';
import { type Booking } from './schemas';

/**
 * Thin client for the restful-booker API.
 * Returns raw APIResponse so tests can assert on status codes, headers and body.
 * Remembers the bookings it created so the fixture can delete them after the test.
 */
export class BookingClient {
  private token?: string;
  private readonly created = new Set<number>();

  constructor(private readonly request: APIRequestContext) {}

  /** Raw login call, for negative authentication tests. */
  login(username: string, password: string): Promise<APIResponse> {
    return this.request.post('/auth', { data: { username, password } });
  }

  async authenticate(
    username = process.env.API_USERNAME ?? 'admin',
    password = process.env.API_PASSWORD ?? 'password123',
  ): Promise<string> {
    const body = await (await this.login(username, password)).json();
    if (!body.token) {
      throw new Error(`Authentication failed: ${JSON.stringify(body)}`);
    }
    this.token = body.token;
    return body.token;
  }

  async create(booking: Booking): Promise<APIResponse> {
    const response = await this.request.post('/booking', { data: booking });
    if (response.ok()) {
      const { bookingid } = await response.json();
      if (typeof bookingid === 'number') this.created.add(bookingid);
    }
    return response;
  }

  get(id: number): Promise<APIResponse> {
    return this.request.get(`/booking/${id}`);
  }

  update(id: number, booking: Booking): Promise<APIResponse> {
    return this.request.put(`/booking/${id}`, { data: booking, headers: this.authHeader() });
  }

  async delete(id: number): Promise<APIResponse> {
    const response = await this.request.delete(`/booking/${id}`, { headers: this.authHeader() });
    if (response.ok()) this.created.delete(id);
    return response;
  }

  /** Deletes every booking this client created and has not deleted yet (fixture teardown). */
  async cleanup(): Promise<void> {
    if (this.created.size === 0) return;
    if (!this.token) await this.authenticate();
    for (const id of [...this.created]) await this.delete(id);
  }

  private authHeader(): Record<string, string> {
    return this.token ? { Cookie: `token=${this.token}` } : {};
  }
}
