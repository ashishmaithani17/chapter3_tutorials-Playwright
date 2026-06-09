import { test, expect } from '@playwright/test';


const searchkeywords = ['playwright by testers talk', 'playwright tutorial for beginners'];

for (const searchkeyword of searchkeywords) {
    test(`parameterized test ${searchkeyword}`, async ({ page }) => {
        // Go to URL
        await page.goto('https://www.google.com/');

        // Search with keywords
        await page.getByLabel('Search', { exact: true }).fill(searchkeyword);
        await page.getByLabel('Search', { exact: true }).press('Enter');

        // Click on playlist
        await page.getByRole('link', { name: searchkeyword }).first().click();

        // Validate web page title 
        await expect(page).toHaveTitle(searchkeyword + ' - YouTube');
    });
}

