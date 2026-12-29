import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';

test('add MacBook to cart and see it in cart page', async ({ page }) => {
  const homePage = new HomePage(page);
  const productPage = new ProductPage(page);
  const cartPage = new CartPage(page);

  // ۱) سرچ و باز کردن محصول
  await homePage.navigate();
  await homePage.searchProduct('MacBook');
  await page.locator('#mz-product-grid-image-43').click();

  // ۲) اضافه کردن به سبد خرید
  await productPage.addToCart();

  // ۳) رفتن به صفحه سبد خرید
  await cartPage.openCart();

  // ۴) بررسی کن MacBook داخل سبد هست
  const cartText = await cartPage.getCartText();
  expect(cartText).toContain('MacBook');
});
