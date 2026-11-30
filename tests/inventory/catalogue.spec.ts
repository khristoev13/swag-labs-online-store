import { expect, test } from "../../fixtures/fixtures.helpers";
import {
  formatPrice,
  pricesInNameOrder,
  sortedNames,
} from "../../helpers/products";
import { PRODUCT_NOT_FOUND } from "../../test-data/messages";
import { ALL_PRODUCTS, PRODUCTS } from "../../test-data/products";

test.describe("Catalogue", () => {
  test.beforeEach(async ({ page, inventoryPage }) => {
    await page.goto(inventoryPage.url, { waitUntil: "load" });
  });

  // ! Bug: misprint in the product name - "Onesie" instead of "One-size"
  // TODO: Remove `.fail()` annotation after the bug is fixed
  test.fail(
    "verify that all products are listed with prices, A to Z by default",
    { tag: "@smoke" },
    async ({ inventoryPage }) => {
      await test.step("verify all product names and prices", async () => {
        await expect(inventoryPage.itemNames).toHaveText(
          sortedNames(ALL_PRODUCTS, "asc"),
        );
        await expect(inventoryPage.itemPrices).toHaveText(
          pricesInNameOrder(ALL_PRODUCTS),
        );
      });
    },
  );

  test("verify that product details open from the catalogue", async ({
    page,
    inventoryPage,
    productPage,
  }) => {
    await test.step("open the product from the catalogue", async () => {
      await inventoryPage.productLink(PRODUCTS.backpack.name).click();

      await expect(page).toHaveURL(productPage.url(PRODUCTS.backpack.id));
    });

    await test.step("verify the product details", async () => {
      await expect(productPage.name).toHaveText(PRODUCTS.backpack.name);
      await expect(productPage.price).toHaveText(
        formatPrice(PRODUCTS.backpack.price),
      );
      await expect(productPage.description).not.toBeEmpty();
    });
  });

  test('verify that the ID after the last product shows "not found"', async ({
    page,
    productPage,
  }) => {
    await test.step("verify the last existing ID opens its product", async () => {
      await page.goto(productPage.url(PRODUCTS.fleeceJacket.id), {
        waitUntil: "load",
      });

      await expect(productPage.name).toHaveText(PRODUCTS.fleeceJacket.name);
    });

    await test.step("verify the next ID has no product", async () => {
      await page.goto(productPage.url(PRODUCTS.fleeceJacket.id + 1), {
        waitUntil: "load",
      });

      await expect(productPage.name).toHaveText(PRODUCT_NOT_FOUND);
    });
  });
});
