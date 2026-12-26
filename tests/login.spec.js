// @ts-check
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginpage.js';

const testBaseUrl = process.env.AMPKART_BASE_URL;
const testHost = testBaseUrl ? new URL(testBaseUrl).hostname : '';
const isNonProductionTestHost = Boolean(testBaseUrl)
  && !['ampkart.com', 'www.ampkart.com'].includes(testHost);
const accountTestsEnabled = process.env.AMPKART_ENABLE_ACCOUNT_TESTS === 'true'
  && isNonProductionTestHost;

test('TC_050 logs in with a valid test contact and OTP', async ({ page }) => {
  const contact = process.env.AMPKART_TEST_LOGIN_CONTACT;
  const otp = process.env.AMPKART_TEST_LOGIN_OTP;
  if (!accountTestsEnabled || !contact || !otp) {
    test.skip(true, 'Configure a non-production test host, test contact, and OTP before running account tests.');
    return;
  }

  const loginPage = new LoginPage(page);
  await loginPage.openLoginPage();
  await loginPage.mobileOrEmail.fill(contact);
  await loginPage.clickContinue();
  await loginPage.otpInput.fill(otp);
  await loginPage.verifyOtpButton.click();

  await expect(page).not.toHaveURL(/\/login/);
});

test('TC_051 shows an error for an invalid OTP', async ({ page }) => {
  const contact = process.env.AMPKART_TEST_LOGIN_CONTACT;
  const invalidOtp = process.env.AMPKART_TEST_INVALID_OTP || '000000';
  if (!accountTestsEnabled || !contact) {
    test.skip(true, 'Configure a non-production test host and test contact before running account tests.');
    return;
  }

  const loginPage = new LoginPage(page);
  await loginPage.openLoginPage();
  await loginPage.mobileOrEmail.fill(contact);
  await loginPage.clickContinue();
  await loginPage.otpInput.fill(invalidOtp);
  await loginPage.verifyOtpButton.click();

  await expect(page.getByText(/invalid|incorrect|expired|try again/i).first()).toBeVisible();
});

test('TC_052 directs an unregistered email to account registration', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.openLoginPage();
  await loginPage.mobileOrEmail.fill('playwright-unregistered@example.invalid');
  await loginPage.clickContinue();

  await expect(page).toHaveURL(/\/register/);
  await expect(page.getByRole('status')).toContainText(/no account was found for this contact/i);
});

test('TC_053 requires a mobile number or email', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.openLoginPage();
  await loginPage.clickContinue();

  await expect(loginPage.mobileOrEmail).toHaveJSProperty('required', true);
});

test('TC_057 checks password visibility when a password field is available', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.openLoginPage();
  const passwordInput = page.getByLabel(/password/i).first();

  if (await passwordInput.count() === 0) {
    test.skip(true, 'Ampkart currently uses OTP login and does not show a password field.');
  }

  await expect(passwordInput).toHaveAttribute('type', 'password');
  await page.getByRole('button', { name: /show password/i }).click();
  await expect(passwordInput).toHaveAttribute('type', 'text');
});
