
import {test, expect, chromium} from '@playwright/test';

test.skip('Window Handles', async() => {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://www.hyrtutorials.com/p/window-handles-practice.html');
    await expect(page).toHaveTitle("Window Handles Practice - H Y R Tutorials");


   /* const pagePromise = await context.waitForEvent('page');
    await page.waitForSelector('button#newTabBtn');
   await page.locator('button#newTabBtn').click();
    const newPage = await pagePromise; */

    // Prevents race conditions by listening before click
   const [newPage] =  await Promise.all([
        context.waitForEvent('page'),
        page.locator('button#newTabBtn').click(),
    ]);

    await newPage.waitForLoadState(); // fully load the page before looking for title.

    await expect(newPage).toHaveTitle('AlertsDemo -  H Y R Tutorials ');

    await page.waitForTimeout(4000);
    await newPage.waitForTimeout(4000);


    await browser.close();

})

