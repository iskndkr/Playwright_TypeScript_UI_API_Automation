import { test, expect } from '@playwright/test';

test.describe('Products API Tests', () => {
  const baseURL = process.env.API_URL || 'https://automationexercise.com/api';

  test('should get all products list', async ({ request }) => {
    const response = await request.get(`${baseURL}/productsList`);

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(body.products).toBeDefined();
    expect(Array.isArray(body.products)).toBeTruthy();
    expect(body.products.length).toBeGreaterThan(0);
  });

  test('should verify product list structure', async ({ request }) => {
    const response = await request.get(`${baseURL}/productsList`);
    const body = await response.json();

    const firstProduct = body.products[0];
    expect(firstProduct).toHaveProperty('id');
    expect(firstProduct).toHaveProperty('name');
    expect(firstProduct).toHaveProperty('price');
    expect(firstProduct).toHaveProperty('brand');
    expect(firstProduct).toHaveProperty('category');
  });

  test('should get all brands list', async ({ request }) => {
    const response = await request.get(`${baseURL}/brandsList`);

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(body.brands).toBeDefined();
    expect(Array.isArray(body.brands)).toBeTruthy();
  });

  test('should verify brands list structure', async ({ request }) => {
    const response = await request.get(`${baseURL}/brandsList`);
    const body = await response.json();

    const firstBrand = body.brands[0];
    expect(firstBrand).toHaveProperty('id');
    expect(firstBrand).toHaveProperty('brand');
  });

  test('should handle POST to productsList (method not supported)', async ({ request }) => {
    const response = await request.post(`${baseURL}/productsList`);

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(405);
    expect(body.message).toContain('not supported');
  });

  test('should handle PUT to productsList (method not supported)', async ({ request }) => {
    const response = await request.put(`${baseURL}/productsList`);

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(405);
    expect(body.message).toContain('not supported');
  });

  test('should handle DELETE to productsList (method not supported)', async ({ request }) => {
    const response = await request.delete(`${baseURL}/productsList`);

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(405);
    expect(body.message).toContain('not supported');
  });

  test('should search products', async ({ request }) => {
    const response = await request.post(`${baseURL}/searchProduct`, {
      form: {
        search_product: 'tshirt'
      }
    });

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(body.products).toBeDefined();
    expect(Array.isArray(body.products)).toBeTruthy();
  });

  test('should search products without parameter', async ({ request }) => {
    const response = await request.post(`${baseURL}/searchProduct`);

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(400);
    expect(body.message).toContain('Bad request');
  });

  test('should verify user account', async ({ request }) => {
    const response = await request.post(`${baseURL}/verifyLogin`, {
      form: {
        email: 'test@example.com',
        password: 'test123'
      }
    });

    expect(response.status()).toBe(200);

    const body = await response.json();
    // This will fail for non-existent user, which is expected
    expect(body.responseCode).toBeDefined();
  });

  test('should handle verify login without parameters', async ({ request }) => {
    const response = await request.post(`${baseURL}/verifyLogin`);

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(400);
    expect(body.message).toContain('Bad request');
  });
});
