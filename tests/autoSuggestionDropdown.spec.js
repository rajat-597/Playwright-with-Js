const {test, expect}=require('@playwright/test')

test('Auto suggest dropdown', async ({page}) =>{
    await page.goto('https://www.redbus.in/')

    await page.locator('#src').fill('Delhi'); // first write the content you want to auto suggest
    await page.waitForSelector("//li[contains(@class,'sc-iwsKbI')]/div/text[1]"); // wait for sometime as dropdown takes time to laod

    const fromCityOptions=await page.$$("//li[contains(@class,'sc-iwsKbI')]/div/text[1]")

    for(let option of fromCityOptions)
    {
        const value=await option.textContent()
        //console.log(value);
        if(value.includes('Anand Vihar'))
        {
            await option.click()
            break;

        }
    }

    await page.waitForTimeout(5000);

})