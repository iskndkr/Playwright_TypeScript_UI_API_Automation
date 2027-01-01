import { test as base } from '@playwright/test';

export const test = base.extend({
  // Google ads can cover the page header and block clicks, so they are not loaded.
  page: async ({ page }, use) => {
    await page.route(/googlesyndication\.com|doubleclick\.net/, (route) => route.abort());
    await use(page);
  },
});

export { expect } from '@playwright/test';
