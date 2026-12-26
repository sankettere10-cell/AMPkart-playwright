// @ts-check
import { test, expect } from '@playwright/test';
import { ProductDetailsPage } from '../pages/productdetailspage.js';

test.setTimeout(90_000);

test('TC_032 opens the correct product details', async ({ page }) => {
  const productDetailsPage = new ProductDetailsPage(page);
  await productDetailsPage.openProductDetails();

  await expect(productDetailsPage.productHeading).toBeVisible();
});

test('TC_033 displays the product description', async ({ page }) => {
  const productDetailsPage = new ProductDetailsPage(page);
  await productDetailsPage.openProductDetails();

  await expect(page.getByRole('heading', { name: 'About the Product' })).toBeVisible();
  await expect(page.getByText('Siemens is synonymous with quality.')).toBeVisible();
});

test('TC_034 displays the product specifications', async ({ page }) => {
  const productDetailsPage = new ProductDetailsPage(page);
  await productDetailsPage.openProductDetails();

  await expect(page.getByRole('row', { name: /Model Betagard/ })).toBeVisible();
  await expect(page.getByRole('row', { name: /Rated Current \(A\).*32A.*63A/ })).toBeVisible();
});

test('TC_035 updates the selected product variation', async ({ page }) => {
  const productDetailsPage = new ProductDetailsPage(page);
  await productDetailsPage.openProductDetails();
  await productDetailsPage.currentRatingGroup.getByRole('button', { name: '40A', exact: true }).click();

  await expect(page).toHaveURL(/variant=1116/);
  await expect(page.getByText('Variation selected: 40A · 4 Pole')).toBeVisible();
});

test('TC_036 updates the product quantity', async ({ page }) => {
  const productDetailsPage = new ProductDetailsPage(page);
  await productDetailsPage.openProductDetails();
  await productDetailsPage.addToCartButton.click();
  await expect(productDetailsPage.quantityInput).toHaveValue('1');
  await productDetailsPage.increaseQuantityButton.click();

  await expect(productDetailsPage.quantityInput).toHaveValue('2');
});

test('TC_037 adds an available product to the cart', async ({ page }) => {
  const productDetailsPage = new ProductDetailsPage(page);
  await productDetailsPage.openProductDetails();
  await productDetailsPage.addToCartButton.click();
  await page.getByRole('link', { name: 'My cart', exact: true }).click();

  await expect(page).toHaveURL(/\/cart/);
  await expect(page.getByText(productDetailsPage.productName)).toBeVisible();
});

test('TC_038 prevents an unavailable product from being added to the cart', async ({ page }) => {
  const productDetailsPage = new ProductDetailsPage(page);
  await productDetailsPage.openProductDetails();
  await productDetailsPage.currentRatingGroup.getByRole('button', { name: '80A - Out of stock' }).click();

  await expect(page.getByRole('button', { name: 'Out of stock', exact: true }).first()).toBeDisabled();
});

test('TC_039 changes the product image when another image is selected', async ({ page }) => {
  const productDetailsPage = new ProductDetailsPage(page);
  await productDetailsPage.openProductDetails();
  const originalImage = await productDetailsPage.productImage.getAttribute('src');

  await page.getByRole('button', { name: 'Show image 2 of 3' }).first().click();

  await expect(productDetailsPage.productImage).toBeVisible();
  const selectedImage = await productDetailsPage.productImage.getAttribute('src');
  expect(selectedImage).not.toBe(originalImage);
});
