import { expect, type APIResponse } from '@playwright/test';
import { z } from 'zod';

/**
 * Contract assertion: exact status, JSON content type and a body that matches the zod schema.
 * Returns the parsed, typed body so tests can assert on business values next.
 */
export async function expectJson<T extends z.ZodType>(response: APIResponse, status: number, schema: T): Promise<z.infer<T>> {
  expect(response.status(), `${response.url()}: unexpected status`).toBe(status);
  expect(response.headers()['content-type'] ?? '', 'content type').toMatch(/application\/json/);
  const parsed = schema.safeParse(await response.json());
  expect(parsed.success, parsed.success ? '' : `Response does not match the contract:\n${z.prettifyError(parsed.error)}`).toBe(true);
  return parsed.data as z.infer<T>;
}
