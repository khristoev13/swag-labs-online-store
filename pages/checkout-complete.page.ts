import type { Locator, Page } from '@playwright/test';

/** Order confirmation. */
export class CheckoutCompletePage {
  /** Path relative to `baseURL`. */
  readonly url = '/checkout-complete.html';

  readonly confirmationMessage: Locator;

  constructor(page: Page) {
    this.confirmationMessage = page.getByTestId('complete-header');
  }
}
