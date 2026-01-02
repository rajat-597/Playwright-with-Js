
// const { test, expect } = require('@playwright/test');
import {test, expect} from '@playwright/test'

test('locators', async ({page}) => {
    
    await page.goto('https://demoblaze.com/index.html');
   // await page.locator('id=login2').click();
     await page.click('id=login2');

  // Enter userName
  // await page.locator('input[id = loginusername]').fill('value');
   await page.fill("input[id = 'loginusername']", 'Rajat179284');

   //  Enter password
   await page.type(`//input[@id = 'loginpassword']`, 'Rajat12345@');

   // click on Login
   await page.click("//button[text() = 'Log in']");

   // After login verify logout is present or not on homepage

  let logoutBtn = await page.locator("//a[@id = 'logout2']");
  await expect(logoutBtn).toBeVisible();

  await page.close();

})