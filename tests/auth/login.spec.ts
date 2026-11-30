import { expect, test } from "../../fixtures/fixtures.helpers";
import { LOGIN_ERRORS } from "../../test-data/messages";
import { LOCKED_OUT_USER, STANDARD_USER } from "../../test-data/users";

test.use({ sessionUser: null });

test.describe("Login", () => {
  test.beforeEach(async ({ page, loginPage }) => {
    await page.goto(loginPage.url, { waitUntil: "load" });
  });

  test(
    "verify successful login with valid credentials (the Products' catalogue page is opened after login)",
    { tag: "@smoke" },
    async ({ page, loginPage, inventoryPage, header }) => {
      await test.step("log in and verify the Products' catalogue is displayed", async () => {
        await loginPage.login(STANDARD_USER.username, STANDARD_USER.password);

        await expect(page).toHaveURL(inventoryPage.url);
        await expect(header.title).toHaveText("Products");
      });
    },
  );

  test(
    "verify that wrong and locked out credentials are rejected",
    { tag: "@negative" },
    async ({ page, loginPage }) => {
      await test.step("verify a wrong password is rejected", async () => {
        await loginPage.login(STANDARD_USER.username, "wrong_password");

        await expect(loginPage.errorMessage).toContainText(
          LOGIN_ERRORS.invalidCredentials,
        );
      });

      await test.step("verify a locked out user is rejected", async () => {
        await loginPage.login(
          LOCKED_OUT_USER.username,
          LOCKED_OUT_USER.password,
        );

        await expect(loginPage.errorMessage).toContainText(
          LOGIN_ERRORS.lockedOut,
        );
        await expect(page).toHaveURL(loginPage.url);
      });
    },
  );

  test(
    "verify that both login fields are required",
    { tag: "@negative" },
    async ({ loginPage }) => {
      await test.step("verify an empty username is rejected", async () => {
        await loginPage.login("", STANDARD_USER.password);

        await expect(loginPage.errorMessage).toContainText(
          LOGIN_ERRORS.usernameRequired,
        );
      });

      await test.step("verify an empty password is rejected", async () => {
        await loginPage.login(STANDARD_USER.username, "");

        await expect(loginPage.errorMessage).toContainText(
          LOGIN_ERRORS.passwordRequired,
        );
      });
    },
  );
});
