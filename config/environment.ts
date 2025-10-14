export const config = {
  baseURL: process.env.BASE_URL || 'https://playwright.dev',
  apiURL: process.env.API_URL || 'https://api.example.com',
  timeout: parseInt(process.env.TIMEOUT || '30000'),
  headless: process.env.HEADLESS === 'true',
};
