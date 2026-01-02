
import {test,expect} from '@playwright/test';

test('Select multple checkbox', async({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    let  options = await ['input#monday', 'input#saturday'];

    for(let option of options){
        await page.locator(option).check();
        await expect(await page.locator(option).isChecked()).toBeTruthy();
    }

    await page.waitForTimeout(3000);
})