
import {test, expect, chromium} from '@playwright/test';

test('Handle windows', async() => {
   const broswer =  await chromium.launch();
   const context = await broswer.newContext();
   const page = await context.newPage();

   await page.goto('https://www.hyrtutorials.com/p/window-handles-practice.html');

   await expect(page).toHaveTitle('Window Handles Practice - H Y R Tutorials');

    //   const pagePromise = await context.waitForEvent('page');
    //    await page.locator('#newTabBtn').click();

    const [newpage] = await Promise.all([
         context.waitForEvent('page'),
         page.locator('button#newTabBtn').click(),
    ]);

    await newpage.waitForLoadState();

      await expect(newpage).toHaveTitle('AlertsDemo - H Y R Tutorials');

      await page.waitForTimeout(4000);
      await newpage.waitForTimeout(4000);

      await context.close();

})