# Playwright TypeScript UI & API Automation

A comprehensive test automation framework built with Playwright and TypeScript for UI and API testing.

## Features

- **UI Testing**: End-to-end browser automation tests
- **API Testing**: RESTful API testing capabilities
- **Page Object Model**: Maintainable and scalable test architecture
- **Multi-browser Support**: Test across Chromium, Firefox, and WebKit
- **Ads**: Google ads on the demo site are blocked, because they can cover the page header and stop clicks
- **Parallel Execution**: Fast test execution with parallel test runners
- **Detailed Reporting**: HTML reports with screenshots and traces
- **TypeScript**: Strong typing and better IDE support

## Project Structure

```
playwright_automation_project/
├── tests/
│   ├── ui/              # UI test suites
│   │   ├── auth.spec.ts
│   │   ├── cart.spec.ts
│   │   ├── checkout.spec.ts
│   │   ├── contact-us.spec.ts
│   │   └── products.spec.ts
│   └── api/             # API test suites
│       ├── products-api.spec.ts
│       └── user-api.spec.ts
├── pages/               # Page Object Model classes
├── utils/               # Utility functions and helpers
├── config/              # Configuration files
├── test-data/           # Test data files
├── .github/workflows/   # GitHub Actions workflow
├── .env.example         # Example environment variables
├── playwright.config.ts # Playwright configuration
├── tsconfig.json        # TypeScript configuration
└── .env                 # Environment variables (gitignored)
```

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn package manager

## Installation

### 1. Clone the repository:
```bash
git clone https://github.com/iskndkr/Playwright_TypeScript_UI_API_Automation.git
cd playwright_automation_project
```

### 2. Install dependencies:
```bash
npm install
```

### 3. Install Playwright browsers:
```bash
npx playwright install
```

### 4. Configure environment variables:
Copy the example file and change the values if you need to:
```bash
cp .env.example .env
```

Set `HEADLESS=false` to see the browser while the tests run.

## Running Tests

### Run all tests:
```bash
npm test
```

### Run tests in headed mode (browser visible):
```bash
npm run test:headed
```

### Run tests in UI mode (interactive):
```bash
npm run test:ui
```

### Run tests in debug mode:
```bash
npm run test:debug
```

### Run tests on specific browsers:
```bash
npm run test:chromium
npm run test:firefox
npm run test:webkit
```

### View test reports:
```bash
npm run report
```

## Configuration

The framework is configured to run tests with the following settings:

- **Base URL**: `https://automationexercise.com`
- **Browser Mode**: Headless by default (`HEADLESS=false` shows the browser)
- **Viewport**: Maximized window
- **Parallel Execution**: Disabled (can be enabled in config)
- **Screenshots**: Captured on test failure
- **Videos**: Recorded on test failure
- **Traces**: Captured on first retry

You can modify these settings in [playwright.config.ts](playwright.config.ts).

## Writing Tests

### UI Test Example:
```typescript
import { test, expect } from '@playwright/test';

test('example UI test', async ({ page }) => {
  await page.goto('https://automationexercise.com');
  await expect(page).toHaveTitle(/Automation Exercise/);
});
```

### Page Object Model Example:
```typescript
import { BasePage } from '@pages/BasePage';

export class LoginPage extends BasePage {
  async login(username: string, password: string) {
    await this.page.fill('#username', username);
    await this.page.fill('#password', password);
    await this.page.click('button[type="submit"]');
  }
}
```

### API Test Example:
```typescript
import { test, expect } from '@playwright/test';

test('example API test', async ({ request }) => {
  const response = await request.get('https://api.example.com/users');
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body).toHaveProperty('users');
});
```

## Code Generation

Use Playwright's code generation feature to create tests interactively:
```bash
npm run codegen
```

## Best Practices

1. **Use Page Object Model**: Encapsulate page elements and actions in separate classes
2. **Separate test data**: Store test data in the `test-data` folder
3. **Use fixtures**: Leverage Playwright fixtures for setup/teardown operations
4. **Environment variables**: Store sensitive information in `.env` file
5. **Parallel testing**: Enable `fullyParallel: true` for better performance
6. **Use traces**: Keep trace enabled for debugging failed tests
7. **Descriptive test names**: Write clear, descriptive test names and descriptions
8. **Assertions**: Use Playwright's built-in assertions for better test stability

## CI/CD Integration

The [GitHub Actions workflow](.github/workflows/playwright.yml) runs the tests in Chromium on every push and pull request to `main`, and can be started by hand. The HTML report is kept as an artifact for 14 days. On CI:
- Tests run with 2 retries on failure
- Parallel execution is disabled for stability
- `test.only` is forbidden to prevent accidental commits

## Resources

- [Playwright Documentation](https://playwright.dev/)
- [Playwright API Reference](https://playwright.dev/docs/api/class-playwright)
- [Best Practices](https://playwright.dev/docs/best-practices)
- [TypeScript Guide](https://playwright.dev/docs/test-typescript)

## License

ISC
