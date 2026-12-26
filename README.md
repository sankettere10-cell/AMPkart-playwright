# Ampkart Playwright Test Automation

An end-to-end UI test automation project for [Ampkart](https://www.ampkart.com), built with Playwright and the Playwright Test runner.

The project uses the Page Object Model and covers public shopping flows, account flows, cart and checkout behavior, search, categories, product details, bulk enquiry, and footer content.

## Technology Stack

- Node.js
- Playwright Test
- JavaScript
- Allure Playwright reporter
- Allure Commandline
- Page Object Model

## Project Structure

```text
AMPkart/
├── pages/                 # Page objects and reusable locators
├── scripts/               # Report and test utility scripts
├── tests/                 # Playwright test specifications
├── allure-results/        # Generated Allure raw results
├── allure-report/         # Generated Allure HTML report
├── playwright.config.js   # Playwright projects, URL, and reporter settings
├── package.json
└── Ampkart_Test_Cases.xlsx
```

## Browser Projects

Tests can run in:

- Chromium
- Firefox
- WebKit

By default, Playwright executes tests in all configured browsers.

## Prerequisites

- Node.js 18 or newer
- npm
- Internet access to the configured Ampkart environment

## Installation

```bash
npm install
npx playwright install
```

For Linux environments, browser system dependencies can also be installed with:

```bash
npx playwright install --with-deps
```

## Run Tests

Run the complete suite:

```bash
npm test
```

Run a specific test file:

```bash
npx playwright test tests/homepage.spec.js
```

Run tests in a single browser:

```bash
npx playwright test --project=chromium
```

Run tests by name:

```bash
npx playwright test --grep "TC_001"
```

Open Playwright UI mode:

```bash
npx playwright test --ui
```

Run tests and clean previous Allure results:

```bash
npm run test:allure
```

## Environment Configuration

The default test URL is `https://www.ampkart.com`. Override it for a staging or test environment:

```bash
set AMPKART_BASE_URL=https://staging.example.com
```

PowerShell:

```powershell
$env:AMPKART_BASE_URL="https://staging.example.com"
```

Optional account-test variables:

```text
AMPKART_ENABLE_ACCOUNT_TESTS=true
AMPKART_TEST_LOGIN_CONTACT=<test-account-email-or-mobile>
AMPKART_TEST_LOGIN_OTP=<test-account-otp>
AMPKART_TEST_INVALID_OTP=<invalid-otp>
AMPKART_TEST_SIGNUP_NAME=<test-name>
AMPKART_TEST_SIGNUP_MOBILE=<test-mobile>
AMPKART_TEST_SIGNUP_OTP=<test-otp>
AMPKART_TEST_EXISTING_EMAIL=<existing-test-email>
AMPKART_TEST_UNUSED_MOBILE=<unused-test-mobile>
AMPKART_TEST_CUSTOMER_NAME=<test-customer-name>
AMPKART_TEST_ADDRESS_MOBILE=<test-address-mobile>
AMPKART_TEST_VALID_PIN=<valid-test-pin>
AMPKART_EXPECTED_SHIPPING_TEXT=<expected-shipping-text>
AMPKART_EXPECTED_ORDER_TOTAL=<expected-order-total>
```

Account tests are enabled only when `AMPKART_BASE_URL` points to a non-production host and `AMPKART_ENABLE_ACCOUNT_TESTS=true`.

To keep one-time order submission disabled, do not set the following variables:

```text
AMPKART_ALLOW_TEST_ORDER=true
AMPKART_TEST_ADDRESS_PRECONFIGURED=true
```

Do not enable real order submission against a production environment.

Optional bulk-enquiry submission variables:

```text
AMPKART_ENABLE_BULK_ENQUIRY_SUBMIT=true
AMPKART_TEST_ENQUIRY_NAME=<test-name>
AMPKART_TEST_ENQUIRY_PHONE=<test-phone>
AMPKART_TEST_ENQUIRY_EMAIL=<test-email>
AMPKART_TEST_ENQUIRY_LOCATION=<test-location>
AMPKART_TEST_ENQUIRY_DESCRIPTION=<test-description>
```

Submission tests remain disabled unless explicitly enabled and should be run only in an approved test environment.

## Allure Reporting

Generate the HTML report:

```bash
npm run allure:generate
```

Open the previously generated report:

```bash
npm run allure:open
```

Serve raw Allure results directly:

```bash
npm run allure:serve
```

The Allure HTML report is created at `allure-report/index.html`. Raw Playwright JSON-style artifacts are stored in `allure-results/`.

## Playwright HTML Report

After a normal test run, open the Playwright report:

```bash
npx playwright show-report
```

## Test Coverage

The suite includes UI validation for:

- Homepage and navigation
- Search
- Categories
- Product listing and product details
- Cart operations
- Login and registration
- Checkout fields and order flow
- Footer information
- Bulk enquiry

Some environment-dependent tests are skipped until their required test configuration is provided.

## CI Behavior

When `CI` is set:

- `forbidOnly` prevents committed `.only` tests
- Tests retry twice
- The suite uses one worker

Example:

```bash
npx playwright test
```

## Maintenance Guidelines

- Add locators and actions to Page Object files under `pages/`
- Keep test cases focused on behavior rather than implementation details
- Use stable role, label, and text-based locators
- Use test-specific environment variables for credentials and data
- Never commit OTPs, passwords, customer data, or real order details
- Use a non-production environment for account, enquiry-submission, and order tests
