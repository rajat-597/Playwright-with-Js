
const {test, expect} = require('@playwright/test');

test('Radio button', async({page}) => {

    await page.goto('https://demo.nopcommerce.com/register');

    await page.locator("//input[@id = 'gender-male']").check();

    await expect(page.locator("//input[@id = 'gender-male']")).toBeChecked();

    await expect(page.locator("//input[@id = 'gender-male']").isChecked()).toBeTruthy(); // male

   //  await page.locator("//input[@id = 'gender-female']");

    await expect(await page.locator("//input[@id = 'gender-female']").isChecked()).toBeFalsy(); // female

    await page.waitForTimeout(5000);

})