import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {
  readonly commentTextarea: Locator;
  readonly placeOrderButton: Locator;
  readonly deliveryAddress: Locator;
  readonly billingAddress: Locator;

  constructor(page: Page) {
    super(page);
    this.commentTextarea = page.locator('textarea[name="message"]');
    this.placeOrderButton = page.locator('a[href="/payment"]');
    this.deliveryAddress = page.locator('#address_delivery');
    this.billingAddress = page.locator('#address_invoice');
  }

  async addComment(comment: string) {
    await this.commentTextarea.fill(comment);
  }

  async placeOrder() {
    await this.placeOrderButton.click();
  }

  async getDeliveryAddress(): Promise<string> {
    return await this.deliveryAddress.textContent() || '';
  }

  async getBillingAddress(): Promise<string> {
    return await this.billingAddress.textContent() || '';
  }
}
