
import {test,expect} from '@playwright/test';

test('Web Tables', async({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    // first approach is to use fill()

    // await page.locator('#datepicker').fill('10/09/2025');

    // await page.waitForTimeout(4000);

    // second approach

    const year = "2026";
    const month = "January";
    const date = '26';

     await page.locator('#datepicker').click(); // open calender

     while(true){

        const currentYear = await page.locator('.ui-datepicker-year').textContent();
        const currentMonth = await page.locator('.ui-datepicker-month').textContent();

        if(year === currentYear && month === currentMonth){
            break;
        }

        await page.locator("//a[@title = 'Next']").click();

    }

        // pick date approach 1

    //  await page.waitForSelector('.ui-datepicker-calendar tbody tr td a');
    //  const currentDate =  await page.$$('.ui-datepicker-calendar tbody tr td a');
    
    //  for(let dates of currentDate){
    //     let dt = await dates.textContent();
    //     if(dt === date){
    //       await dates.click();
    //       break;
    //     }
    //  }

    // approach 2

    await page.locator(`//a[@class = 'ui-state-default'][text() = ${date}]`)
       

        await page.waitForTimeout(4000);


})