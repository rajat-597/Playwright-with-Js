
import {test, expect} from '@playwright/test';

test('multi Select Dropdown' , async({page}) => {

        await page.goto('https://testautomationpractice.blogspot.com/');

        // await page.locator('#colors').selectOption(['Red', 'Green']);
        //  await page.selectOption('#colors', ['Red', 'Yellow']);

        // await page.waitForTimeout(5000);

        //Assertions 
        // 1) get Number of Count from dropdown
        let options  = page.locator('#colors option');
        console.log(options);
        await expect(options).toHaveCount(7);

        await page.waitForTimeout(5000);

        // 2) second Approach to get the no of count from dropdown

        // let options = await page.$$('#colors option');
        // console.log("Get the element from Options ", options.length);
        // await expect(options.length).toBe(7);

        // 3) to validate whether particular content/element present in dropdown

        // const options = await page.locator('#colors');
        // let value = await options.textContent();
        // await expect(value.includes('Green')).toBeTruthy();

        // await page.waitForTimeout(5000);

})