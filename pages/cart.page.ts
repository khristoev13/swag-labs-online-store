import type { Locator, Page } from '@playwright/test';

export class CartPage {
  /** Path relative to `baseURL`. */
  readonly url = '/cart.html';

  readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.checkoutButton = page.getByTestId('checkout');
  }
}
