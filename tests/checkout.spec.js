// @ts-check
import { test, expect } from '@playwright/test';
import { CartPage } from '../pages/cartpage.js';
import { CheckoutPage } from '../pages/checkoutpage.js';
import { LoginPage } from '../pages/loginpage.js';

const siemensProductUrl = '/p/siemens-betagard-isolator-5tl1?variant=1115';
const testBaseUrl = process.env.AMPKART_BASE_URL;
const testHost = testBaseUrl ? new URL(testBaseUrl).hostname : '';
const isNonProductionTestHost = Boolean(testBaseUrl)
  && !['ampkart.com', 'www.ampkart.com'].includes(testHost);
const testLoginContact = process.env.AMPKART_TEST_LOGIN_CONTACT || '';
const testLoginOtp = process.env.AMPKART_TEST_LOGIN_OTP || '';
const checkoutTestsEnabled = process.env.AMPKART_ENABLE_ACCOUNT_TESTS === 'true'
  && isNonProductionTestHost
  && Boolean(testLoginContact)
  && Boolean(testLoginOtp);
const orderTestsEnabled = checkoutTestsEnabled
  && process.env.AMPKART_ALLOW_TEST_ORDER === 'true'
  && process.env.AMPKART_TEST_ADDRESS_PRECONFIGURED === 'true';

test.describe.configure({ mode: 'default' });
test.setTimeout(120_000);

async function openCheckoutWithTestLogin(page, cartPage, checkoutPage) {
  await cartPage.addProduct(siemensProductUrl);
  await cartPage.openCart();
  await expect(page.getByRole('heading', { name: cartPage.siemensProductName })).toBeVisible();
  await checkoutPage.proceedToCheckoutButton.click();
  await expect(checkoutPage.heading).toBeVisible();

  const loginPage = new LoginPage(page);
  await loginPage.mobileOrEmail.fill(testLoginContact);
  await loginPage.clickContinue();
  await loginPage.otpInput.fill(testLoginOtp);
  await loginPage.verifyOtpButton.click();
  await expect(checkoutPage.heading).toBeVisible();

  if (await checkoutPage.addAddressButton.isVisible()) {
    await checkoutPage.addAddressButton.click();
  }
}

test('TC_058 opens checkout from the cart', async ({ page }) => {
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);
  await cartPage.addProduct(siemensProductUrl);
  await cartPage.openCart();
  await expect(page.getByRole('heading', { name: cartPage.siemensProductName })).toBeVisible();
  await checkoutPage.proceedToCheckoutButton.click();

  await expect(page).toHaveURL(/\/checkout/);
  await expect(checkoutPage.heading).toBeVisible();
});

test('TC_059 accepts a valid customer name', async ({ page }) => {
  if (!checkoutTestsEnabled) {
    test.skip(true, 'Configure a non-production test host and OTP test account.');
    return;
  }

  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);
  const customerName = process.env.AMPKART_TEST_CUSTOMER_NAME || 'Playwright Test Customer';
  await openCheckoutWithTestLogin(page, cartPage, checkoutPage);
  await checkoutPage.fullName.fill(customerName);

  await expect(checkoutPage.fullName).toHaveValue(customerName);
});

test('TC_060 accepts a valid mobile number', async ({ page }) => {
  const mobileNumber = process.env.AMPKART_TEST_ADDRESS_MOBILE || '';
  if (!checkoutTestsEnabled || !mobileNumber) {
    test.skip(true, 'Configure a non-production OTP account and test address mobile number.');
    return;
  }

  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);
  await openCheckoutWithTestLogin(page, cartPage, checkoutPage);
  await checkoutPage.mobileNumber.fill(mobileNumber);

  await expect(checkoutPage.mobileNumber).toHaveValue(mobileNumber);
});

test('TC_061 rejects an invalid mobile number', async ({ page }) => {
  if (!checkoutTestsEnabled) {
    test.skip(true, 'Configure a non-production test host and OTP test account.');
    return;
  }

  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);
  await openCheckoutWithTestLogin(page, cartPage, checkoutPage);
  await checkoutPage.mobileNumber.fill('123');

  const mobileIsValid = await checkoutPage.mobileNumber.evaluate(input => input.checkValidity());
  expect(mobileIsValid).toBe(false);
});

test('TC_062 accepts a valid PIN code', async ({ page }) => {
  if (!checkoutTestsEnabled) {
    test.skip(true, 'Configure a non-production test host and OTP test account.');
    return;
  }

  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);
  const pinCode = process.env.AMPKART_TEST_VALID_PIN || '700001';
  await openCheckoutWithTestLogin(page, cartPage, checkoutPage);
  await checkoutPage.pinCode.fill(pinCode);

  const pinCodeIsValid = await checkoutPage.pinCode.evaluate(input => input.checkValidity());
  expect(pinCodeIsValid).toBe(true);
});

test('TC_063 rejects an invalid PIN code', async ({ page }) => {
  if (!checkoutTestsEnabled) {
    test.skip(true, 'Configure a non-production test host and OTP test account.');
    return;
  }

  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);
  await openCheckoutWithTestLogin(page, cartPage, checkoutPage);
  await checkoutPage.pinCode.fill('123');

  const pinCodeIsValid = await checkoutPage.pinCode.evaluate(input => input.checkValidity());
  expect(pinCodeIsValid).toBe(false);
});

test('TC_064 requires the mandatory address fields', async ({ page }) => {
  if (!checkoutTestsEnabled) {
    test.skip(true, 'Configure a non-production test host and OTP test account.');
    return;
  }

  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);
  await openCheckoutWithTestLogin(page, cartPage, checkoutPage);

  await expect(checkoutPage.fullName).toHaveJSProperty('required', true);
  await expect(checkoutPage.mobileNumber).toHaveJSProperty('required', true);
  await expect(checkoutPage.addressLine).toHaveJSProperty('required', true);
  await expect(checkoutPage.pinCode).toHaveJSProperty('required', true);
});

test('TC_065 displays the expected shipping charge', async ({ page }) => {
  const expectedShipping = process.env.AMPKART_EXPECTED_SHIPPING_TEXT;
  if (!checkoutTestsEnabled || !expectedShipping) {
    test.skip(true, 'Configure a non-production OTP account and expected shipping text.');
    return;
  }

  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);
  await openCheckoutWithTestLogin(page, cartPage, checkoutPage);

  await expect(checkoutPage.shippingRow).toContainText(expectedShipping);
});

test('TC_066 displays the expected order total', async ({ page }) => {
  const expectedTotal = process.env.AMPKART_EXPECTED_ORDER_TOTAL;
  if (!checkoutTestsEnabled || !expectedTotal) {
    test.skip(true, 'Configure a non-production OTP account and expected order total.');
    return;
  }

  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);
  await openCheckoutWithTestLogin(page, cartPage, checkoutPage);

  await expect(checkoutPage.orderTotalRow).toContainText(expectedTotal);
});

test('TC_067 creates an order with the staging test address', async ({ page }) => {
  if (!orderTestsEnabled) {
    test.skip(true, 'Enable test order submission only on staging with a preconfigured test address.');
    return;
  }

  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);
  await openCheckoutWithTestLogin(page, cartPage, checkoutPage);
  await checkoutPage.placeOrderButton.click();

  await expect(checkoutPage.orderConfirmation).toBeVisible();
});
