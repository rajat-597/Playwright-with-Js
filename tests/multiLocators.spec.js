
import {test, expect } from '@playwright/test';

test('MultiElement Locators' , async ({page}) => {

    await page.goto('https://demoblaze.com/index.html');

    await page.waitForSelector("//div[@id ='tbodyid']/div//h4/a");

    const products = await page.$$("//div[@id ='tbodyid']/div//h4/a");

    for(let product of products){
      const productName = await product.textContent();
      console.log(productName);
    }
})