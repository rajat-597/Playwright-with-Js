
//using
// screenshot: 'on' in config file

import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  
    await page.goto('https://www.demoblaze.com/index.html');
     await page.getByRole('link', { name: 'Log in' }).click();
    await page.locator('#loginusername').fill('Rajat179284');
    await page.locator('#loginpassword').fill('Rajat');
    await page.getByRole('button', { name: 'Log in' }).click();
});