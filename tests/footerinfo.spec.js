// @ts-check
import { test, expect } from '@playwright/test';
import { FooterInfoPage } from '../pages/footerinfopage.js';

test('TC_074 opens About Us from the footer', async ({ page }) => {
  const footerInfoPage = new FooterInfoPage(page);
  await footerInfoPage.openHomePage();
  await footerInfoPage.aboutUsLink.click();

  await expect(page).toHaveURL(/\/about-us$/);
  await expect(page.getByRole('main')).toContainText('Ampkart is operated by Goyal Commercial Co.');
});

test('TC_075 displays contact information from the footer link', async ({ page }) => {
  const footerInfoPage = new FooterInfoPage(page);
  await footerInfoPage.openHomePage();
  await footerInfoPage.contactUsLink.click();

  const mainContent = page.getByRole('main');
  await expect(page).toHaveURL(/\/contact-us$/);
  await expect(mainContent.getByRole('heading', { name: 'Contact Details', exact: true })).toBeVisible();
  await expect(mainContent.getByText('info@ampkart.com')).toBeVisible();
  await expect(mainContent.getByText('+91 7439 448 917')).toBeVisible();
});

test('TC_076 opens the FAQ page from the footer', async ({ page }) => {
  const footerInfoPage = new FooterInfoPage(page);
  await footerInfoPage.openHomePage();
  await footerInfoPage.faqsLink.click();

  await expect(page).toHaveURL(/\/faqs$/);
  await expect(page.getByRole('main')).toContainText('Answers to common questions about ordering');
});

test('TC_077 opens the Shipping & Delivery Policy from the footer', async ({ page }) => {
  const footerInfoPage = new FooterInfoPage(page);
  await footerInfoPage.openHomePage();
  await footerInfoPage.shippingPolicyLink.click();

  await expect(page).toHaveURL(/\/shipping-and-delivery-policy$/);
  await expect(page.getByRole('main')).toContainText('Shipping timelines vary by stock point');
});

test('TC_078 opens the Cancellation & Refund Policy from the footer', async ({ page }) => {
  const footerInfoPage = new FooterInfoPage(page);
  await footerInfoPage.openHomePage();
  await footerInfoPage.cancellationPolicyLink.click();

  await expect(page).toHaveURL(/\/cancellation-refund-policy$/);
  await expect(page.getByRole('main')).toContainText('Read cancellation windows, refund eligibility');
});
