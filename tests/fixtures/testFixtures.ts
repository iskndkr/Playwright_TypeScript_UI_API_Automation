import { test as base } from '@playwright/test';

type MyFixtures = {
  // Add your custom fixtures here
  // Example: customPage: Page;
};

export const test = base.extend<MyFixtures>({
  // Define your fixtures here
  // Example:
  // customPage: async ({ page }, use) => {
  //   // Setup
  //   await page.goto('https://example.com');
  //   await use(page);
  //   // Teardown
  // },
});

export { expect } from '@playwright/test';
