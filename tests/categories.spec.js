// @ts-check
import { test, expect } from '@playwright/test';
import { CategoriesPage } from '../pages/categoriespage.js';

test.setTimeout(90_000);

test('TC_009 opens Modular Switch Board products', async ({ page }) => {
  const categoriesPage = new CategoriesPage(page);
  await categoriesPage.openHomePage();
  await categoriesPage.clickModularSwitchBoard();

  await expect(page.getByRole('heading', { name: 'Modular Switch Board', exact: true })).toBeVisible();
  await expect(categoriesPage.firstProduct).toBeVisible();
});

test('TC_010 opens Circuit Breakers products', async ({ page }) => {
  const categoriesPage = new CategoriesPage(page);
  await categoriesPage.openHomePage();
  await categoriesPage.clickCircuitBreakers();

  await expect(page.getByRole('heading', { name: 'Circuit Breakers', exact: true })).toBeVisible();
  await expect(categoriesPage.firstProduct).toBeVisible();
});

test('TC_011 opens Wires & Cables products', async ({ page }) => {
  const categoriesPage = new CategoriesPage(page);
  await categoriesPage.openHomePage();
  await categoriesPage.clickWiresAndCables();

  await expect(page.getByRole('heading', { name: 'Wires & Cables', exact: true })).toBeVisible();
  await expect(categoriesPage.firstProduct).toBeVisible();
});

test('TC_012 opens LED Fittings products', async ({ page }) => {
  const categoriesPage = new CategoriesPage(page);
  await categoriesPage.openHomePage();
  await categoriesPage.clickLedFittings();

  await expect(page.getByRole('heading', { name: 'LED Fittings', exact: true })).toBeVisible();
  await expect(categoriesPage.firstProduct).toBeVisible();
});

test('TC_013 opens Meters products', async ({ page }) => {
  const categoriesPage = new CategoriesPage(page);
  await categoriesPage.openHomePage();
  await categoriesPage.clickMeters();

  await expect(page.getByRole('heading', { name: 'Meters', exact: true })).toBeVisible();
  await expect(categoriesPage.firstProduct).toBeVisible();
});

test('TC_014 navigates from one category to another', async ({ page }) => {
  const categoriesPage = new CategoriesPage(page);
  await categoriesPage.openHomePage();
  await categoriesPage.clickModularSwitchBoard();
  await expect(page).toHaveURL(/\/pc\/modular-switch-board\/?$/);

  await categoriesPage.clickHome();
  await categoriesPage.clickMeters();
  await expect(page).toHaveURL(/\/pc\/meters\/?$/);
  await expect(page.getByRole('heading', { name: 'Meters', exact: true })).toBeVisible();
});

test('TC_015 browser back returns to the previous page', async ({ page }) => {
  const categoriesPage = new CategoriesPage(page);
  await categoriesPage.openHomePage();
  await categoriesPage.clickModularSwitchBoard();
  await expect(page).toHaveURL(/\/pc\/modular-switch-board\/?$/);

  await page.goBack();

  await expect(page).toHaveURL(/ampkart\.com\/?$/);
  await expect(page.getByRole('heading', { name: 'Electrical supplies for every project.' })).toBeVisible();
});
