
import {test, expect, devices} from '@playwright/test';

test('Browser Related configurtion' , async({browser}) => {

   const iphone = devices['iPhone 12'];
   const context = await browser.newContext({
     ...iphone,
     userAgent : 'customAgent/1.0',
    // viewport : {width :1280, height: 720}
    // viewport: { width: 1920, height: 1080 },  // typical full HD
     viewport : iphone.viewport
   });

   const page = await context.newPage();
   await page.goto('https://testautomationpractice.blogspot.com/');

   await expect(page).toHaveTitle('Automation Testing Practice');

   await page.waitForTimeout(4000);

   await context.close();

})