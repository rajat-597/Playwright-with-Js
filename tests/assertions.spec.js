
const { test, expect } = require('@playwright/test');

test('assertions', async ({ page }) => {
    await page.goto('https://demo.nopcommerce.com/register');

    // get URL
    await expect(page).toHaveURL('https://demo.nopcommerce.com/register');

    // get Title
    await expect(page).toHaveTitle('nopCommerce demo store. Register');

    // Element is visible
    const eleVisibility = await page.locator("//div[@class = 'header-lower']//a/img");
    console.log(eleVisibility);
    await expect(eleVisibility).toBeVisible();

    // Element is Enabled 
    await expect(page.locator('id=small-searchterms')).toBeEnabled();

    // Radio Button is checked
    const maleRadioBtn = await page.locator("//input[@id = 'gender-male']");
    await maleRadioBtn.click();
    await expect(maleRadioBtn).toBeChecked();

    // checkbox is checked
    await expect(page.locator('id=Newsletter')).toBeChecked();

    // Element has attributes or not
    const eleAttribute = await page.locator("//button[@id = 'register-button']");
    await expect(eleAttribute).toHaveAttribute('name', 'register-button');

    // to get exact text 
    const textEle = await page.locator("div.page-title > h1");
    await expect(textEle).toHaveText('Register');

    // to get partial text

    const partialText = await page.locator("div.page-title > h1");
    await expect(textEle).toContainText('Regis');

    // to check value in input

    const checkValue = await page.locator("input#FirstName")
    await checkValue.fill('Rajat');
    await expect(checkValue).toHaveValue("Rajat");

    // to check the counts -- toHavecount()
    await page.locator("//ul[@class = 'top-menu notmobile']//li[5]/a").click();
    const checkCount = await page.locator("select[name = 'products-orderby'] > option");
    await expect(checkCount).toHaveCount(6);
})


