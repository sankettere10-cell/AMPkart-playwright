// @ts-check
import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/homepage.js';

test.setTimeout(90_000);

test('TC_001 launches the homepage successfully', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle(/Ampkart/);
  await expect(page.getByRole('heading', { name: 'Electrical supplies for every project.' })).toBeVisible();
});

test('TC_002 displays the Ampkart logo', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('img', { name: /Ampkart Web/ })).toBeVisible();
});

test('TC_003 displays the homepage banner', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('img', {
    name: 'Electrical distribution panels and wiring in a clean industrial installation.',
  })).toBeVisible();
});

test('TC_004 Shop categories navigates to the categories page', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Shop categories' }).click();

  await expect(page).toHaveURL(/\/shop\/categories/);
});

test('TC_005 displays best-selling products', async ({ page }) => {
  await page.goto('/');
  const bestSellers = page.locator('section').filter({ hasText: 'Best sellers' });

  await expect(bestSellers.getByRole('heading', { name: 'Best sellers' })).toBeVisible();
  await expect(bestSellers.locator('a[href*="/p/"]').first()).toBeVisible();
});

test('TC_006 displays new arrivals', async ({ page }) => {
  await page.goto('/');
  const newArrivals = page.locator('section').filter({ hasText: 'New arrivals' });

  await expect(newArrivals.getByRole('heading', { name: 'New arrivals' })).toBeVisible();
  await expect(newArrivals.locator('a[href*="/p/"]').first()).toBeVisible();
});

test('TC_007 displays product prices and discounts', async ({ page }) => {
  await page.goto('/');
  const bestSellers = page.locator('section').filter({ hasText: 'Best sellers' });
  const product = bestSellers.locator('a[href*="/p/"]').first();

  await expect(product).toContainText('₹');
  await expect(product).toContainText('MRP');
  await expect(product).toContainText('OFF');
});

test('TC_008 refreshes the homepage successfully', async ({ page }) => {
  await page.goto('/');
  await page.reload();

  await expect(page.getByRole('heading', { name: 'Electrical supplies for every project.' })).toBeVisible();
});

test('opens each navbar option and returns to the homepage', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.openHomePage();

    await homePage.clickHome();
    await expect(page).toHaveURL(/ampkart\.com\/?$/);

    await homePage.openHomePage();
    await homePage.clickShop();
    await expect(page).toHaveURL(/\/shop\/?$/);

    await homePage.openHomePage();
    await homePage.clickBlog();
    await expect(page).toHaveURL(/\/blog\/?$/);

    await homePage.openHomePage();
    await homePage.clickPriceListAnchor();
    await expect(page).toHaveURL(/\/price-list\/anchor\/?$/);

    await homePage.openHomePage();
    await homePage.clickPriceListElectron();
    await expect(page).toHaveURL(/\/price-list\/electron\/?$/);

    await homePage.openHomePage();
    await homePage.clickAccessoriesCategory();
    await expect(page).toHaveURL(/\/pc\/accessories\/?$/);

    await homePage.openHomePage();
    await homePage.clickPlugTopsCategory();
    await expect(page).toHaveURL(/\/(shop\/categories|pc)\/plug-tops\/?$/);

    await homePage.openHomePage();
    await homePage.clickAllBrands();
    await expect(page).toHaveURL(/\/brands\/?$/);

    await homePage.openHomePage();
    await homePage.clickAbbBrand();
    await expect(page).toHaveURL(/\/brands\/abb\/?$/);

    await homePage.openHomePage();
    await homePage.clickLogin();
    await expect(page).toHaveURL(/\/login\/?$/);
});
