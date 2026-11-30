import { expect, test } from '../../fixtures/fixtures.helpers';
import { LOGIN_ERRORS } from '../../test-data/messages';

test.describe('Logout', () => {
  test.beforeEach(async ({ page, inventoryPage }) => {
    await page.goto(inventoryPage.url, { waitUntil: 'load' });
  });

  test('verify that logout ends the session and blocks the catalogue', async ({
    page,
    context,
    header,
    loginPage,
    inventoryPage,
  }) => {
    await test.step('log out and verify the session is cleared', async () => {
      await header.logout();

      await expect(page).toHaveURL(loginPage.url);
      await expect.poll(() => context.cookies()).toEqual([]);
    });

    await test.step('verify the catalogue cannot be opened directly', async () => {
      await page.goto(inventoryPage.url, { waitUntil: 'load' });

      await expect(loginPage.loginButton).toBeVisible();
      await expect(loginPage.errorMessage).toContainText(
        LOGIN_ERRORS.loginRequired(inventoryPage.url),
      );
    });
  });
});
