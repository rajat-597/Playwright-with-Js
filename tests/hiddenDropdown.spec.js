
import{test, expect} from '@playwright/test';

test('hidden dropdown', async({page}) => {

    page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    await page.locator("//input[@name = 'username']").fill('Admin');
    await page.locator("//input[@name = 'password']").fill('admin123');
    await page.getByRole('button', {type : 'submit'}).click();


    //click on Pim tab

    await page.locator("//div[@id = 'app']//ul/li[2]/a/span").click();

    // click on job title drop down

    await page.locator("(//div[@class = 'oxd-select-text-input'])[3]").click();

    // wait for dropdown lists 
    await page.waitForSelector("//div[@role='listbox']//span");
    const options =  await page.$$("//div[@role='listbox']//span");

    for(let option of options){
        let value = await option.textContent();
       // console.log(value);
       if(value.trim().includes('QA Lead')){
        await option.click();
       }
    }
    await page.waitForTimeout(5000);

})