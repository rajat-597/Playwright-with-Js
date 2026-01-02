
import {test, expect, chromium} from '@playwright/test';

test('window handles', async() => {

    const browser = await chromium.launch();
    const context = await browser.newContext();  // from context we can create as many page we want and they are independent.
    const page1 =  await context.newPage();
    const page2 = await context.newPage();
     
    await page1.goto('https://rahulshettyacademy.com/AutomationPractice/#top');
    await expect(page1).toHaveTitle('Practice Page');

    await page1.waitForTimeout(4000);

    await page2.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await expect(page2).toHaveTitle('OrangeHRM');

      await page1.waitForTimeout(4000);

})

test.only('multiple window handles', async() => {

    const browser = await chromium.launch();
    const context = await browser.newContext();  // from context we can create as many page we want and they are independent.
    const page =  await context.newPage();
     
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await expect(page).toHaveTitle('OrangeHRM');

    // switch to another window

       const pagePromise =  context.waitForEvent('page'); // Wait until a specific event happens in this context, it returns a promise
       await page.locator("//a[normalize-space(text()) = 'OrangeHRM, Inc']").click();
    
       let newPage = await pagePromise;
       await expect(newPromise).toHaveTitle('Human Resources Management Software | HRMS | OrangeHRM');


      await page.waitForTimeout(4000);
      await newPage.waitForTimeout(4000);

      await browser.close();

})