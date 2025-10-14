import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly cartProducts: Locator;
  readonly proceedToCheckoutButton: Locator;
  readonly deleteProductButtons: Locator;
  readonly productPrices: Locator;
  readonly productQuantities: Locator;
  readonly productTotalPrices: Locator;

  constructor(page: Page) {
    super(page);
    this.cartProducts = page.locator('#cart_info_table tbody tr');
    this.proceedToCheckoutButton = page.locator('a:has-text("Proceed To Checkout")');
    this.deleteProductButtons = page.locator('.cart_quantity_delete');
    this.productPrices = page.locator('.cart_price p');
    this.productQuantities = page.locator('.cart_quantity button');
    this.productTotalPrices = page.locator('.cart_total_price');
  }

  async goto() {
    await this.page.goto('/view_cart');
  }

  async getCartItemsCount(): Promise<number> {
    return await this.cartProducts.count();
  }

  async proceedToCheckout() {
    await this.proceedToCheckoutButton.click();
  }

  async deleteProductByIndex(index: number) {
    await this.deleteProductButtons.nth(index).click();
  }

  async getProductQuantity(index: number): Promise<number> {
    const quantity = await this.productQuantities.nth(index).textContent();
    return parseInt(quantity || '0');
  }

  async getProductPrice(index: number): Promise<string> {
    return await this.productPrices.nth(index).textContent() || '';
  }

  async getProductTotalPrice(index: number): Promise<string> {
    return await this.productTotalPrices.nth(index).textContent() || '';
  }

  async isCartEmpty(): Promise<boolean> {
    const count = await this.getCartItemsCount();
    return count === 0;
  }
}
