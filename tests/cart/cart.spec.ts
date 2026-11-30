import { expect, test } from "../../fixtures/fixtures.helpers";
import { formatPrice } from "../../helpers/products";
import { PRODUCTS } from "../../test-data/products";

test.describe("Shopping cart", () => {
  test.beforeEach(async ({ page, inventoryPage }) => {
    await page.goto(inventoryPage.url, { waitUntil: "load" });
  });

  test(
    "verify that products added from the catalogue are listed in the cart",
    { tag: "@smoke" },
    async ({ page, inventoryPage, header, cartPage, cartList }) => {
      await test.step("add two products from the catalogue", async () => {
        await inventoryPage.addToCart(
          PRODUCTS.backpack.name,
          PRODUCTS.bikeLight.name,
        );

        await expect(header.cartBadge).toHaveText("2");
      });

      await test.step("open the cart and verify its contents", async () => {
        await header.cartLink.click();

        await expect(page).toHaveURL(cartPage.url);
        await expect(cartList.itemNames).toHaveText([
          PRODUCTS.backpack.name,
          PRODUCTS.bikeLight.name,
        ]);
        await expect(cartList.itemPrices).toHaveText([
          formatPrice(PRODUCTS.backpack.price),
          formatPrice(PRODUCTS.bikeLight.price),
        ]);
        await expect(cartList.itemQuantities).toHaveText(["1", "1"]);
      });
    },
  );

  test.describe("with products already added", () => {
    test.use({ cartItemIds: [PRODUCTS.backpack.id, PRODUCTS.bikeLight.id] });

    test("verify that a product can be removed from the cart in the catalogue", async ({
      inventoryPage,
      header,
    }) => {
      await test.step("remove one product", async () => {
        await inventoryPage.removeButton(PRODUCTS.backpack.name).click();

        await expect(header.cartBadge).toHaveText("1");
      });

      await test.step("verify only that product can be added again", async () => {
        await expect(
          inventoryPage.addButton(PRODUCTS.backpack.name),
        ).toBeVisible();
        await expect(
          inventoryPage.removeButton(PRODUCTS.bikeLight.name),
        ).toBeVisible();
      });
    });

    test("verify that the cart is empty after the last product is removed", async ({
      page,
      header,
      cartPage,
      cartList,
    }) => {
      await test.step("remove one of two products in the cart", async () => {
        await page.goto(cartPage.url, { waitUntil: "load" });
        await cartList.removeButton(PRODUCTS.backpack.name).click();

        await expect(cartList.itemNames).toHaveText([PRODUCTS.bikeLight.name]);
        await expect(header.cartBadge).toHaveText("1");
      });

      await test.step("remove the last product", async () => {
        await cartList.removeButton(PRODUCTS.bikeLight.name).click();

        await expect(cartList.itemNames).toHaveCount(0);
        await expect(header.cartBadge).toBeHidden();
      });
    });
  });
});
