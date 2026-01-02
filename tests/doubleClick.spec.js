
import {test, expect} from '@playwright/test';

test('Mouse hover', async({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    const copyBtn = await page.locator("//button[text() = 'Copy Text']");

    await copyBtn.dblclick();

    const f1 = await page.locator("#field2");
     
    await expect(f1).toHaveValue('Hello World!');
    await page.waitForTimeout(5000);
})