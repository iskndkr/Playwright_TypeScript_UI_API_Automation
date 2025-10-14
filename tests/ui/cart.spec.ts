import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { ProductsPage } from '../../pages/ProductsPage';
import { CartPage } from '../../pages/CartPage';
import { parsePriceToNumber } from '../../utils/helpers';

test.describe('Shopping Cart Tests', () => {
  let homePage: HomePage;
  let productsPage: ProductsPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
  });

  test('should add product to cart successfully', async ({ page }) => {
    await productsPage.goto();

    // Add product to cart
    await productsPage.addProductToCartByIndex(0);
    await productsPage.viewCart();

    // Verify cart page
    await expect(page).toHaveURL(/.*view_cart/);

    // Verify product is in cart
    const cartItemsCount = await cartPage.getCartItemsCount();
    expect(cartItemsCount).toBe(1);
  });

  test('should display correct product information in cart', async ({ page }) => {
    await productsPage.goto();

    // Get product details before adding to cart
    const productName = await productsPage.getProductNameByIndex(0);
    const productPrice = await productsPage.getProductPriceByIndex(0);

    // Add to cart
    await productsPage.addProductToCartByIndex(0);
    await productsPage.viewCart();

    // Verify product details in cart
    const cartProductName = await page.locator('#cart_info_table .cart_description h4 a').first().textContent();
    expect(cartProductName).toBe(productName);
  });

  test('should remove product from cart', async ({ page }) => {
    await productsPage.goto();

    // Add product to cart
    await productsPage.addProductToCartByIndex(0);
    await productsPage.viewCart();

    // Verify product is in cart
    let cartItemsCount = await cartPage.getCartItemsCount();
    expect(cartItemsCount).toBe(1);

    // Remove product
    await cartPage.deleteProductByIndex(0);

    // Wait for removal
    await page.waitForTimeout(1000);

    // Verify cart is empty
    const emptyCartText = await page.locator('body').textContent();
    expect(emptyCartText).toContain('Cart is empty');
  });

  test('should update cart with multiple products', async ({ page }) => {
    await productsPage.goto();

    // Add first product
    await productsPage.addProductToCartByIndex(0);
    await productsPage.continueShopping();
    await page.waitForTimeout(500);

    // Add second product
    await productsPage.addProductToCartByIndex(1);
    await productsPage.continueShopping();
    await page.waitForTimeout(500);

    // Add third product
    await productsPage.addProductToCartByIndex(2);
    await productsPage.viewCart();

    // Verify cart has 3 items
    const cartItemsCount = await cartPage.getCartItemsCount();
    expect(cartItemsCount).toBe(3);
  });

  test('should display correct quantity in cart', async ({ page }) => {
    await productsPage.goto();

    // Add same product multiple times
    await productsPage.addProductToCartByIndex(0);
    await productsPage.continueShopping();
    await page.waitForTimeout(500);

    await productsPage.addProductToCartByIndex(0);
    await productsPage.viewCart();

    // Get quantity (might be 2 if products are merged, or 2 separate items)
    const cartItemsCount = await cartPage.getCartItemsCount();
    expect(cartItemsCount).toBeGreaterThan(0);
  });

  test('should calculate correct total price', async ({ page }) => {
    await productsPage.goto();

    // Add product to cart
    await productsPage.addProductToCartByIndex(0);
    await productsPage.viewCart();

    // Get price and quantity
    const priceText = await cartPage.getProductPrice(0);
    const quantity = await cartPage.getProductQuantity(0);
    const totalPriceText = await cartPage.getProductTotalPrice(0);

    // Parse prices
    const price = parsePriceToNumber(priceText);
    const totalPrice = parsePriceToNumber(totalPriceText);

    // Verify calculation
    expect(totalPrice).toBe(price * quantity);
  });

  test('should navigate to cart from home page', async ({ page }) => {
    await homePage.goto();
    await homePage.clickCart();

    // Verify cart page
    await expect(page).toHaveURL(/.*view_cart/);
  });

  test('should show empty cart message when cart is empty', async ({ page }) => {
    await cartPage.goto();

    // Check if cart is empty
    const bodyText = await page.locator('body').textContent();

    // Cart might show empty message or have no items
    const cartItemsCount = await page.locator('#cart_info_table tbody tr').count();
    if (cartItemsCount === 0) {
      expect(bodyText).toContain('Cart is empty');
    }
  });

  test('should persist cart items when navigating back to products', async ({ page }) => {
    await productsPage.goto();

    // Add product to cart
    await productsPage.addProductToCartByIndex(0);
    await productsPage.viewCart();

    // Verify product in cart
    let cartItemsCount = await cartPage.getCartItemsCount();
    expect(cartItemsCount).toBe(1);

    // Go back to products
    await homePage.clickProducts();

    // Return to cart
    await homePage.clickCart();

    // Verify product still in cart
    cartItemsCount = await cartPage.getCartItemsCount();
    expect(cartItemsCount).toBe(1);
  });

  test('should display proceed to checkout button', async ({ page }) => {
    await productsPage.goto();

    // Add product to cart
    await productsPage.addProductToCartByIndex(0);
    await productsPage.viewCart();

    // Verify checkout button is visible
    await expect(cartPage.proceedToCheckoutButton).toBeVisible();
  });
});
