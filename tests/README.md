# UI Automation Project (Playwright + TypeScript)

End-to-end test automation for [LambdaTest E-Commerce Playground](https://ecommerce-playground.lambdatest.io/).

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

## Run Tests
- Run all tests:
  ```bash
  npx playwright test
  ```
- Run a specific test on Chromium and Firefox:
  ```bash
  npx playwright test tests/hello.spec.ts --project=chromium --project=firefox
  ```