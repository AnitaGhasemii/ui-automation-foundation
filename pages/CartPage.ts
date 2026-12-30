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

  get quantityInput(): Locator {
  return this.page.locator('input[name^="quantity"]').first();
}

get updateButton(): Locator {
  return this.page.getByRole('button', { name: 'Update' });
}

get subTotal(): Locator {
  return this.page.locator('text=/Sub-Total/i').locator('..');
}

  get checkoutLink(): Locator {
    return this.page.getByRole('link', { name: 'Checkout' });
  }

  get pageBody(): Locator {
    return this.page.locator('body');
  }
 get removeButton(): Locator {
  return this.page.getByRole('link', { name: 'Remove' }).first();
}


get emptyMessage(): Locator {
  return this.page.locator('text=/shopping cart is empty/i');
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
  async updateQuantity(qty: number): Promise<void> {
  await this.quantityInput.waitFor({ state: 'visible' });
  await this.quantityInput.fill(String(qty));
  await this.updateButton.click();
}
async removeItem(): Promise<void> {
  await this.removeButton.waitFor({ state: 'visible' });
  await this.removeButton.click();
}


}
