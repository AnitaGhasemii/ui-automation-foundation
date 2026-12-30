import { Page, Locator } from '@playwright/test';

export class ProductPage {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // --- Locatorها ---
  get addToCartButton(): Locator {
    return this.page.getByRole('button', { name: 'Add to Cart' });
  }

  get productTitle(): Locator {
    return this.page.getByRole('heading').first();
  }

  // --- متدها ---
  async addToCart(): Promise<void> {
    await this.addToCartButton.waitFor({ state: 'visible' });
    await this.addToCartButton.click();
  }

  async getProductTitleText(): Promise<string> {
    await this.productTitle.waitFor({ state: 'visible' });
    return (await this.productTitle.textContent()) ?? '';
  }
    async openFirstProduct(): Promise<void> {
    await this.page.locator('#mz-product-grid-image-43').waitFor({ state: 'visible' });
    await this.page.locator('#mz-product-grid-image-43').click();
  }

}
