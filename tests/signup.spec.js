// @ts-check
import { test, expect } from '@playwright/test';
import { SignupPage } from '../pages/signuppage.js';

const testBaseUrl = process.env.AMPKART_BASE_URL;
const testHost = testBaseUrl ? new URL(testBaseUrl).hostname : '';
const isNonProductionTestHost = Boolean(testBaseUrl)
  && !['ampkart.com', 'www.ampkart.com'].includes(testHost);
const accountTestsEnabled = process.env.AMPKART_ENABLE_ACCOUNT_TESTS === 'true'
  && isNonProductionTestHost;

test('TC_054 creates an account with valid test information', async ({ page }) => {
  const fullName = process.env.AMPKART_TEST_SIGNUP_NAME;
  const mobileNumber = process.env.AMPKART_TEST_SIGNUP_MOBILE;
  const otp = process.env.AMPKART_TEST_SIGNUP_OTP;
  if (!accountTestsEnabled || !fullName || !mobileNumber || !otp) {
    test.skip(true, 'Configure a non-production test host, fresh test contact, and OTP before running account tests.');
    return;
  }

  const signupPage = new SignupPage(page);
  await signupPage.openSignupPage();
  await signupPage.fullName.fill(fullName);
  await signupPage.mobileNumber.fill(mobileNumber);
  await signupPage.clickSendOtp();
  await signupPage.otpInput.fill(otp);
  await signupPage.verifyOtpButton.click();

  await expect(page).not.toHaveURL(/\/register/);
});

test('TC_055 rejects an email that is already registered', async ({ page }) => {
  const fullName = process.env.AMPKART_TEST_SIGNUP_NAME;
  const existingEmail = process.env.AMPKART_TEST_EXISTING_EMAIL;
  const newMobileNumber = process.env.AMPKART_TEST_UNUSED_MOBILE;
  if (!accountTestsEnabled || !fullName || !existingEmail || !newMobileNumber) {
    test.skip(true, 'Configure a non-production host, existing test email, and unused test mobile number.');
    return;
  }

  const signupPage = new SignupPage(page);
  await signupPage.openSignupPage();
  await signupPage.fullName.fill(fullName);
  await signupPage.email.fill(existingEmail);
  await signupPage.mobileNumber.fill(newMobileNumber);
  await signupPage.clickSendOtp();

  await expect(page.getByText(/already|registered|duplicate|already exists/i).first()).toBeVisible();
});

test('TC_056 checks the email format', async ({ page }) => {
  const signupPage = new SignupPage(page);
  await signupPage.openSignupPage();
  await signupPage.email.fill('not-an-email');

  await expect(signupPage.email).toHaveAttribute('type', 'email');
  const emailIsValid = await signupPage.email.evaluate(input => input.checkValidity());
  expect(emailIsValid).toBe(false);
});
