// @ts-check
import { test, expect } from '@playwright/test';
import { ProductListingPage } from '../pages/productlistingpage.js';

test.setTimeout(90_000);

test('TC_024 displays the correct product image', async ({ page }) => {
  const productPage = new ProductListingPage(page);
  await productPage.openHomePage();

  const productImage = productPage.firstBestSeller.getByRole('img', {
    name: 'Honeywell MK EVO Modular False Blank Plate 1M White EW441WHI',
  });
  await productImage.scrollIntoViewIfNeeded();

  await expect(productImage).toBeVisible();
});

test('TC_025 displays the correct product name', async ({ page }) => {
  const productPage = new ProductListingPage(page);
  await productPage.openHomePage();

  await expect(productPage.firstBestSeller.getByRole('heading', {
    name: 'Honeywell MK EVO Modular False Blank Plate 1M White EW441WHI',
  })).toBeVisible();
});

test('TC_026 displays the product selling price', async ({ page }) => {
  const productPage = new ProductListingPage(page);
  await productPage.openHomePage();

  await expect(productPage.firstBestSeller).toContainText('₹21.24');
});

test('TC_027 displays MRP and the correct discount', async ({ page }) => {
  const productPage = new ProductListingPage(page);
  await productPage.openHomePage();

  const sellingPrice = 21.24;
  const mrp = 32;
  const discount = Math.round(((mrp - sellingPrice) / mrp) * 100);

  await expect(productPage.firstBestSeller).toContainText(`₹${sellingPrice}`);
  await expect(productPage.firstBestSeller).toContainText(`MRP ₹${mrp}`);
  await expect(productPage.firstBestSeller).toContainText(`${discount}% OFF`);
});

test('TC_028 displays the out-of-stock status', async ({ page }) => {
  const productPage = new ProductListingPage(page);
  await productPage.openHomePage();
  await productPage.outOfStockProduct.scrollIntoViewIfNeeded();

  await expect(productPage.outOfStockProduct).toContainText('Out of stock');
});

test('TC_029 displays product ratings when available', async ({ page }) => {
  const productPage = new ProductListingPage(page);
  await productPage.openHomePage();

  await expect(page.getByLabel('Rated 5 out of 5 from 2 reviews').first()).toBeVisible();
});

test('TC_030 displays available product variations', async ({ page }) => {
  await page.goto('/p/siemens-betagard-isolator-5tl1?variant=1115');

  await expect(page.getByRole('group', { name: 'Rated Current (A)' })).toBeVisible();
  await expect(page.getByRole('button', { name: '32A', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: '40A', exact: true })).toBeVisible();
});

test('TC_031 opens the selected product details page', async ({ page }) => {
  const productPage = new ProductListingPage(page);
  await productPage.openHomePage();
  await productPage.firstBestSeller.click();

  await expect(page).toHaveURL(/\/p\/honeywell-evo-blank-plate-1m-white-ew441whi/);
  await expect(page.getByRole('heading', {
    name: 'Honeywell MK EVO Modular False Blank Plate 1M White EW441WHI',
  })).toBeVisible();
});
