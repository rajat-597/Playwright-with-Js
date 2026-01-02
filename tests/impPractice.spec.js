
const {test, expect} = require('@playwright/test');

test('select multiple CheckBox', async({page}) => {
    await page.goto('https://testautomationpractice.blogspot.com/');

    const favouriteDay = ["//input[@id = 'friday']","//input[@id = 'sunday']", "//input[@id = 'wednesday']"];

    for(let day of favouriteDay){
        await page.locator(day).check();
        await expect(page.locator(day).isChecked).toBeTruthy();
    }
     await page.waitForTimeout(5000);

     for(let deselectDay of favouriteDay){
        if(await page.locator(deselectDay).isChecked()){
            await page.locator(deselectDay).uncheck();
        }
     }
     await page.waitForTimeout(5000);
})