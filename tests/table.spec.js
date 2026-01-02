
import {test,expect} from '@playwright/test';

test('Web Tables', async({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    // get table 
   const table =  await page.locator('#productTable');

   // 1) get no of column using locator chaining
    const column = await table.locator('thead tr th');
    console.log("No of column is " , await column.count());
    await expect(column).toHaveCount(4);

    const rows = await table.locator('tbody tr');
    console.log("No of row is ", await rows.count());
    await expect(await rows.count()).toBe(5);


    // 2) select checkbox for product 4.
    // const matchedRow = rows.filter({
    //     has: page.locator('td'),
    //     hasText: 'Smartwatch'
    // })
    // await matchedRow.locator('input').check();

    // await page.waitForTimeout(5000);

    // 3) select checkbox for multiple products -- reusable method

    //  await selectMultipleProduct(rows, page, 'Smartphone');
    //  await selectMultipleProduct(rows, page, 'Tablet');
    //  await selectMultipleProduct(rows, page, 'Wireless Earbuds');

    // 4) print all product details using loop

    // for(let i = 0; i< await rows.count(); i++){

    //     let row = rows.nth(i); // it will return locators <tr>...</tr>
    //     let tds = row.locator('td'); // it will return all the td that is there in <tr>
    //     for(let j = 0; j< await tds.count()-1; j++){
    //          console.log(await tds.nth(j).textContent());
    //     }
    // }

    // 5) . print all data from diffrent pages as well

    const pages = await page.locator('.pagination li a');
    console.log("No of pages ", await pages.count());

    for(let p = 0; p< await pages.count(); p++){
        if(p>0){
            await pages.nth(p).click();
        }
           for(let i = 0; i< await rows.count(); i++){

        let row = rows.nth(i); // it will return locators <tr>...</tr>
        let tds = row.locator('td'); // it will return all the td that is there in <tr>
        for(let j = 0; j< await tds.count()-1; j++){
             console.log(await tds.nth(j).textContent());
        }
    }
       await page.waitForTimeout(5000);
}
       await page.waitForTimeout(5000);


})

  async function selectMultipleProduct(rows, page, name){
      const matchedRow = rows.filter({
            has: page.locator('td'),
            hasText: name
        })
        await matchedRow.locator('input').check();

        await page.waitForTimeout(5000);
    }