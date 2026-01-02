
import {test,expect} from '@playwright/test'

test('Key Board action', async({page}) => {

    await page.goto('https://gotranscript.com/text-compare');

    const textCopy = await page.locator("//textarea[@name = 'text1']").fill('Hello World');

    const textPaste = await page.locator("//textarea[@name = 'text2']");

    // to use multiple key use keyboard.press and for single key use keyboard.down/up

    // ctrl + A 

    await page.keyboard.press('Control+A');

    // ctrl + C

    await page.keyboard.press('Control+C');

    //tab

    await page.keyboard.down('Tab'); // focus we have put on textarea2 using tab
    await page.keyboard.up('Tab');

    await page.keyboard.press('Control+V');

    await page.waitForTimeout(5000);
})