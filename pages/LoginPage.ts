import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly loginEmailInput: Locator;
  readonly loginPasswordInput: Locator;
  readonly loginButton: Locator;
  readonly signupNameInput: Locator;
  readonly signupEmailInput: Locator;
  readonly signupButton: Locator;
  readonly loginErrorMessage: Locator;
  readonly signupErrorMessage: Locator;

  constructor(page: Page) {
    super(page);
    // Login form elements
    this.loginEmailInput = page.locator('input[data-qa="login-email"]');
    this.loginPasswordInput = page.locator('input[data-qa="login-password"]');
    this.loginButton = page.locator('button[data-qa="login-button"]');

    // Signup form elements
    this.signupNameInput = page.locator('input[data-qa="signup-name"]');
    this.signupEmailInput = page.locator('input[data-qa="signup-email"]');
    this.signupButton = page.locator('button[data-qa="signup-button"]');

    // Error messages
    this.loginErrorMessage = page.locator('p[style*="color: red"]');
    this.signupErrorMessage = page.locator('p[style*="color: red"]');
  }

  async goto() {
    await this.page.goto('/login');
  }

  async login(email: string, password: string) {
    await this.loginEmailInput.fill(email);
    await this.loginPasswordInput.fill(password);
    await this.loginButton.click();
  }

  async signup(name: string, email: string) {
    await this.signupNameInput.fill(name);
    await this.signupEmailInput.fill(email);
    await this.signupButton.click();
  }

  async getErrorMessage(): Promise<string> {
    return await this.loginErrorMessage.textContent() || '';
  }

  async getSignupErrorMessage(): Promise<string> {
    return await this.signupErrorMessage.textContent() || '';
  }

  async isErrorVisible(): Promise<boolean> {
    return await this.loginErrorMessage.isVisible();
  }

  async isSignupErrorVisible(): Promise<boolean> {
    return await this.signupErrorMessage.isVisible();
  }
}
