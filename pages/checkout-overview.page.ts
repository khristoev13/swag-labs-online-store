import type { Locator, Page } from '@playwright/test';

/** Checkout step two: the order summary. */
export class CheckoutOverviewPage {
  /** Path relative to `baseURL`. */
  readonly url = '/checkout-step-two.html';

  readonly subtotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;
  readonly finishButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    this.subtotal = page.getByTestId('subtotal-label');
    this.tax = page.getByTestId('tax-label');
    this.total = page.getByTestId('total-label');
    this.finishButton = page.getByTestId('finish');
    this.cancelButton = page.getByTestId('cancel');
  }
}
