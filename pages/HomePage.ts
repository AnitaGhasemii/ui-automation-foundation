import { Page, Locator } from '@playwright/test';

export class HomePage {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // --- Locatorها به شکل getter ---
  get searchInput(): Locator {
    return this.page.getByRole('textbox', { name: 'Search For Products' });
  }

  get searchButton(): Locator {
    return this.page.getByRole('button', { name: /search/i });
  }

  get featuredProducts(): Locator {
    return this.page.locator('.featured-products, [class*="featured" i], section:has(h2:has-text("Featured"))').first();
  }

  get cartBadge(): Locator {
    return this.page.locator('a[href*="cart" i]').first();
  }
  get pageTitle(): Promise<string> {
  return this.page.title();
}


  // --- متدهای عملیاتی ---
  async navigate(): Promise<void> {
    await this.page.goto('/');
  }

  async searchProduct(name: string): Promise<void> {
    await this.searchInput.waitFor({ state: 'visible' });
    await this.searchInput.fill(name);
    await this.searchButton.click();
  }

  /** متن بخش محصولات ویژه را برمی‌گرداند (بدون expect) */
  async getFeaturedProductsText(): Promise<string> {
    await this.featuredProducts.waitFor({ state: 'visible' });
    return (await this.featuredProducts.textContent()) ?? '';
  }

  async getFeaturedProductNames(): Promise<string[]> {
    await this.featuredProducts.waitFor({ state: 'visible' });
    const items = await this.featuredProducts.locator('a').allTextContents();
    return items.map(t => t.trim()).filter(Boolean);
  }
}
