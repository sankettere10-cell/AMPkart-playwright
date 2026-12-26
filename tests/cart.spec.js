// @ts-check
import { test, expect } from '@playwright/test';
import { CartPage } from '../pages/cartpage.js';

const siemensProductUrl = '/p/siemens-betagard-isolator-5tl1?variant=1115';
const honeywellProductUrl = '/p/honeywell-evo-blank-plate-1m-white-ew441whi';

test.describe.configure({ mode: 'default' });
test.setTimeout(90_000);

test('TC_040 adds a product to the cart', async ({ page }) => {
  const cartPage = new CartPage(page);
  await cartPage.addProduct(siemensProductUrl);
  await cartPage.openCart();

  await expect(page.getByRole('heading', { name: cartPage.siemensProductName })).toBeVisible();
});

test('TC_041 adds multiple products to the cart', async ({ page }) => {
  const cartPage = new CartPage(page);
  await cartPage.addProduct(siemensProductUrl);
  await cartPage.addProduct(honeywellProductUrl);
  await cartPage.openCart();

  await expect(page.getByRole('heading', { name: cartPage.siemensProductName })).toBeVisible();
  await expect(page.getByRole('heading', { name: cartPage.honeywellProductName })).toBeVisible();
});

test('TC_042 increases quantity and updates the subtotal', async ({ page }) => {
  const cartPage = new CartPage(page);
  await cartPage.addProduct(siemensProductUrl);
  await cartPage.openCart();
  await cartPage.increaseQuantityButton.click();

  await expect(cartPage.quantityInput).toHaveValue('2');
  await expect(cartPage.cartSubtotal).toHaveText('INR 3,322');
});

test('TC_043 decreases quantity and updates the subtotal', async ({ page }) => {
  const cartPage = new CartPage(page);
  await cartPage.addProduct(siemensProductUrl);
  await cartPage.openCart();
  await cartPage.increaseQuantityButton.click();
  await expect(cartPage.cartSubtotal).toHaveText('INR 3,322');
  await cartPage.decreaseQuantityButton.click();

  await expect(cartPage.quantityInput).toHaveValue('1');
  await expect(cartPage.cartSubtotal).toHaveText('INR 1,661');
});

test('TC_044 removes a product from the cart', async ({ page }) => {
  const cartPage = new CartPage(page);
  await cartPage.addProduct(siemensProductUrl);
  await cartPage.openCart();
  const dialogHandled = page.waitForEvent('dialog').then(dialog => dialog.accept());
  await cartPage.removeProductButton.click();
  await dialogHandled;

  await expect(cartPage.emptyCartMessage).toBeVisible({ timeout: 15_000 });
});

test('TC_045 displays the correct cart subtotal', async ({ page }) => {
  const cartPage = new CartPage(page);
  await cartPage.addProduct(siemensProductUrl);
  await cartPage.openCart();

  await expect(page.getByRole('heading', { name: 'Cart Summary' })).toBeVisible();
  await expect(cartPage.cartSubtotal).toHaveText('INR 1,661');
});

test('TC_046 keeps cart information after refreshing the page', async ({ page }) => {
  const cartPage = new CartPage(page);
  await cartPage.addProduct(siemensProductUrl);
  await cartPage.openCart();
  await page.reload();

  await expect(page.getByRole('heading', { name: cartPage.siemensProductName })).toBeVisible();
  await expect(cartPage.quantityInput).toHaveValue('1');
});

test('TC_047 adds the same product again to its existing cart line', async ({ page }) => {
  const cartPage = new CartPage(page);
  await cartPage.addProduct(siemensProductUrl);
  await cartPage.openCart();
  await cartPage.increaseQuantityButton.click();

  await expect(page.getByRole('heading', { name: cartPage.siemensProductName })).toHaveCount(1);
  await expect(cartPage.quantityInput).toHaveValue('2');
});

test('TC_048 rejects a zero quantity', async ({ page }) => {
  const cartPage = new CartPage(page);
  await cartPage.addProduct(siemensProductUrl);
  await cartPage.openCart();
  await cartPage.quantityInput.fill('0');

  await expect(cartPage.quantityInput).toHaveValue('1');
  await expect(cartPage.cartSubtotal).toHaveText('INR 1,661');
});

test('TC_049 rejects a negative quantity', async ({ page }) => {
  const cartPage = new CartPage(page);
  await cartPage.addProduct(siemensProductUrl);
  await cartPage.openCart();
  await cartPage.quantityInput.fill('-1');

  await expect(cartPage.quantityInput).toHaveValue('1');
  await expect(cartPage.cartSubtotal).toHaveText('INR 1,661');
});
