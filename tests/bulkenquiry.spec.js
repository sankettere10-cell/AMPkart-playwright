// @ts-check
import { test, expect } from '@playwright/test';
import { BulkEnquiryPage } from '../pages/bulkenquirypage.js';
import { ProductDetailsPage } from '../pages/productdetailspage.js';

const testBaseUrl = process.env.AMPKART_BASE_URL;
const testHost = testBaseUrl ? new URL(testBaseUrl).hostname : '';
const isNonProductionTestHost = Boolean(testBaseUrl)
  && !['ampkart.com', 'www.ampkart.com'].includes(testHost);
const enquirySubmissionEnabled = process.env.AMPKART_ENABLE_BULK_ENQUIRY_SUBMIT === 'true'
  && isNonProductionTestHost;
const enquiryName = process.env.AMPKART_TEST_ENQUIRY_NAME || '';
const enquiryPhone = process.env.AMPKART_TEST_ENQUIRY_PHONE || '';
const enquiryEmail = process.env.AMPKART_TEST_ENQUIRY_EMAIL || '';
const enquiryLocation = process.env.AMPKART_TEST_ENQUIRY_LOCATION || '';
const enquiryDescription = process.env.AMPKART_TEST_ENQUIRY_DESCRIPTION || '';

test.describe.configure({ mode: 'default' });
test.setTimeout(90_000);

async function fillValidEnquiry(bulkEnquiryPage) {
  await bulkEnquiryPage.name.fill(enquiryName);
  await bulkEnquiryPage.buyerType.selectOption({ label: 'Project Enquiry' });
  await bulkEnquiryPage.phone.fill(enquiryPhone);
  await bulkEnquiryPage.email.fill(enquiryEmail);
  await bulkEnquiryPage.deliveryLocation.fill(enquiryLocation);
  await bulkEnquiryPage.requirement.fill(enquiryDescription);
}

function hasValidEnquiryData() {
  return Boolean(enquiryName && enquiryPhone && enquiryEmail && enquiryLocation && enquiryDescription);
}

test('TC_068 opens the bulk enquiry form from a product page', async ({ page }) => {
  const productDetailsPage = new ProductDetailsPage(page);
  const bulkEnquiryPage = new BulkEnquiryPage(page);
  await productDetailsPage.openProductDetails();
  await productDetailsPage.bulkEnquiryLink.click();

  await expect(page).toHaveURL(/\/enquiry/);
  await expect(bulkEnquiryPage.heading).toBeVisible();
  await expect(bulkEnquiryPage.name).toBeVisible();
});

test('TC_069 submits a valid bulk enquiry in the test environment', async ({ page }) => {
  if (!enquirySubmissionEnabled || !hasValidEnquiryData()) {
    test.skip(true, 'Enable enquiry submissions on a non-production host and configure test enquiry data.');
    return;
  }

  const bulkEnquiryPage = new BulkEnquiryPage(page);
  await bulkEnquiryPage.openEnquiryPage();
  await fillValidEnquiry(bulkEnquiryPage);
  await bulkEnquiryPage.submitButton.click();

  await expect(page.getByText(/enquiry.*(submitted|received|success)|thank you/i).first()).toBeVisible();
});

test('TC_070 validates blank mandatory enquiry fields in the test environment', async ({ page }) => {
  if (!enquirySubmissionEnabled) {
    test.skip(true, 'Blank-form submission is enabled only on a non-production test host.');
    return;
  }

  const bulkEnquiryPage = new BulkEnquiryPage(page);
  await bulkEnquiryPage.openEnquiryPage();
  await bulkEnquiryPage.submitButton.click();

  await expect(page.getByText(/required|please enter|please select/i).first()).toBeVisible();
});

test('TC_071 checks the email format without submitting the enquiry', async ({ page }) => {
  const bulkEnquiryPage = new BulkEnquiryPage(page);
  await bulkEnquiryPage.openEnquiryPage();
  await bulkEnquiryPage.email.fill('not-an-email');

  await expect(bulkEnquiryPage.email).toHaveAttribute('type', 'email');
  const emailIsValid = await bulkEnquiryPage.email.evaluate(input => input.checkValidity());
  expect(emailIsValid).toBe(false);
});

test('TC_072 validates an invalid phone number in the test environment', async ({ page }) => {
  if (!enquirySubmissionEnabled || !hasValidEnquiryData()) {
    test.skip(true, 'Invalid-phone submission is enabled only on a non-production host with test data.');
    return;
  }

  const bulkEnquiryPage = new BulkEnquiryPage(page);
  await bulkEnquiryPage.openEnquiryPage();
  await fillValidEnquiry(bulkEnquiryPage);
  await bulkEnquiryPage.phone.fill('123');
  await bulkEnquiryPage.submitButton.click();

  const phoneError = page.getByText(
    /(enter|provide|valid|invalid|required).*(phone|mobile)|(phone|mobile).*(enter|provide|valid|invalid|required)/i,
  ).first();
  await expect(phoneError).toBeVisible();
});

test('TC_073 keeps the requested quantity and delivery location in the enquiry', async ({ page }) => {
  const bulkEnquiryPage = new BulkEnquiryPage(page);
  await bulkEnquiryPage.openEnquiryPage();
  const requirement = 'Siemens Betagard Isolator 5TL1, quantity 25';
  const location = 'Pune, Maharashtra';
  await bulkEnquiryPage.requirement.fill(requirement);
  await bulkEnquiryPage.deliveryLocation.fill(location);

  await expect(bulkEnquiryPage.requirement).toHaveValue(requirement);
  await expect(bulkEnquiryPage.deliveryLocation).toHaveValue(location);
});
