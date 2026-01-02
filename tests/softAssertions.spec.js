
import {test, expect} from '@playwright/test';

test('SoftAssertions', async({page}) =>{
    await page.goto('https://demoblaze.com/index.html');

    // await expect(page).toHaveURL('https://demoblaze.com/index.html');
    // await expect(page).toHaveTitle('STORE123');
    // await expect(page.locator("//a[@id= 'nava']")).toBeVisible();

    await expect.soft(page).toHaveURL('https://demoblaze.com/index.html');
    await expect.soft(page).toHaveTitle('STORE123');
    await expect.soft(page.locator("//a[@id= 'nava']")).toBeVisible();
})

// Note: If the Hard assertions fail then next line won't execute but for soft assertion that particular line will be failed others will
// get passed