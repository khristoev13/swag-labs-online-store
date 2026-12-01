/*
## TC-01: Verify that an animated spinner is displayed while the catalog loads after switching the Dynamic Catalog view from Lazy Load to Spinner

**Preconditions:**

- The standard user is logged in
- The "Dynamic Catalog - Lazy Load" page is open (`/dynamic-catalog-lazy-load.html`)

**Steps:**

1. Click the burger menu button in the top left corner
2. Expand the "Dynamic Catalog" dropdown
3. Select the "Spinner" option

**Expected result:**

- The "Dynamic Catalog - Spinner" page opens (`/dynamic-catalog-spinner.html`)
- An animated spinner is displayed in place of the products, indicating that the catalog is loading
- When loading finishes, the spinner disappears and all products are displayed
*/

import { expect, test } from '../../fixtures/fixtures.helpers';
import { productNames } from '../../helpers/products';
import { ALL_PRODUCTS } from '../../test-data/products';

test.describe('Dynamic catalog', () => {
  test.beforeEach(async ({ page, dynamicCatalogPage }) => {
    await page.goto(dynamicCatalogPage.url('lazy-load'), { waitUntil: 'load' });
  });

  test.only('verify that an animated spinner is displayed while the catalog loads after switching from Lazy Load to Spinner', async ({
    page,
    header,
    dynamicCatalogPage,
  }) => {
    await test.step('switch the view from Lazy Load to Spinner', async () => {
      await expect(header.title).toHaveText('Dynamic Catalog - Lazy Load');

      await header.openDynamicCatalog('spinner');

      await expect(page).toHaveURL(dynamicCatalogPage.url('spinner'));
      await expect(header.title).toHaveText('Dynamic Catalog - Spinner');
    });

    await test.step('verify the animated spinner is displayed instead of the products', async () => {
      await expect(dynamicCatalogPage.spinner).toBeVisible();
      await expect(dynamicCatalogPage.spinner).toHaveRole('status');
      await expect(dynamicCatalogPage.spinner).toHaveAccessibleName('Loading');
      await expect(dynamicCatalogPage.spinner).not.toHaveCSS('animation-name', 'none');
      await expect(dynamicCatalogPage.spinnerItemNames).toHaveCount(0);
    });

    await test.step('verify the spinner disappears and the products are displayed', async () => {
      await expect(dynamicCatalogPage.spinner).toBeHidden();
      await expect(dynamicCatalogPage.spinnerItemNames).toHaveText(productNames(ALL_PRODUCTS));
    });
  });
});
