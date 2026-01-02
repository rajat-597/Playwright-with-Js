
import {test, expect} from '@playwright/test'

let page;

test.beforeEach(async({browser}) => {

    page = await browser.newPage();

    await page.goto('https://demoblaze.com/index.html');

    // login

    await page.locator('#login2').click();

    await page.locator('#loginusername').fill("Rajat179284");
    await page.locator('#loginpassword').fill("Rajat12345@");
    await page.locator("//button[normalize-space(text())='Log in']").click();
});

test.afterEach(async () => {
    await page.locator('#logout2').click();

})

test('HomePage', async() =>{
     await page.waitForSelector(".card.h-100");
    const options = await page.$$(".card.h-100");
    await expect(options).toHaveLength(9);
});

test('Add to Cart', async() => {
    await page.waitForSelector("//a[normalize-space(text()) ='Samsung galaxy s6']")
    await page.locator("//a[normalize-space(text()) ='Samsung galaxy s6']").click();

    page.on('dialog', async(dialog) =>{
       await expect(dialog.message).toContain('Product added.');
       await dialog.accept();
    })
        await page.locator("//a[normalize-space(text()) = 'Add to cart']").click();
});


