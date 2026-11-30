import { expect, test } from '../../fixtures/fixtures.helpers';
import { CUSTOMER } from '../../test-data/customers';
import { CHECKOUT_ERRORS, ORDER_CONFIRMATION } from '../../test-data/messages';
import { PRODUCTS } from '../../test-data/products';

test.use({ cartItemIds: [PRODUCTS.backpack.id, PRODUCTS.bikeLight.id] });

test.describe('Checkout', () => {
  test.beforeEach(async ({ page, cartPage }) => {
    await page.goto(cartPage.url, { waitUntil: 'load' });
  });

  test(
    'verify that an order is completed with the correct totals',
    { tag: '@smoke' },
    async ({
      page,
      header,
      cartPage,
      cartList,
      checkoutInformationPage,
      checkoutOverviewPage,
      checkoutCompletePage,
    }) => {
      await test.step('submit the customer details', async () => {
        await cartPage.checkoutButton.click();
        await checkoutInformationPage.submitDetails(CUSTOMER);

        await expect(page).toHaveURL(checkoutOverviewPage.url);
      });

      await test.step('verify the order summary', async () => {
        await expect(cartList.itemNames).toHaveText([
          PRODUCTS.backpack.name,
          PRODUCTS.bikeLight.name,
        ]);
        await expect(checkoutOverviewPage.subtotal).toHaveText('Item total: $39.98');
        await expect(checkoutOverviewPage.tax).toHaveText('Tax: $3.20');
        await expect(checkoutOverviewPage.total).toHaveText('Total: $43.18');
      });

      await test.step('finish the order and verify the confirmation', async () => {
        await checkoutOverviewPage.finishButton.click();

        await expect(page).toHaveURL(checkoutCompletePage.url);
        await expect(checkoutCompletePage.confirmationMessage).toHaveText(ORDER_CONFIRMATION);
        await expect(header.cartBadge).toBeHidden();
      });
    },
  );

  test(
    'verify that every customer detail is required',
    { tag: '@negative' },
    async ({ page, cartPage, checkoutInformationPage }) => {
      await test.step('verify an empty form asks for a first name', async () => {
        await cartPage.checkoutButton.click();
        await checkoutInformationPage.submitDetails({
          firstName: '',
          lastName: '',
          postalCode: '',
        });

        await expect(checkoutInformationPage.errorMessage).toHaveText(
          CHECKOUT_ERRORS.firstNameRequired,
        );
      });

      await test.step('verify a last name is required', async () => {
        await checkoutInformationPage.submitDetails({ ...CUSTOMER, lastName: '' });

        await expect(checkoutInformationPage.errorMessage).toHaveText(
          CHECKOUT_ERRORS.lastNameRequired,
        );
      });

      await test.step('verify a postal code is required', async () => {
        await checkoutInformationPage.submitDetails({ ...CUSTOMER, postalCode: '' });

        await expect(checkoutInformationPage.errorMessage).toHaveText(
          CHECKOUT_ERRORS.postalCodeRequired,
        );
        await expect(page).toHaveURL(checkoutInformationPage.url);
      });
    },
  );

  test('verify that cancelling on the overview keeps the cart', async ({
    page,
    header,
    cartPage,
    inventoryPage,
    checkoutInformationPage,
    checkoutOverviewPage,
  }) => {
    await test.step('go to the order overview', async () => {
      await cartPage.checkoutButton.click();
      await checkoutInformationPage.submitDetails(CUSTOMER);

      await expect(page).toHaveURL(checkoutOverviewPage.url);
    });

    await test.step('cancel and verify nothing was ordered', async () => {
      await checkoutOverviewPage.cancelButton.click();

      await expect(page).toHaveURL(inventoryPage.url);
      await expect(header.cartBadge).toHaveText('2');
    });
  });
});
