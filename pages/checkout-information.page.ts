import type { Locator, Page } from '@playwright/test';
import type { Customer } from '../test-data/customers';

/** Checkout step one: the customer's details. */
export class CheckoutInformationPage {
  /** Path relative to `baseURL`. */
  readonly url = '/checkout-step-one.html';

  readonly errorMessage: Locator;
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly postalCodeInput: Locator;
  private readonly continueButton: Locator;

  constructor(page: Page) {
    this.errorMessage = page.getByTestId('error');
    this.firstNameInput = page.getByTestId('firstName');
    this.lastNameInput = page.getByTestId('lastName');
    this.postalCodeInput = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
  }

  async submitDetails({ firstName, lastName, postalCode }: Customer): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
    await this.continueButton.click();
  }
}
