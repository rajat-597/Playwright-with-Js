import { test, expect } from '@playwright/test';

test.use({
  viewport: {
    height: 720,
    width: 1080
  }
});

test('test', async ({ page }) => {
  await page.goto('https://demoblaze.com/index.html');
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').click();
  await page.locator('#loginusername').fill('Rajat179284');
  await page.locator('#loginusername').press('Tab');
  await page.locator('#loginpassword').fill('Rajat12345@');
  await page.getByRole('button', { name: 'Log in' }).click();
});