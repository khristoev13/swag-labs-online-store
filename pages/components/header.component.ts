import type { Locator, Page } from '@playwright/test';
import type { DynamicCatalogView } from '../dynamic-catalog.page';

/** Header shared by every page behind the login. */
export class HeaderComponent {
  readonly title: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;
  private readonly openMenuButton: Locator;
  private readonly logoutLink: Locator;
  private readonly dynamicCatalogLink: Locator;

  constructor(private readonly page: Page) {
    this.title = page.getByTestId('title');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.openMenuButton = page.getByRole('button', { name: 'Open Menu' });
    this.logoutLink = page.getByTestId('logout-sidebar-link');
    this.dynamicCatalogLink = page.getByTestId('dynamic-catalog-sidebar-link');
  }

  async logout(): Promise<void> {
    await this.openMenuButton.click();
    await this.logoutLink.click();
  }

  /** Opens the side menu, expands "Dynamic Catalog" and picks the view. */
  async openDynamicCatalog(view: DynamicCatalogView): Promise<void> {
    await this.openMenuButton.click();
    await this.dynamicCatalogLink.click();
    await this.page.getByTestId(`dynamic-catalog-${view}-link`).click();
  }
}
