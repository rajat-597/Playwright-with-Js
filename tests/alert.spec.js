
import {test, expect} from '@playwright/test';

test.skip('Handle Alert', async({page}) =>{

   await page.goto('https://testautomationpractice.blogspot.com/')
    //enabling dailog window handler

    page.on('dailog', async(dailog) =>{
        expect(dailog.type()).toContain('alert');
        expect(dailog.message()).toContain('I am an alert box!');
        await dailog.accept();
    })

     // clicking on alert Button

    await page.locator("//button[@id ='alertBtn']").click();
    await page.waitForTimeout(5000);
})

test.skip('Handle Confirmation Alert', async({page}) => {

  await page.goto('https://testautomationpractice.blogspot.com/');

  // enabling dialog window Handler

    page.on('dialog', async(dialog) => {
    expect(dialog.type()).toContain('confirm');
    expect(dialog.message()).toContain('Press a button!');

    // await dialog.dismiss;
    await dialog.accept();
    })
    // clicking on confirm Button
    await page.locator("//button[@id ='confirmBtn']").click();
    // here we are validating text after accepting confirm alert
    await expect(page.locator("//p[@id ='demo']")).toHaveText('You pressed OK!');

    await page.waitForTimeout(5000);

})

test('Handle Prompt Alert', async({page}) => {

  await page.goto('https://testautomationpractice.blogspot.com/');

  // enabling dialog window Handler

    page.on('dialog', async(dialog) => {
    expect(dialog.type()).toContain('prompt');
    expect(dialog.message()).toContain('Please enter your name:');
    expect(dialog.defaultValue()).toContain('Harry Potter');

    // await dialog.dismiss;
    await dialog.accept('Rajat');
    })
    // clicking on confirm Button
    await page.locator("//button[@id ='promptBtn']").click();
    // here we are validating text after accepting confirm alert
    await expect(page.locator("//p[@id ='demo']")).toHaveText('Hello Rajat! How are you today?');

    await page.waitForTimeout(5000);

})

// note: By deafault alert is handled by playwright but if you want to perform nay validation then we need to first enable dialog
// window handle.