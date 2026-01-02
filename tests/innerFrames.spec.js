
import {test, expect} from '@playwright/test';

test('inner Frame', async({page}) => {

    await page.goto('https://ui.vision/demo/webtest/frames/');

   const frame =  await page.frame({url : 'https://ui.vision/demo/webtest/frames/frame_3.html'});
    const childFrames = await frame.childFrames(); // it returns array 

    await childFrames[0].locator("//div[@id='i21']").check();

    await page.waitForTimeout(5000);
})