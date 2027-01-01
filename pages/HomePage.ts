import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly loginLink: Locator;
  readonly signupLink: Locator;
  readonly productsLink: Locator;
  readonly cartLink: Locator;
  readonly logoutLink: Locator;
  readonly loggedInUserText: Locator;

  constructor(page: Page) {
    super(page);
    this.loginLink = page.locator('a[href="/login"]');
    this.signupLink = page.locator('a[href="/login"]');
    this.productsLink = page.locator('#header a[href="/products"]');
    this.cartLink = page.locator('#header a[href="/view_cart"]');
    this.logoutLink = page.locator('a[href="/logout"]');
    this.loggedInUserText = page.locator('li:has-text("Logged in as")');
  }

  async goto() {
    await this.page.goto('/');
  }

  async clickLogin() {
    await this.loginLink.click();
  }

  async clickProducts() {
    await this.productsLink.click();
  }

  async clickCart() {
    await this.cartLink.click();
  }

  async clickLogout() {
    await this.logoutLink.click();
  }

  async isLoggedIn(): Promise<boolean> {
    return await this.loggedInUserText.isVisible();
  }

  async getLoggedInUsername(): Promise<string> {
    const text = await this.loggedInUserText.textContent();
    return text?.replace('Logged in as ', '').trim() || '';
  }
}
