import { type Locator, type Page } from '@playwright/test';

/**
 * Shared behaviour for all page objects.
 * Keep it small – only things that truly belong to every page.
 */
export abstract class BasePage {
  /** Relative path of the page, resolved against baseURL. */
  protected abstract readonly path: string;

  constructor(protected readonly page: Page) {}

  async goto(): Promise<void> {
    await this.page.goto(this.path);
  }

  protected byTestId(id: string): Locator {
    return this.page.getByTestId(id);
  }
}
