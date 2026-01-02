

import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.demoblaze.com/index.html');

    await page.locator('#login2').click();
    await page.locator('#loginusername').fill("Rajat179284");
    await page.locator('#loginpassword').fill("Rajat12345@");
    await page.locator("//button[normalize-space(text())='Log in']").click();

    await page.waitForLoadState('networkidle');
    await page.waitForSelector('#logout');
    await expect(page.locator('#logout')).toBeVisible()
});