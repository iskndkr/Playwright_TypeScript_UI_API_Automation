import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class AccountCreatedPage extends BasePage {
  readonly accountCreatedTitle: Locator;
  readonly continueButton: Locator;

  constructor(page: Page) {
    super(page);
    this.accountCreatedTitle = page.locator('h2:has-text("Account Created")');
    this.continueButton = page.locator('a[data-qa="continue-button"]');
  }

  async clickContinue() {
    await this.continueButton.click();
  }

  async verifyAccountCreated() {
    await this.accountCreatedTitle.waitFor({ state: 'visible' });
  }
}
