// @ts-check
import { test, expect } from '@playwright/test';
import { SearchPage } from '../pages/searchpage.js';

test.setTimeout(90_000);

test('TC_016 finds an existing product', async ({ page }) => {
  const searchPage = new SearchPage(page);
  await searchPage.openHomePage();
  await searchPage.searchFor('Honeywell MK EVO Modular False Blank Plate 1M White EW441WHI');

  await expect(page).toHaveURL(/\/shop\?q=/);
  await expect(page.getByRole('heading', { name: /EW441WHI/ })).toBeVisible();
});

test('TC_017 finds a product by its name', async ({ page }) => {
  const searchPage = new SearchPage(page);
  await searchPage.openHomePage();
  await searchPage.searchFor('Siemens Betagard Isolator 5TL1 - 63A, 4 Pole');

  await expect(page.getByRole('heading', {
    name: 'Siemens Betagard Isolator 5TL1 - 63A, 4 Pole',
  })).toBeVisible();
});

test('TC_018 finds products by brand name', async ({ page }) => {
  const searchPage = new SearchPage(page);
  await searchPage.openHomePage();
  await searchPage.searchFor('Honeywell');

  await expect(page.getByRole('heading', { name: /Honeywell/ }).first()).toBeVisible();
});

test('TC_019 shows a message when no product matches', async ({ page }) => {
  const searchPage = new SearchPage(page);
  await searchPage.openHomePage();
  await searchPage.searchFor('NoSuchAmpkartItem123456789');

  await expect(page.getByRole('heading', { name: 'No products found' })).toBeVisible();
});

test('TC_020 handles special characters in a search', async ({ page }) => {
  const searchPage = new SearchPage(page);
  await searchPage.openHomePage();
  await searchPage.searchFor('C&S');

  await expect(page).toHaveURL(/\/shop\?q=/);
  await expect(page.getByRole('heading', { name: /C&S/ }).first()).toBeVisible();
});

test('TC_021 shows the catalog when the search is blank', async ({ page }) => {
  const searchPage = new SearchPage(page);
  await searchPage.openHomePage();
  await searchPage.searchFor('');

  await expect(page).toHaveURL(/\/shop\?q=$/);
  await expect(page.getByRole('heading', { name: 'All Products' })).toBeVisible();
  await expect(searchPage.firstProduct).toBeVisible();
});

test('TC_022 finds a product when the search uses uppercase letters', async ({ page }) => {
  const searchPage = new SearchPage(page);
  await searchPage.openHomePage();
  await searchPage.searchFor('HONEYWELL MK EVO MODULAR FALSE BLANK PLATE 1M WHITE EW441WHI');

  await expect(page.getByRole('heading', { name: /EW441WHI/ })).toBeVisible();
});

test('TC_023 finds products with a partial product name', async ({ page }) => {
  const searchPage = new SearchPage(page);
  await searchPage.openHomePage();
  await searchPage.searchFor('MK EVO Modular False Blank');

  await expect(page.getByRole('heading', { name: /EW441WHI/ })).toBeVisible();
});
