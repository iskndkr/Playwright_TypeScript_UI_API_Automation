import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly productsList: Locator;
  readonly addToCartButtons: Locator;
  readonly viewProductLinks: Locator;
  readonly continueShoppingButton: Locator;
  readonly viewCartLink: Locator;

  constructor(page: Page) {
    super(page);
    this.searchInput = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');
    this.productsList = page.locator('.features_items .col-sm-4');
    this.addToCartButtons = page.locator('.product-overlay .add-to-cart');
    this.viewProductLinks = page.locator('a[href*="/product_details"]');
    this.continueShoppingButton = page.locator('button.btn-success:has-text("Continue Shopping")');
    this.viewCartLink = page.locator('u:has-text("View Cart")');
  }

  async goto() {
    await this.page.goto('/products');
  }

  async searchProduct(productName: string) {
    await this.searchInput.fill(productName);
    await this.searchButton.click();
  }

  async getProductsCount(): Promise<number> {
    return await this.productsList.count();
  }

  async addProductToCartByIndex(index: number) {
    const product = this.productsList.nth(index);
    await product.hover();
    // Each card has two "Add to cart" buttons; the overlay one is shown on hover
    await product.locator('.product-overlay .add-to-cart').click();
    await this.continueShoppingButton.waitFor({ state: 'visible' });
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
    // The next product can only be clicked once the modal has closed
    await this.continueShoppingButton.waitFor({ state: 'hidden' });
  }

  async viewCart() {
    await this.viewCartLink.click();
    await this.page.waitForURL('**/view_cart');
  }

  async getProductNameByIndex(index: number): Promise<string> {
    const product = this.productsList.nth(index);
    return await product.locator('.productinfo p').textContent() || '';
  }

  async getProductPriceByIndex(index: number): Promise<string> {
    const product = this.productsList.nth(index);
    return await product.locator('.productinfo h2').textContent() || '';
  }

  async viewProductDetailsByIndex(index: number) {
    await this.viewProductLinks.nth(index).click();
  }
}
