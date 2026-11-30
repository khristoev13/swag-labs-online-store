import { expect, test } from '../../fixtures/fixtures.helpers';
import { sortedNames, sortedPrices } from '../../helpers/products';
import { ALL_PRODUCTS } from '../../test-data/products';

test.describe('Sorting', () => {
  test.beforeEach(async ({ page, inventoryPage }) => {
    await page.goto(inventoryPage.url, { waitUntil: 'load' });
  });

  // ! Bug: misprint in the product name - "Onesie" instead of "One-size"
  // TODO: Remove `.fail()` annotation after the bug is fixed
  test.fail('verify that products are sorted by name, Z to A', async ({ inventoryPage }) => {
    await test.step('sort by name descending and verify the order', async () => {
      await inventoryPage.sortBy('za');

      await expect(inventoryPage.itemNames).toHaveText(sortedNames(ALL_PRODUCTS, 'desc'));
    });
  });

  test('verify that products are sorted by price, low to high', async ({ inventoryPage }) => {
    await test.step('sort by price ascending and verify the order', async () => {
      await inventoryPage.sortBy('lohi');

      await expect(inventoryPage.itemPrices).toHaveText(sortedPrices(ALL_PRODUCTS, 'asc'));
    });
  });

  test('verify that products are sorted by price, high to low', async ({ inventoryPage }) => {
    await test.step('sort by price descending and verify the order', async () => {
      await inventoryPage.sortBy('hilo');

      await expect(inventoryPage.itemPrices).toHaveText(sortedPrices(ALL_PRODUCTS, 'desc'));
    });
  });
});
