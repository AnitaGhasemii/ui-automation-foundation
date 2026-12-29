import { Page, Locator } from '@playwright/test';

export class CartPage {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // لینک سبد خرید بالای صفحه؛ آیکون است و اسم متنی ندارد
  get cartLink(): Locator {
    return this.page.locator('a[href*="cart" i]').first();
  }

  // از Codegen: getByRole('link', { name: 'Checkout' })
  get checkoutLink(): Locator {
    return this.page.getByRole('link', { name: 'Checkout' });
  }

  get pageBody(): Locator {
    return this.page.locator('body');
  }

  async openCart(): Promise<void> {
    await this.cartLink.waitFor({ state: 'visible' });
    await this.cartLink.click();
  }

  async goToCheckout(): Promise<void> {
    await this.checkoutLink.waitFor({ state: 'visible' });
    await this.checkoutLink.click();
  }

  async getCartText(): Promise<string> {
    await this.pageBody.waitFor({ state: 'visible' });
    return (await this.pageBody.textContent()) ?? '';
  }
}
