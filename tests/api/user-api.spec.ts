import { test, expect } from '@playwright/test';
import { generateUniqueEmail, generateRandomString, generatePhoneNumber } from '../../utils/helpers';

test.describe('User API Tests', () => {
  const baseURL = process.env.API_URL || 'https://automationexercise.com/api';

  test('should create user account via API', async ({ request }) => {
    const uniqueEmail = generateUniqueEmail('apiuser');

    const response = await request.post(`${baseURL}/createAccount`, {
      form: {
        name: 'API Test User',
        email: uniqueEmail,
        password: 'Test@123',
        title: 'Mr',
        birth_date: '15',
        birth_month: '5',
        birth_year: '1990',
        firstname: 'John',
        lastname: 'Doe',
        company: 'Test Company',
        address1: '123 Test St',
        address2: 'Apt 4B',
        country: 'United States',
        zipcode: '90001',
        state: 'California',
        city: 'Los Angeles',
        mobile_number: generatePhoneNumber()
      }
    });

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(201);
    expect(body.message).toContain('User created');
  });

  test('should not create account with existing email', async ({ request }) => {
    const existingEmail = `existing_${Date.now()}@test.com`;

    // Create first account
    await request.post(`${baseURL}/createAccount`, {
      form: {
        name: 'First User',
        email: existingEmail,
        password: 'Test@123',
        title: 'Mr',
        birth_date: '15',
        birth_month: '5',
        birth_year: '1990',
        firstname: 'John',
        lastname: 'Doe',
        company: 'Test Company',
        address1: '123 Test St',
        address2: 'Apt 4B',
        country: 'United States',
        zipcode: '90001',
        state: 'California',
        city: 'Los Angeles',
        mobile_number: generatePhoneNumber()
      }
    });

    // Try to create second account with same email
    const response = await request.post(`${baseURL}/createAccount`, {
      form: {
        name: 'Second User',
        email: existingEmail,
        password: 'Test@456',
        title: 'Mrs',
        birth_date: '20',
        birth_month: '6',
        birth_year: '1995',
        firstname: 'Jane',
        lastname: 'Smith',
        company: 'Another Company',
        address1: '456 Another St',
        address2: 'Suite 5C',
        country: 'United States',
        zipcode: '90002',
        state: 'California',
        city: 'Los Angeles',
        mobile_number: generatePhoneNumber()
      }
    });

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(400);
    expect(body.message).toContain('Email already exists');
  });

  test('should handle create account without required fields', async ({ request }) => {
    const response = await request.post(`${baseURL}/createAccount`, {
      form: {
        name: 'Incomplete User'
        // Missing required fields
      }
    });

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(400);
    expect(body.message).toContain('Bad request');
  });

  test('should delete user account via API', async ({ request }) => {
    const uniqueEmail = generateUniqueEmail('deleteuser');

    // Create account first
    await request.post(`${baseURL}/createAccount`, {
      form: {
        name: 'Delete Test User',
        email: uniqueEmail,
        password: 'Test@123',
        title: 'Mr',
        birth_date: '15',
        birth_month: '5',
        birth_year: '1990',
        firstname: 'Delete',
        lastname: 'User',
        company: 'Test Company',
        address1: '123 Test St',
        address2: '',
        country: 'United States',
        zipcode: '90001',
        state: 'California',
        city: 'Los Angeles',
        mobile_number: generatePhoneNumber()
      }
    });

    // Delete account
    const response = await request.delete(`${baseURL}/deleteAccount`, {
      form: {
        email: uniqueEmail,
        password: 'Test@123'
      }
    });

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(body.message).toContain('Account deleted');
  });

  test('should handle delete account without parameters', async ({ request }) => {
    const response = await request.delete(`${baseURL}/deleteAccount`);

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(400);
    expect(body.message).toContain('Bad request');
  });

  test('should update user account via API', async ({ request }) => {
    const uniqueEmail = generateUniqueEmail('updateuser');

    // Create account first
    await request.post(`${baseURL}/createAccount`, {
      form: {
        name: 'Original Name',
        email: uniqueEmail,
        password: 'Test@123',
        title: 'Mr',
        birth_date: '15',
        birth_month: '5',
        birth_year: '1990',
        firstname: 'Original',
        lastname: 'User',
        company: 'Original Company',
        address1: '123 Test St',
        address2: '',
        country: 'United States',
        zipcode: '90001',
        state: 'California',
        city: 'Los Angeles',
        mobile_number: generatePhoneNumber()
      }
    });

    // Update account
    const response = await request.put(`${baseURL}/updateAccount`, {
      form: {
        name: 'Updated Name',
        email: uniqueEmail,
        password: 'Test@123',
        title: 'Mr',
        birth_date: '20',
        birth_month: '6',
        birth_year: '1991',
        firstname: 'Updated',
        lastname: 'User',
        company: 'Updated Company',
        address1: '456 New St',
        address2: 'Suite 10',
        country: 'United States',
        zipcode: '90002',
        state: 'California',
        city: 'San Francisco',
        mobile_number: generatePhoneNumber()
      }
    });

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(body.message).toContain('User updated');
  });

  test('should get user account detail by email', async ({ request }) => {
    const uniqueEmail = generateUniqueEmail('getuser');

    // Create account first
    await request.post(`${baseURL}/createAccount`, {
      form: {
        name: 'Get Test User',
        email: uniqueEmail,
        password: 'Test@123',
        title: 'Mr',
        birth_date: '15',
        birth_month: '5',
        birth_year: '1990',
        firstname: 'Get',
        lastname: 'User',
        company: 'Test Company',
        address1: '123 Test St',
        address2: '',
        country: 'United States',
        zipcode: '90001',
        state: 'California',
        city: 'Los Angeles',
        mobile_number: generatePhoneNumber()
      }
    });

    // Get user details
    const response = await request.get(`${baseURL}/getUserDetailByEmail?email=${uniqueEmail}`);

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(body.user).toBeDefined();
    expect(body.user.email).toBe(uniqueEmail);
  });

  test('should handle get user detail without email parameter', async ({ request }) => {
    const response = await request.get(`${baseURL}/getUserDetailByEmail`);

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(400);
    expect(body.message).toContain('Bad request');
  });
});
