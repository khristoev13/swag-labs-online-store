import type { Locator, Page } from '@playwright/test';

/** Values of the sort dropdown: name A-Z, name Z-A, price low-high, price high-low. */
export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

/** The product catalogue, which is the store's home page. */
export class InventoryPage {
  /** Path relative to `baseURL`. */
  readonly url = '/inventory.html';

  readonly itemNames: Locator;
  readonly itemPrices: Locator;
  private readonly items: Locator;
  private readonly sortDropdown: Locator;

  constructor(private readonly page: Page) {
    this.items = page.getByTestId('inventory-item');
    this.itemNames = page.getByTestId('inventory-item-name');
    this.itemPrices = page.getByTestId('inventory-item-price');
    this.sortDropdown = page.getByTestId('product-sort-container');
  }

  /** The product title, which opens the details page. */
  productLink(productName: string): Locator {
    return this.itemNames.filter({ hasText: productName });
  }

  addButton(productName: string): Locator {
    return this.item(productName).getByRole('button', { name: 'Add to cart' });
  }

  removeButton(productName: string): Locator {
    return this.item(productName).getByRole('button', { name: 'Remove' });
  }

  async addToCart(...productNames: string[]): Promise<void> {
    for (const productName of productNames) {
      await this.addButton(productName).click();
    }
  }

  async sortBy(option: SortOption): Promise<void> {
    await this.sortDropdown.selectOption(option);
  }

  private item(productName: string): Locator {
    return this.items.filter({ has: this.page.getByText(productName, { exact: true }) });
  }
}
