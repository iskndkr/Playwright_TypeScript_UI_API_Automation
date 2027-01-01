import { test, expect } from '@fixtures/testFixtures';
import { ContactUsPage } from '../../pages/ContactUsPage';

/**
 * EXPLANATION: test.describe() - Groups related tests together
 * Appears under "Contact Us Tests" heading in reports
 */
test.describe('Contact Us Tests', () => {
  let contactUsPage: ContactUsPage;

  test.beforeEach(async ({ page }) => {
    contactUsPage = new ContactUsPage(page);

    // Navigate to contact page before each test
    await contactUsPage.goto();
  });


  test('should display contact us form', async ({ page }) => {
    await expect(page).toHaveURL(/.*contact_us/);

    // Verify that form elements are visible
    await expect(contactUsPage.nameInput).toBeVisible();
    await expect(contactUsPage.emailInput).toBeVisible();
    await expect(contactUsPage.subjectInput).toBeVisible();
    await expect(contactUsPage.messageTextarea).toBeVisible();
    await expect(contactUsPage.submitButton).toBeVisible();
  });


  test('should submit contact form successfully', async ({ page }) => {
    const testData = {
      name: 'Test User',
      email: 'testuser@example.com',
      subject: 'Test Subject',
      message: 'This is a test message for contact form.'
    };

    // Dialog (alert) handler - to accept automatically
    page.on('dialog', dialog => {
      console.log(`Dialog message: ${dialog.message()}`);
      dialog.accept();
    });

    await contactUsPage.fillContactForm(
      testData.name,
      testData.email,
      testData.subject,
      testData.message
    );

    // Click the submit button
    await contactUsPage.submitForm();

    // Verify that success message is visible
    await expect(contactUsPage.successMessage).toBeVisible();

    // Verify that success message contains correct text
    const successText = await contactUsPage.getSuccessMessage();
    expect(successText).toContain('Success');
  });

 
  test('should not submit empty form', async ({ page }) => {
    const currentUrl = page.url();

    // Submit without filling anything
    await contactUsPage.submitButton.click();

    // The browser should block the submit because the required email is missing
    const emailIsValid = await contactUsPage.emailInput.evaluate((el: HTMLInputElement) => el.checkValidity());
    expect(emailIsValid).toBe(false);
    await expect(page).toHaveURL(currentUrl);

    // Check if form inputs are still visible (means we didn't submit successfully)
    await expect(contactUsPage.nameInput).toBeVisible();
    await expect(contactUsPage.submitButton).toBeVisible();
  });

 
  test('should validate email format', async ({ page }) => {
    await contactUsPage.nameInput.fill('Test User');
    await contactUsPage.emailInput.fill('invalid-email');
    await contactUsPage.subjectInput.fill('Test');
    await contactUsPage.messageTextarea.fill('Message');

    await contactUsPage.submitButton.click();

    // Check HTML5 email validation
    const emailValidationMessage = await contactUsPage.emailInput.evaluate(
      (el: HTMLInputElement) => el.validationMessage
    );

    console.log('Email validation message:', emailValidationMessage);
    console.log('Is truthy:', !!emailValidationMessage);

    expect(emailValidationMessage).toBeTruthy();
  });
});


