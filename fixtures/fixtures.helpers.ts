import { test as base } from '@playwright/test';
import { env } from '../config/env';
import { buildStorageState } from '../helpers/storage-state';
import { CartPage } from '../pages/cart.page';
import { CheckoutCompletePage } from '../pages/checkout-complete.page';
import { CheckoutInformationPage } from '../pages/checkout-information.page';
import { CheckoutOverviewPage } from '../pages/checkout-overview.page';
import { CartListComponent } from '../pages/components/cart-list.component';
import { HeaderComponent } from '../pages/components/header.component';
import { DynamicCatalogPage } from '../pages/dynamic-catalog.page';
import { InventoryPage } from '../pages/inventory.page';
import { LoginPage } from '../pages/login.page';
import { ProductPage } from '../pages/product.page';
import { STANDARD_USER } from '../test-data/users';

/** Starting state a spec can change with `test.use()`. */
interface StateOptions {
  /** User the browser starts logged in as. `null` starts logged out. */
  sessionUser: string | null;
  /**
   * IDs of the products already in the cart when the test starts.
   * Keep these as numbers: Playwright reads an array with an object second as `[value, options]`.
   */
  cartItemIds: readonly number[];
}

interface PageFixtures {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  productPage: ProductPage;
  cartPage: CartPage;
  checkoutInformationPage: CheckoutInformationPage;
  checkoutOverviewPage: CheckoutOverviewPage;
  checkoutCompletePage: CheckoutCompletePage;
  dynamicCatalogPage: DynamicCatalogPage;
}

interface ElementFixtures {
  header: HeaderComponent;
  cartList: CartListComponent;
}

export const test = base.extend<StateOptions & PageFixtures & ElementFixtures>({
  sessionUser: [STANDARD_USER.username, { option: true }],
  cartItemIds: [[], { option: true }],

  // Replaces the built-in fixture, so every test starts in the requested state without UI steps.
  storageState: async ({ baseURL, sessionUser, cartItemIds }, use) => {
    await use(buildStorageState({ baseURL: baseURL ?? env.baseUrl, sessionUser, cartItemIds }));
  },

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },

  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  checkoutInformationPage: async ({ page }, use) => {
    await use(new CheckoutInformationPage(page));
  },

  checkoutOverviewPage: async ({ page }, use) => {
    await use(new CheckoutOverviewPage(page));
  },

  checkoutCompletePage: async ({ page }, use) => {
    await use(new CheckoutCompletePage(page));
  },

  dynamicCatalogPage: async ({ page }, use) => {
    await use(new DynamicCatalogPage(page));
  },

  header: async ({ page }, use) => {
    await use(new HeaderComponent(page));
  },

  cartList: async ({ page }, use) => {
    await use(new CartListComponent(page));
  },
});

export { expect } from '@playwright/test';
