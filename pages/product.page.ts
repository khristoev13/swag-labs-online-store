import type { Locator, Page } from '@playwright/test';

/** Details of a single product. */
export class ProductPage {
  readonly name: Locator;
  readonly description: Locator;
  readonly price: Locator;

  constructor(page: Page) {
    // The catalogue uses the same test IDs, so scope to the details block. It has no test ID, and
    // without the scope the locators match the whole catalogue while this page is still rendering.
    const details = page.locator('.inventory_details');
    this.name = details.getByTestId('inventory-item-name');
    this.description = details.getByTestId('inventory-item-desc');
    this.price = details.getByTestId('inventory-item-price');
  }

  /** Path relative to `baseURL`. */
  url(productId: number): string {
    return `/inventory-item.html?id=${productId}`;
  }
}
