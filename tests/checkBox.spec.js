
import {test, expect} from '@playwright/test';

test('checkBox', async({page}) => {

    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    // await page.locator("//input[@id = 'checkBoxOption1']").check();

    // await expect(await page.locator("//input[@id = 'checkBoxOption1']")).toBeChecked();

    // await expect(await page.locator("//input[@id = 'checkBoxOption1']").isChecked()).toBeTruthy();

    // await expect(await page.locator("//input[@id = 'checkBoxOption2']").isChecked()).toBeFalsy();

    // await page.waitForTimeout(5000);

    // for selecting multiple elements

    const multiCheckBox = ["//input[@id = 'checkBoxOption1']", "//input[@id = 'checkBoxOption2']" , "//input[@id = 'checkBoxOption3']"];

    for(let element of multiCheckBox){
       await page.locator(element).check();
       await expect(await page.locator(element).isChecked()).toBeTruthy();
    }
      await page.waitForTimeout(5000);

      for(let element1 of multiCheckBox){
        if(await page.locator(element1).isChecked()){
        await page.locator(element1).uncheck();
      }
    }
      await page.waitForTimeout(5000);
})