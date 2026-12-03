import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  const username = process.env.LOGIN_USERNAME;
  const password = process.env.LOGIN_PASSWORD;
  if (!username || !password) {
    throw new Error('Set LOGIN_USERNAME and LOGIN_PASSWORD to run this test.');
  }

  await page.goto('https://nagarjunreddykasu.github.io/web-automation-practice-site/');
  await expect(page).toHaveURL('https://nagarjunreddykasu.github.io/web-automation-practice-site/');
  await page.getByRole('link', { name: '🔒 Login' }).click();
  await page.getByRole('textbox', { name: 'Username', exact: true }).click();
  await page.getByRole('textbox', { name: 'Username', exact: true }).fill(username);
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill(password);
  await page.getByRole('textbox', { name: 'Username Description' }).click();
  await page.getByRole('textbox', { name: 'Username Description' }).fill(username);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.locator('#loginMsg')).toHaveText(`Login successful! Welcome, ${username}.`);
});