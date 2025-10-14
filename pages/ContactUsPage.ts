import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ContactUsPage extends BasePage {
  // Form elements
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly subjectInput: Locator;
  readonly messageTextarea: Locator;
  readonly uploadFileInput: Locator;
  readonly submitButton: Locator;
  readonly successMessage: Locator;

  constructor(page: Page) {
    super(page);

    // Locator'ları tanımlıyoruz
    this.nameInput = page.locator('input[data-qa="name"]');
    this.emailInput = page.locator('input[data-qa="email"]');
    this.subjectInput = page.locator('input[data-qa="subject"]');
    this.messageTextarea = page.locator('textarea[data-qa="message"]');
    this.uploadFileInput = page.locator('input[name="upload_file"]');
    this.submitButton = page.locator('input[data-qa="submit-button"]');
    this.successMessage = page.locator('.status.alert-success');
  }

  async goto() {
    await this.page.goto('/contact_us');
  }

  /**
   * Contact formu doldurur
   */
  async fillContactForm(name: string, email: string, subject: string, message: string) {
    await this.nameInput.fill(name);
    await this.emailInput.fill(email);
    await this.subjectInput.fill(subject);
    await this.messageTextarea.fill(message);
  }

  /**
   * Formu submit eder
   */
  async submitForm() {
    await this.submitButton.click();
  }

  /**
   * Alert/Dialog'u kabul eder (OK'a basar)
   */
  async acceptAlert() {
    // Playwright otomatik olarak alert'leri handle eder
    // Ama manuel control istiyorsak:
    this.page.on('dialog', dialog => dialog.accept());
  }

  /**
   * Success mesajını kontrol eder
   */
  async isSuccessMessageVisible(): Promise<boolean> {
    return await this.successMessage.isVisible();
  }

  /**
   * Success mesaj metnini alır
   */
  async getSuccessMessage(): Promise<string> {
    return await this.successMessage.textContent() || '';
  }
}
