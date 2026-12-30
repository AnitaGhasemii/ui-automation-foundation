import { Page, Locator } from '@playwright/test';

export class LoginPage {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // لینک My Account بالای صفحه؛ از Codegen: getByTitle('My Account')
  get accountLink(): Locator {
    return this.page.getByTitle('My Account');
  }

  // از Codegen: getByRole('textbox', { name: 'E-Mail Address' })
  get emailInput(): Locator {
    return this.page.getByRole('textbox', { name: 'E-Mail Address' });
  }

  // از Codegen: getByRole('textbox', { name: 'Password' })
  get passwordInput(): Locator {
    return this.page.getByRole('textbox', { name: 'Password' });
  }

  // از Codegen: getByRole('button', { name: 'Login' })
  get loginButton(): Locator {
    return this.page.getByRole('button', { name: 'Login' });
  }

  get pageBody(): Locator {
    return this.page.locator('body');
  }
  get loginMenuLink(): Locator {
  return this.page.getByRole('link', { name: 'Login' }).first();
}
get errorMessage(): Locator {
  return this.page.locator('.alert-danger');
}

get logoutLink(): Locator {
  return this.page.getByRole('link', { name: /logout/i });
}

get myAccountHeading(): Locator {
  return this.page.getByRole('heading', { name: /my account/i }).first();
}


async openLogin(): Promise<void> {
  await this.accountLink.waitFor({ state: 'visible' });
  await this.accountLink.click();

  await this.loginMenuLink.waitFor({ state: 'visible' });
  await this.loginMenuLink.click();
}

  async login(email: string, password: string): Promise<void> {
    await this.emailInput.waitFor({ state: 'visible' });
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async getPageText(): Promise<string> {
    await this.pageBody.waitFor({ state: 'visible' });
    return (await this.pageBody.textContent()) ?? '';
  }
  async logout(): Promise<void> {
  await this.logoutLink.waitFor({ state: 'visible' });
  await this.logoutLink.click();
}

}
