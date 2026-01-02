
import {test, expect} from '@playwright/test';

test('Navigate to Homepage ', async({page}) => {
    
    await page.goto('https://demoblaze.com/index.html');

    // login

    await page.locator('#login2').click();

    await page.locator('#loginusername').fill("Rajat179284");
    await page.locator('#loginpassword').fill("Rajat12345@");
    await page.locator("//button[normalize-space(text())='Log in']").click();

    // homepage link validation
    await page.waitForSelector(".card.h-100");
    const options = await page.$$(".card.h-100");
    await expect(options).toHaveLength(9);

    // logout
  //  await page.waitForSelector("#logout2");
    await page.locator('#logout2').click();
})

test('Add to cart ', async({page}) => {
    
    await page.goto('https://demoblaze.com/index.html');

    // login

    await page.locator('#login2').click();

    await page.locator('#loginusername').fill("Rajat179284");
    await page.locator('#loginpassword').fill("Rajat12345@");

    await page.locator("//button[normalize-space(text())='Log in']").click();


    // Add to cart and validate alert box
    await page.waitForSelector("//a[normalize-space(text()) ='Samsung galaxy s6']")
    await page.locator("//a[normalize-space(text()) ='Samsung galaxy s6']").click();

    page.on('dialog', async(dialog) =>{
       await expect(dialog.message).toContain('Product added.');
       await dialog.accept();
    })

        await page.locator("//a[normalize-space(text()) = 'Add to cart']").click();

    // logout

    await page.locator('#logout2').click();


})