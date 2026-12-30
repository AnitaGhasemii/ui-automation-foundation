# UI Test Automation Foundation — My First Automation Project

This repository is my **first UI test automation project**, built as part of the **IKIU Software Testing Mentorship (Task 7)**.  
The goal was to build a maintainable, professional end-to-end (E2E) test automation framework from scratch against a real demo e-commerce website: [LambdaTest E-Commerce Playground](https://ecommerce-playground.lambdatest.io/).

---

## Tech Stack
- **Framework:** Playwright
- **Language:** TypeScript
- **Reporting:** Allure Report (`allure-playwright`, `allure-js-commons`)
- **Design Patterns:** Page Object Model (POM) & Test Data Factory

---

## What I Built & Learned
1. **Project Setup & Configuration:**
   - Structured the project cleanly into `pages/`, `factories/`, and `tests/`.
   - Configured `playwright.config.ts` with `baseURL`, `timeout`, `retries`, and parallel execution.
2. **Page Object Model (POM):**
   - Implemented dedicated page classes (`HomePage`, `ProductPage`, `CartPage`, `LoginPage`, `RegisterPage`) with getter locators, built-in waits, and zero assertions inside page objects.
3. **Test Data Factory:**
   - Built `factories/data.factory.ts` to generate unique user, product, and address data using timestamps and counters for parallel-safe, independent tests.
4. **Test Runner & Annotations:**
   - Demonstrated `test.skip()`, `test.slow()`, conditional browser skips, and test tags (`@smoke`).
5. **Allure Reporting:**
   - Integrated Allure with `epic`, `feature`, `story`, `step`, and screenshot attachments.
6. **E2E Test Coverage:**
   - Wrote 10+ independent E2E tests covering homepage, search, product details, cart operations (add, update quantity, remove), registration, login, and negative scenarios.
7. **Multi-Browser & Multi-Viewport Execution:**
   - Configured and executed tests across **Chromium**, **Firefox**, and **WebKit**, as well as **Desktop**, **Tablet**, and **Mobile** viewports.

---

## Setup & Installation
1. Install dependencies:
   ```bash
   npm install
   ```
2. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

## Running Tests
- Run all tests on Chromium:
  ```bash
  npx playwright test --project=chromium
  ```
- Run tests across all configured browsers/viewports:
  ```bash
  npx playwright test
  ```
- Run tagged tests (e.g. `@smoke`):
  ```bash
  npx playwright test --grep @smoke
  ```

## Generating Allure Report
```bash
npx allure generate allure-results --clean -o allure-report
npx allure open allure-report
```
