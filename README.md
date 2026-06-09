# Playwright Automation Tutorials - Chapter 3

This repository contains Playwright test scripts, configurations, and visual testing snapshots demonstrating key concepts and advanced features of the Playwright testing framework.

## 🚀 Key Features & Concepts Covered

The test suite is structured into separate, focused specification files demonstrating specific Playwright capabilities:

1. **Annotations (`tests/annotations_test.spec.ts`)**
   - Learn how to control test execution flow.
   - Using annotations like `test.skip()` to temporarily ignore tests.
   - Using `test.only()` to isolate and run specific test cases during development.

2. **Grouping (`tests/grouping_test.spec.ts`)**
   - Organizing related test cases into logical blocks.
   - Using `test.describe()` to group tests (e.g., "Smoke Testing", "Regression Testing").

3. **Parameterized Testing (`tests/paramterized_test.spec.ts`)**
   - Dynamic test generation.
   - Executing the same test logic against a list of parameters (e.g., searching for different keywords).

4. **Retries & Repeat Execution (`tests/retry_test.spec.ts`)**
   - Configuring automated retries for flaky tests in `playwright.config.ts`.
   - Running tests multiple times using command line options (e.g., `--repeat-each=2`).

5. **Tagging (`tests/tags_test.spec.ts`)**
   - Labeling tests with specific tags such as `@smoke` and `@sprint101`.
   - Running specific subsets of tests using grepping techniques.

6. **Timeouts (`tests/timeout_test.spec.ts`)**
   - Customizing default and test-specific timeouts.
   - Overriding global timeouts programmatically via `test.setTimeout()`.

7. **Visual Regression Testing (`tests/visualtesting.spec.ts`)**
   - Screenshot comparison using Playwright's `toHaveScreenshot()`.
   - Checking full-page layout consistency.
   - Targeting specific DOM elements for visual snapshot validation.

---

## 🛠️ Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed (v18 or higher is recommended).

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/ashishmaithani17/chapter3_tutorials-Playwright.git
   cd chapter3_tutorials-Playwright
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

---

## 📋 Running the Tests

Here are the commands to run different types of test configurations:

### Run All Tests
```bash
npx playwright test
```

### Run a Specific Test File
```bash
npx playwright test tests/annotations_test.spec.ts
```

### Run Tests in Headed Mode
```bash
npx playwright test --headed
```

### Run Tests and Filter by Tag
To run only the `@smoke` tests:
```bash
npx playwright test --grep "@smoke"
```

To run only the `@sprint101` tests:
```bash
npx playwright test --grep "@sprint101"
```

### Repeat a Test Suite/File Multiple Times
```bash
npx playwright test tests/retry_test.spec.ts --repeat-each=2
```

### Update Visual Comparison Snapshots
If you make intentional UI changes and need to update the baseline screenshots:
```bash
npx playwright test --update-snapshots
```

### View Test Reports
After running the tests, view the HTML report with:
```bash
npx playwright show-report
```

---

## ⚙️ Configuration Details (`playwright.config.ts`)

- **Global Timeout**: 5 minutes (`5 * 60 * 1000` ms)
- **Expect Assertion Timeout**: 10 seconds (`10000` ms)
- **Workers**: Run in parallel, adjusted based on the CI environment.
- **Browsers**: Chromium, Firefox, WebKit (Safari).
- **Reporters**: HTML reporter enabled.
