
import {test, expect} from '@playwright/test'

test.skip('suggestion dropdown', async({page}) => {

    await page.goto('https://rahulshettyacademy.com/AutomationPractice/#top');

    const suggestiondd = await page.locator("//input[@id = 'autocomplete']");
     await suggestiondd.click();
     await suggestiondd.fill('ind');

     await page.waitForSelector("//ul[@id = 'ui-id-1']/li/div");
     const options = await page.$$("//ul[@id = 'ui-id-1']/li/div");

     for(let option of options){
        let value = await option.textContent();
        console.log(value);
        if(value === 'India'){
            await option.click();
            break;
        }
     }

        await page.waitForTimeout(5000);
    //  console.log("length is " + options.length)
    //  await expect(options.length).toBe(3);

})

// use page.locator()
test.skip('suggestion dropdown with approach 2', async({page}) => {

    await page.goto('https://rahulshettyacademy.com/AutomationPractice/#top');

    const suggestiondd = await page.locator("//input[@id = 'autocomplete']");
     await suggestiondd.click();
     await suggestiondd.fill('ind');

     await page.waitForSelector("//ul[@id = 'ui-id-1']/li/div");
     const options = await page.locator("//ul[@id = 'ui-id-1']/li/div");
     let count = await options.count();
     await expect(count).toBe(3);

     for(let i= 0; i<count ; i++){
        let option = await options.nth(i); // This line returns a Locator
        let value = await option.textContent();
        console.log(value);
        if(value === 'India'){
            await option.click();
            break;
        }
     }

        await page.waitForTimeout(5000);

})

test.skip('Radio Button Example' , async({page}) => {

   await page.goto('https://rahulshettyacademy.com/AutomationPractice/#top');

   await page.locator("//input[@value= 'radio2']").check();

   await expect(await page.locator("//input[@value= 'radio2']").isChecked()).toBeTruthy();

  await  page.waitForTimeout(4000);

})

test.skip('checkBox Example' , async({page}) => {

   await page.goto('https://rahulshettyacademy.com/AutomationPractice/#top');

   const checkBoxes = await ['#checkBoxOption1' , '#checkBoxOption2', '#checkBoxOption3'];

   for(let checkbox of checkBoxes){
       await page.locator(checkbox).check();
       await expect(page.locator(checkbox).isChecked()).toBeTruthy();
   }

     await page.waitForTimeout(4000);

})

test.skip('Mouse Related Action', async({page}) =>{

    // mouse  hover
   /* await page.goto('https://rahulshettyacademy.com/AutomationPractice/#top');
    await page.waitForSelector('#mousehover');
    await page.locator('#mousehover').hover(); */

        await page.goto('https://vinothqaacademy.com/mouse-event/');
    // Drag and drop 
    /* 
    await page.waitForSelector('div#draggableElement');
    const drag = await page.locator('div#draggableElement');
    const drop = await page.locator('div#droppableElement');

    // await drag.hover();
    // await page.mouse.down();

    // await drop.hover();
    // await page.mouse.up();

    // await drag.dragTo(drop); */

    // double click

   /* await page.waitForSelector('#dblclick')
    await page.locator('#dblclick').dblclick();
    await expect(await page.locator('#demo')).toHaveText('Double Click Action is Performed'); */

    // Right click

   await page.waitForSelector('#rightclick');
   const rclick =  await page.locator('#rightclick');
   await rclick.click({button : 'right'});

    await page.waitForTimeout(5000);
})

test.skip('keyboard Action', async({page}) =>{

    await page.goto('https://gotranscript.com/text-compare');
    
    await page.waitForSelector("//textarea[@name = 'text1']");
    const inputField1 = await page.locator("//textarea[@name = 'text1']")
    await inputField1.focus();
    await inputField1.fill('Hello Team!');


    // copy the text 

    await page.keyboard.press("Control+A");
    await page.keyboard.press("Control+C")
    
    // paste
     await page.waitForSelector("//textarea[@name = 'text2']");
     await page.locator("//textarea[@name = 'text2']").click();  // focus on textarea 2

     await page.keyboard.press("Control+V");

     //To select single elemet we can use 
     await page.keyboard.down('Tab');

     await page.waitForTimeout(5000);
})

test.skip('single iframe', async({page}) => {
  await page.goto('https://rahulshettyacademy.com/AutomationPractice/#top');
  
  await page.waitForSelector('#courses-iframe');
  const frame = await page.frame({name : 'iframe-name'});

  await expect(await frame.locator('.col-md-6.text-left > div >a')).toBeVisible();

  await page.waitForTimeout(4000);

})

test.skip('Webtable Handles', async({page}) =>{

  await page.goto('https://rahulshettyacademy.com/AutomationPractice/#top');

  await page.waitForSelector("//table[@id = 'product' and @name = 'courses']");

  const table = await page.locator("//table[@id = 'product' and @name = 'courses']");

  // get column 
  const column =await table.locator('tbody tr th');
  console.log("No of columns "  + await column.count());
  await expect(await column.count()).toBe(3);

  // get Row
  const rows =await table.locator('tbody tr');
  console.log("No of rows "  + await rows.count());
  await expect(await rows.count()).toBe(11);

  // get only course

  for(let i = 1;  i<= await rows.count(); i++){

    const row = await rows.nth(i);
    const tds = await row.locator('td');

    for(let j = 1; j< await tds.count()-1; j++){
          console.log(await tds.nth(j).textContent());
    }
  }
})

test.skip('Calender', async({page}) => {

    const month = 'May';
    const year = "2027";
    const day = "26";
    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.waitForSelector('input#txtDate');

    await page.locator('input#txtDate').click();


    const selectedMonth = await page.locator('.ui-datepicker-month').selectOption(`${month}`);
    const selectedYear = await page.locator('.ui-datepicker-year').selectOption(`${year}`);

    const selectedDate = await page.locator(`//a[@class = 'ui-state-default'][text() = ${day}]`).click();

    await page.waitForTimeout(4000);
    
})


