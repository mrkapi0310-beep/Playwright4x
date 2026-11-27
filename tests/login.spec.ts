import { test, expect } from '@playwright/test';

test('User Login Test', async ({ page }) => {
    const username = process.env.LOGIN_USERNAME;
    const password = process.env.LOGIN_PASSWORD;
    if (!username || !password) {
        throw new Error('Set LOGIN_USERNAME and LOGIN_PASSWORD to run this test.');
    }

    await page.goto('https://nagarjunreddykasu.github.io/web-automation-practice-site/');
    await expect(page).toHaveURL(/nagarjunreddykasu\.github\.io\/web-automation-practice-site\/?$/);

    const loginLink = page.getByRole('link', { name: 'Login' });
    await expect(loginLink).toBeVisible();
    await loginLink.click();

    await page.getByRole('textbox', { name: 'Username', exact: true }).fill(username);
    await page.getByRole('textbox', { name: 'Password', exact: true }).fill(password);
    const loginButton = page.getByRole('button', { name: 'Login' });
    await expect(loginButton).toBeEnabled();
    await loginButton.click();
    await expect(page.locator("#loginMsg")).toHaveText(`Login successful! Welcome, ${username}.`);
    await page.pause();
});
