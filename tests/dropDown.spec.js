
import {test, expect} from '@playwright/test';

test('DropDown selection', async({page}) =>{

    await page.goto('https://testautomationpractice.blogspot.com/');
    
    // to select single option from dropdown
    // await page.locator('id=country').selectOption({label : 'india'});  // select by label
    // await page.locator('select#country').selectOption('india'); // select by text
    // await page.locator("//select[@id = 'country']").selectOption({value : 'usa'}); // select by value
    // await page.locator('#country').selectOption({index : 4}); // select by index
     //   await page.selectOption('#country', 'india'); 

     // Assertions

    // 1) approach 1 check Number of options in dropdown 
    // let options = await page.locator("//select[@id = 'country']/option"); // for xpath use /option
    // await expect(options).toHaveCount(10);

    // 2) approach 2. use array as return and then valiadate using options1.length

    // const options1 = await page.$$('#country option'); // for css use option
    // await expect(options1.length).toBe(10); 

    // 3) verify particular content/value present in dropdown (approach 1)

       
    // const content =await page.locator('#country').textContent();

    //  await expect(content.includes('India')).toBeTruthy();

     // 4) approach 2 to get the content/value present in dropdown

    //  const allContent = await page.$$('#country option');
    //   let flag = false;
    //   for(let content of allContent ){
    //     let value = await content.textContent();
    //     if(value.includes('India')){
    //         flag = true;
    //         break;
    //     }
    //   }
    //   await expect(flag).toBeTruthy();

    // await page.waitForTimeout(5000); 

    // 5) we can also select element from dropdown using looping 

    const element = await page.$$('#country option');

    for(let ele of element){
        let option = await ele.textContent();
        console.log(option);
        if(option.includes('France')){
            await page.locator('#country').selectOption({label: option.trim()});
            break;
        }
    }
    await page.waitForTimeout(5000);
    
})