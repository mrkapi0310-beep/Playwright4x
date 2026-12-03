import { test, expect } from '@playwright/test';

test('User Registration', async ({ page }) => {
  const password = process.env.REGISTRATION_PASSWORD;
  if (!password) {
    throw new Error('Set REGISTRATION_PASSWORD to run this test.');
  }

  const username = `playwright_test_${Date.now()}`;
  await page.goto('https://nagarjunreddykasu.github.io/web-automation-practice-site/');
  await page.getByRole('link', { name: '📝 Register' }).click();
  await page.getByRole('textbox', { name: 'First Name' }).fill('Test');
  await page.getByRole('textbox', { name: 'Last Name' }).fill('User');
  await page.getByRole('textbox', { name: 'Email' }).fill(`playwright.${username}@example.com`);
  await page.getByRole('textbox', { name: 'Phone' }).fill('2025550100');
  await page.getByLabel('Gender').selectOption('Male');
  await page.getByRole('textbox', { name: 'Address' }).fill('123 Example Street');
  await page.getByRole('textbox', { name: 'City' }).fill('Test City');
  await page.getByRole('textbox', { name: 'State' }).fill('Test State');
  await page.getByRole('textbox', { name: 'Postal Code' }).fill('00000');
  await page.locator('#regCountry').selectOption('India');
  await page.getByRole('textbox', { name: 'Username' }).fill(username);
  await page.getByRole('textbox', { name: 'Password', exact: true }).fill(password);
  await page.getByRole('textbox', { name: 'Confirm Password' }).fill(password);
  await page.getByRole('button', { name: 'Register' }).click();
});