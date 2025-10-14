import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { LoginPage } from '../../pages/LoginPage';
import { SignupPage } from '../../pages/SignupPage';
import { ProductsPage } from '../../pages/ProductsPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutPage } from '../../pages/CheckoutPage';
import { PaymentPage } from '../../pages/PaymentPage';
import { generateUniqueEmail, loadTestData } from '../../utils/helpers';

test.describe('Checkout Process Tests', () => {
  let homePage: HomePage;
  let loginPage: LoginPage;
  let signupPage: SignupPage;
  let productsPage: ProductsPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;
  let paymentPage: PaymentPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    loginPage = new LoginPage(page);
    signupPage = new SignupPage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);
    paymentPage = new PaymentPage(page);
  });

  test('should complete full checkout process with new user', async ({ page }) => {
    const userData = loadTestData('users.json').validUser;
    const paymentData = loadTestData('payment.json').validCard;
    const uniqueEmail = generateUniqueEmail('checkout');

    // 1. Create new account
    await homePage.goto();
    await homePage.clickLogin();
    await loginPage.signup(userData.name, uniqueEmail);

    await signupPage.fillAccountInformation(
      userData.password,
      userData.dateOfBirth.day,
      userData.dateOfBirth.month,
      userData.dateOfBirth.year
    );

    await signupPage.fillAddressInformation(
      userData.firstName,
      userData.lastName,
      userData.company,
      userData.address1,
      userData.address2,
      userData.country,
      userData.state,
      userData.city,
      userData.zipcode,
      userData.mobileNumber
    );

    await signupPage.submitSignup();
    await page.locator('a[data-qa="continue-button"]').click();

    // 2. Add product to cart
    await homePage.clickProducts();
    await productsPage.addProductToCartByIndex(0);
    await productsPage.viewCart();

    // 3. Proceed to checkout
    await cartPage.proceedToCheckout();

    // 4. Verify checkout page
    await expect(page).toHaveURL(/.*checkout/);
    await expect(checkoutPage.deliveryAddress).toBeVisible();
    await expect(checkoutPage.billingAddress).toBeVisible();

    // 5. Add comment and place order
    await checkoutPage.addComment('Please deliver before 5 PM');
    await checkoutPage.placeOrder();

    // 6. Fill payment details
    await expect(page).toHaveURL(/.*payment/);
    await paymentPage.fillPaymentDetails(
      paymentData.nameOnCard,
      paymentData.cardNumber,
      paymentData.cvc,
      paymentData.expiryMonth,
      paymentData.expiryYear
    );

    // 7. Confirm payment
    await paymentPage.confirmPayment();

    // 8. Verify order success
    await page.waitForTimeout(2000);
    const successMessage = await page.locator('p').first().textContent();
    expect(successMessage).toContain('Congratulations! Your order has been confirmed!');
  });

  test('should prompt login when checking out as guest', async ({ page }) => {
    // Add product to cart without login
    await productsPage.goto();
    await productsPage.addProductToCartByIndex(0);
    await productsPage.viewCart();

    // Try to proceed to checkout
    await cartPage.proceedToCheckout();

    // Verify modal or redirect to login
    const modalOrLoginVisible = await page.locator('text=/Register|Login/').isVisible();
    expect(modalOrLoginVisible).toBeTruthy();
  });

  test('should display correct delivery address in checkout', async ({ page }) => {
    const userData = loadTestData('users.json').validUser;
    const uniqueEmail = generateUniqueEmail('addresscheck');

    // Create account with specific address
    await homePage.goto();
    await homePage.clickLogin();
    await loginPage.signup(userData.name, uniqueEmail);

    await signupPage.fillAccountInformation(
      userData.password,
      userData.dateOfBirth.day,
      userData.dateOfBirth.month,
      userData.dateOfBirth.year
    );

    await signupPage.fillAddressInformation(
      userData.firstName,
      userData.lastName,
      userData.company,
      userData.address1,
      userData.address2,
      userData.country,
      userData.state,
      userData.city,
      userData.zipcode,
      userData.mobileNumber
    );

    await signupPage.submitSignup();
    await page.locator('a[data-qa="continue-button"]').click();

    // Add product and checkout
    await homePage.clickProducts();
    await productsPage.addProductToCartByIndex(0);
    await productsPage.viewCart();
    await cartPage.proceedToCheckout();

    // Verify address contains expected data
    const deliveryAddress = await checkoutPage.getDeliveryAddress();
    expect(deliveryAddress).toContain(userData.firstName);
    expect(deliveryAddress).toContain(userData.address1);
    expect(deliveryAddress).toContain(userData.city);
  });

  test('should display order summary in checkout', async ({ page }) => {
    const userData = loadTestData('users.json').validUser;
    const uniqueEmail = generateUniqueEmail('ordersummary');

    // Create account
    await homePage.goto();
    await homePage.clickLogin();
    await loginPage.signup(userData.name, uniqueEmail);

    await signupPage.fillAccountInformation(
      userData.password,
      userData.dateOfBirth.day,
      userData.dateOfBirth.month,
      userData.dateOfBirth.year
    );

    await signupPage.fillAddressInformation(
      userData.firstName,
      userData.lastName,
      userData.company,
      userData.address1,
      userData.address2,
      userData.country,
      userData.state,
      userData.city,
      userData.zipcode,
      userData.mobileNumber
    );

    await signupPage.submitSignup();
    await page.locator('a[data-qa="continue-button"]').click();

    // Add products
    await homePage.clickProducts();
    await productsPage.addProductToCartByIndex(0);
    await productsPage.continueShopping();
    await page.waitForTimeout(500);
    await productsPage.addProductToCartByIndex(1);
    await productsPage.viewCart();

    // Get cart items count
    const cartItemsCount = await cartPage.getCartItemsCount();

    // Proceed to checkout
    await cartPage.proceedToCheckout();

    // Verify order summary
    const checkoutItems = await page.locator('#cart_info_table tbody tr').count();
    expect(checkoutItems).toBe(cartItemsCount);
  });

  test('should allow adding comment in checkout', async ({ page }) => {
    const userData = loadTestData('users.json').validUser;
    const uniqueEmail = generateUniqueEmail('comment');
    const testComment = 'This is a test comment for delivery instructions';

    // Create account
    await homePage.goto();
    await homePage.clickLogin();
    await loginPage.signup(userData.name, uniqueEmail);

    await signupPage.fillAccountInformation(
      userData.password,
      userData.dateOfBirth.day,
      userData.dateOfBirth.month,
      userData.dateOfBirth.year
    );

    await signupPage.fillAddressInformation(
      userData.firstName,
      userData.lastName,
      userData.company,
      userData.address1,
      userData.address2,
      userData.country,
      userData.state,
      userData.city,
      userData.zipcode,
      userData.mobileNumber
    );

    await signupPage.submitSignup();
    await page.locator('a[data-qa="continue-button"]').click();

    // Add product and checkout
    await homePage.clickProducts();
    await productsPage.addProductToCartByIndex(0);
    await productsPage.viewCart();
    await cartPage.proceedToCheckout();

    // Add comment
    await checkoutPage.addComment(testComment);

    // Verify comment was added
    const commentValue = await checkoutPage.commentTextarea.inputValue();
    expect(commentValue).toBe(testComment);
  });

  test('should navigate to payment page after placing order', async ({ page }) => {
    const userData = loadTestData('users.json').validUser;
    const uniqueEmail = generateUniqueEmail('payment');

    // Create account
    await homePage.goto();
    await homePage.clickLogin();
    await loginPage.signup(userData.name, uniqueEmail);

    await signupPage.fillAccountInformation(
      userData.password,
      userData.dateOfBirth.day,
      userData.dateOfBirth.month,
      userData.dateOfBirth.year
    );

    await signupPage.fillAddressInformation(
      userData.firstName,
      userData.lastName,
      userData.company,
      userData.address1,
      userData.address2,
      userData.country,
      userData.state,
      userData.city,
      userData.zipcode,
      userData.mobileNumber
    );

    await signupPage.submitSignup();
    await page.locator('a[data-qa="continue-button"]').click();

    // Add product and checkout
    await homePage.clickProducts();
    await productsPage.addProductToCartByIndex(0);
    await productsPage.viewCart();
    await cartPage.proceedToCheckout();
    await checkoutPage.placeOrder();

    // Verify payment page
    await expect(page).toHaveURL(/.*payment/);
    await expect(paymentPage.nameOnCardInput).toBeVisible();
    await expect(paymentPage.cardNumberInput).toBeVisible();
  });
});
