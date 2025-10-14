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
    await product.locator('.add-to-cart').click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }

  async viewCart() {
    await this.viewCartLink.click();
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
