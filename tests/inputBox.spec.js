
const {test, expect} = require('@playwright/test');

test('input box', async({page}) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    await expect(page.locator("//input[@name = 'username']")).toBeVisible();
    await expect(page.locator("//input[@name = 'username']")).toBeEmpty();
    await expect(page.locator("//input[@name = 'username']")).toBeEnabled();
    await expect(page.locator("//input[@name = 'username']")).toBeEditable();

    await page.locator("//input[@name = 'username']").fill("rajat");

    await page.waitForTimeout(5000);

})