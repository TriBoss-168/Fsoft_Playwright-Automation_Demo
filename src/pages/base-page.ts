import { expect } from '@playwright/test';
import type { Page } from '@playwright/test';

export class BasePage {
  protected page: Page;
  constructor(page: Page) {
    this.page = page;
  }
}

export { expect };
