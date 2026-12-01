import type { Locator, Page } from '@playwright/test';

/** Views listed under "Dynamic Catalog" in the side menu. */
export type DynamicCatalogView = 'lazy-load' | 'spinner' | 'slider';

/** The catalogue shown in one of the dynamic views. */
export class DynamicCatalogPage {
  /** Spinner view: the loading indicator shown before the products. */
  readonly spinner: Locator;
  /** Spinner view: product names, shown once loading is done. */
  readonly spinnerItemNames: Locator;

  constructor(page: Page) {
    this.spinner = page.getByTestId('dynamic-catalog-spinner');
    this.spinnerItemNames = page
      .getByTestId('dynamic-catalog-spinner-grid')
      .getByTestId(/^spinner-item-\d+-name$/);
  }

  /** Path relative to `baseURL`. */
  url(view: DynamicCatalogView): string {
    return `/dynamic-catalog-${view}.html`;
  }
}
