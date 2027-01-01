import { test, expect } from '@fixtures/testFixtures';
import { HomePage } from '../../pages/HomePage';
import { ProductsPage } from '../../pages/ProductsPage';
import { loadTestData } from '../../utils/helpers';

test.describe('Product Tests', () => {
  let homePage: HomePage;
  let productsPage: ProductsPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    productsPage = new ProductsPage(page);
  });

  test('should display products page', async ({ page }) => {
    await homePage.goto();
    await homePage.clickProducts();

    await expect(page).toHaveURL(/.*products/);
    await expect(page.locator('.features_items')).toBeVisible();
  });

  test('should display all products', async ({ page }) => {
    await productsPage.goto();

    const productsCount = await productsPage.getProductsCount();
    expect(productsCount).toBeGreaterThan(0);
  });

  test('should search for products', async ({ page }) => {
    const testData = loadTestData('products.json');
    const searchQuery = testData.searchQueries.tshirt;

    await productsPage.goto();
    await productsPage.searchProduct(searchQuery);

    // Wait for search results
    await expect(page.locator('.features_items .title')).toHaveText(/searched products/i);

    // Verify searched products are displayed
    await expect(page.locator('.features_items')).toBeVisible();
    const productsCount = await productsPage.getProductsCount();
    expect(productsCount).toBeGreaterThan(0);

    // Verify search results contain the search query
    const firstProductName = await productsPage.getProductNameByIndex(0);
    expect(firstProductName.toLowerCase()).toContain(searchQuery.toLowerCase());
  });

  test('should view product details', async ({ page }) => {
    await productsPage.goto();

    // Get first product name
    const firstProductName = await productsPage.getProductNameByIndex(0);

    // Click view product
    await productsPage.viewProductDetailsByIndex(0);

    // Verify product details page
    await expect(page).toHaveURL(/.*product_details/);
    await expect(page.locator('.product-information')).toBeVisible();

    // Verify product name is displayed
    const productName = await page.locator('.product-information h2').textContent();
    expect(productName).toBeTruthy();
  });

  test('should add product to cart from products page', async ({ page }) => {
    await productsPage.goto();

    // Add first product to cart
    await productsPage.addProductToCartByIndex(0);

    // Wait for modal to appear
    await expect(productsPage.continueShoppingButton).toBeVisible();

    // Verify success message
    const successMessage = await page.locator('h4.modal-title').textContent();
    expect(successMessage).toContain('Added!');

    // Continue shopping
    await productsPage.continueShopping();
  });

  test('should add multiple products to cart', async ({ page }) => {
    await productsPage.goto();

    // Add first product
    await productsPage.addProductToCartByIndex(0);
    await productsPage.continueShopping();

    // Add second product
    await productsPage.addProductToCartByIndex(1);
    await productsPage.continueShopping();

    // Go to cart
    await homePage.clickCart();

    // Verify cart has 2 items
    await expect(page).toHaveURL(/.*view_cart/);
    const cartItems = await page.locator('#cart_info_table tbody tr').count();
    expect(cartItems).toBe(2);
  });

  test('should display product price and details', async ({ page }) => {
    await productsPage.goto();

    // Get product details
    const productName = await productsPage.getProductNameByIndex(0);
    const productPrice = await productsPage.getProductPriceByIndex(0);

    // Verify product has name and price
    expect(productName.length).toBeGreaterThan(0);
    expect(productPrice).toContain('Rs.');
  });

  test('should search for non-existent product', async ({ page }) => {
    await productsPage.goto();
    await productsPage.searchProduct('NonExistentProduct12345');

    // Wait for search results
    await expect(page.locator('.features_items .title')).toHaveText(/searched products/i);

    // Verify no products found or empty results
    const productsCount = await productsPage.getProductsCount();
    expect(productsCount).toBe(0);
  });

  test('should navigate back to products from product details', async ({ page }) => {
    await productsPage.goto();

    // View product details
    await productsPage.viewProductDetailsByIndex(0);
    await expect(page).toHaveURL(/.*product_details/);

    // Navigate back
    await page.goBack();

    // Verify back on products page
    await expect(page).toHaveURL(/.*products/);
    await expect(page.locator('.features_items')).toBeVisible();
  });
});
