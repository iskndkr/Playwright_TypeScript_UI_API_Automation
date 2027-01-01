import { test, expect } from '@fixtures/testFixtures';
import { HomePage } from '../../pages/HomePage';
import { LoginPage } from '../../pages/LoginPage';
import { SignupPage } from '../../pages/SignupPage';
import { AccountCreatedPage } from '../../pages/AccountCreatedPage';
import { generateUniqueEmail, loadTestData } from '../../utils/helpers';

test.describe('Authentication Tests', () => {
  let homePage: HomePage;
  let loginPage: LoginPage;
  let signupPage: SignupPage;
  let accountCreatedPage: AccountCreatedPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    loginPage = new LoginPage(page);
    signupPage = new SignupPage(page);
    accountCreatedPage = new AccountCreatedPage(page);
  });

  test('should display login page correctly', async ({ page }) => {
    await homePage.goto();
    await homePage.clickLogin();

    await expect(page).toHaveURL(/.*login/);
    await expect(loginPage.loginEmailInput).toBeVisible();
    await expect(loginPage.signupNameInput).toBeVisible();
  });

  test('should register a new user successfully', async ({ page }) => {
    const userData = loadTestData('users.json').validUser;
    const uniqueEmail = generateUniqueEmail('newuser');

    // Navigate to signup page
    await homePage.goto();
    await homePage.clickLogin();

    // Fill signup form
    await loginPage.signup(userData.name, uniqueEmail);

    // Wait for signup page
    await expect(page).toHaveURL(/.*signup/);

    // Fill account information
    await signupPage.fillAccountInformation(
      userData.password,
      userData.dateOfBirth.day,
      userData.dateOfBirth.month,
      userData.dateOfBirth.year
    );

    // Fill address information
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

    // Submit signup
    await signupPage.submitSignup();

    // Verify account created
    await expect(accountCreatedPage.accountCreatedTitle).toBeVisible();

    // Click continue
    await accountCreatedPage.clickContinue();

    // Verify user is logged in
    await expect(homePage.loggedInUserText).toBeVisible();
  });

  test('should not allow registration with existing email', async ({ page }) => {
    const userData = loadTestData('users.json').validUser;

    // Use a fixed email for this test
    const existingEmail = `existing_${Date.now()}@test.com`;

    // First registration
    await homePage.goto();
    await homePage.clickLogin();
    await loginPage.signup(userData.name, existingEmail);

    // If we reach signup page, complete registration
    if (page.url().includes('signup')) {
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
      await accountCreatedPage.clickContinue();
      await homePage.clickLogout();
    }

    // Try to register again with same email
    await homePage.clickLogin();
    await loginPage.signup(userData.name, existingEmail);

    // Verify error message
    await expect(loginPage.signupErrorMessage).toBeVisible();
    const errorText = await loginPage.getSignupErrorMessage();
    expect(errorText).toContain('Email Address already exist!');
  });

  test('should login with valid credentials', async ({ page }) => {
    const userData = loadTestData('users.json').validUser;
    const uniqueEmail = generateUniqueEmail('loginuser');

    // First create an account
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
    await accountCreatedPage.clickContinue();

    // Logout
    await homePage.clickLogout();

    // Now login
    await loginPage.goto();
    await loginPage.login(uniqueEmail, userData.password);

    // Verify logged in
    await expect(homePage.loggedInUserText).toBeVisible();
    const username = await homePage.getLoggedInUsername();
    expect(username).toBe(userData.name);
  });

  test('should show error for invalid credentials', async ({ page }) => {
    await loginPage.goto();
    await loginPage.login('invalid@email.com', 'wrongpassword');

    // Verify error message
    await expect(loginPage.loginErrorMessage).toBeVisible();
    const errorText = await loginPage.getErrorMessage();
    expect(errorText).toContain('Your email or password is incorrect!');
  });

  test('should logout successfully', async ({ page }) => {
    const userData = loadTestData('users.json').validUser;
    const uniqueEmail = generateUniqueEmail('logoutuser');

    // Create and login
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
    await accountCreatedPage.clickContinue();

    // Verify logged in
    await expect(homePage.loggedInUserText).toBeVisible();

    // Logout
    await homePage.clickLogout();

    // Verify redirected to login page
    await expect(page).toHaveURL(/.*login/);
  });
});
