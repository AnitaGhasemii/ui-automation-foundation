import { Page, Locator } from '@playwright/test';

export class RegisterPage {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // از Codegen: getByTitle('My Account')
  get accountLink(): Locator {
    return this.page.getByTitle('My Account');
  }

  // از Codegen: getByRole('link', { name: ' Register' })
  get registerLink(): Locator {
    return this.page.getByRole('link', { name: /register/i });
  }

  // از Codegen: getByRole('textbox', { name: 'First Name*' })
  get firstNameInput(): Locator {
    return this.page.getByRole('textbox', { name: 'First Name*' });
  }

  // از Codegen: getByRole('textbox', { name: 'Last Name*' })
  get lastNameInput(): Locator {
    return this.page.getByRole('textbox', { name: 'Last Name*' });
  }

  // از Codegen: getByRole('textbox', { name: 'E-Mail*' })
  get emailInput(): Locator {
    return this.page.getByRole('textbox', { name: 'E-Mail*' });
  }

  // از Codegen: getByRole('textbox', { name: 'Password*' })
  get passwordInput(): Locator {
    return this.page.getByRole('textbox', { name: 'Password*' });
  }

  // از Codegen: locator('input[name="agree"]')
  get agreeCheckbox(): Locator {
    return this.page.locator('input[name="agree"]');
  }

  // از Codegen: getByRole('button', { name: 'Continue' })
  get continueButton(): Locator {
    return this.page.getByRole('button', { name: 'Continue' });
  }

  async openRegister(): Promise<void> {
    await this.accountLink.waitFor({ state: 'visible' });
    await this.accountLink.click();

    await this.registerLink.waitFor({ state: 'visible' });
    await this.registerLink.click();
  }

  async fillForm(
    firstName: string,
    lastName: string,
    email: string,
    password: string,
  ): Promise<void> {
    await this.firstNameInput.waitFor({ state: 'visible' });
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
  }

  async agreeAndContinue(): Promise<void> {
    await this.agreeCheckbox.check();
    await this.continueButton.click();
  }
}
