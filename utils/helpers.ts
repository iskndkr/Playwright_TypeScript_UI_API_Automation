import * as fs from 'fs';
import * as path from 'path';

/**
 * Wait for a specified amount of time
 * @param ms - milliseconds to wait
 */
export async function wait(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Generate a random string
 * @param length - length of the string
 */
export function generateRandomString(length: number): string {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
}

/**
 * Get current timestamp
 */
export function getTimestamp(): string {
  return new Date().toISOString();
}

/**
 * Generate a unique email address
 */
export function generateUniqueEmail(prefix: string = 'test'): string {
  const timestamp = Date.now();
  const randomStr = generateRandomString(5);
  return `${prefix}_${timestamp}_${randomStr}@example.com`;
}

/**
 * Load test data from JSON file
 * @param fileName - name of the JSON file in test-data folder
 */
export function loadTestData(fileName: string): any {
  const filePath = path.join(process.cwd(), 'test-data', fileName);
  const data = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(data);
}

/**
 * Generate random phone number
 */
export function generatePhoneNumber(): string {
  return `${Math.floor(Math.random() * 9000000000) + 1000000000}`;
}

/**
 * Format price string to number
 * @param price - price string (e.g., "Rs. 500")
 */
export function parsePriceToNumber(price: string): number {
  return parseFloat(price.replace(/[^\d.]/g, ''));
}

/**
 * Generate random date of birth
 */
export function generateDateOfBirth(): { day: string; month: string; year: string } {
  const day = Math.floor(Math.random() * 28) + 1;
  const month = Math.floor(Math.random() * 12) + 1;
  const year = Math.floor(Math.random() * (2000 - 1950)) + 1950;

  return {
    day: day.toString(),
    month: month.toString(),
    year: year.toString(),
  };
}
