
import {test, expect} from '@playwright/test';

test('page screenshot', async({page}) => {

    await page.goto('https://demoblaze.com/index.html');

    await page.screenshot({path : 'tests/screenshots/' + Date.now() + 'Homepage.png'});

    await page.waitForTimeout(3000);
})

test('full page Screenshot' , async({page}) => {

        await page.goto('https://demoblaze.com/index.html');

        await page.screenshot({path : 'tests/screenshots/' + Date.now() + 'fullpage.png', fullPage : true});

        await page.waitForTimeout(3000);

})

test.only('particular Element Screenshot' , async({page}) => {

        await page.goto('https://demoblaze.com/index.html');

        await page.locator("//div[@id = 'tbodyid']/div[4]/div").screenshot({path : 'tests/screenshots/' + Date.now() + 'Samsung galaxy s7.png'});

        await page.waitForTimeout(3000);

})