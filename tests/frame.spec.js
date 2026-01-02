
const { test, expect } = require('@playwright/test');

test('assertions', async ({ page }) => {

    await page.goto('https://ui.vision/demo/webtest/frames/');

    // get total no of frame present in webPage
 
    const allFrames = await page.frames(); // it returns array of element
    console.log("Total frames present is ", allFrames.length);

    //approach 1 using frame objcets(name, url)

    // const djdkc =  await page.frame('name');

    // const frame1 = await page.frame({url: 'https://ui.vision/demo/webtest/frames/frame_1.html'});
    // await frame1.locator("//input[@name='mytext1']").fill("Hello Teams");

    // await page.waitForTimeout(5000);

    // approach 2 using frame locator

    const frame2 = await page.frameLocator("//frame[@src = 'frame_2.html']");
    await frame2.locator("//input[@name='mytext2']").fill("Good Morning");

    await page.waitForTimeout(5000);
})