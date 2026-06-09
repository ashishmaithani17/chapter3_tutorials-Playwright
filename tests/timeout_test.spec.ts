import { test, expect } from '@playwright/test';


test('Timeout testing in playwright', async ({ page }) => {
    // Go to URL
    await page.goto('https://www.github.com/login');
    test.setTimeout(1 * 60 * 1000); // 1 minute
    // file specific overides global Timeout

    // visual testing
    await expect(page).toHaveScreenshot('login-page.png');

    await page.locator('#login_field').fill('palywright');

    await expect(page).toHaveScreenshot('login-page.png');


    await page.waitForTimeout(60000);
});