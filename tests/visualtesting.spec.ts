import { test, expect } from '@playwright/test';


test('visual testing in playwright', async ({ page }) => {
    // Go to URL
    await page.goto('https://www.github.com/login');

    // visual testing
    await expect(page).toHaveScreenshot('login-page.png');

    await page.locator('#login_field').fill('palywright');

    await expect(page).toHaveScreenshot('login-page.png');

});

test('visual element testing in playwright', async ({ page }) => {
    // Go to URL
    await page.goto('https://www.github.com/login');

    // visual testing
    await expect(page).toHaveScreenshot('login-page.png');

    const element = page.locator('[class="authentication-body authentication-body--with-form new-session"]')
    await expect(element).toHaveScreenshot('login-page-element.png');


    await page.locator('#login_field').fill('palywright');
    await expect(element).toHaveScreenshot('login-page-element.png');
});