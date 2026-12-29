import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';

test('open MacBook product and add it to cart', async ({ page }) => {
  const homePage = new HomePage(page);
  const productPage = new ProductPage(page);

  // ۱) از صفحه اصلی سرچ کن
  await homePage.navigate();
  await homePage.searchProduct('MacBook');

  // ۲) روی اولین محصول کلیک کن
  await page.locator('#mz-product-grid-image-43').click();

  // ۳) عنوان محصول را بررسی کن
  const title = await productPage.getProductTitleText();
  expect(title).toContain('MacBook');

  // ۴) به سبد خرید اضافه کن
  await productPage.addToCart();

  // ۵) بررسی کن پیام اضافه شدن یا سبد خرید نمایش داده شده
  await expect(page.locator('body')).toContainText(/added|cart/i);
});
