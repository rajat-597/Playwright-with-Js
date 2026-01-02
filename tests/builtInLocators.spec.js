
/*
page.getByAltText() - to locate an element, usually image, by its text alternative.
page.getByPlaceholder() - to locate an input by placeholder.
page.getByRole() to locate by explicit and implicit accessibility attributes. button, Radio/check, links
page.getByText() to locate by text content.

page.getByLabel() to locate a form control by associated label's text.
page.getByTitle() to locate an element by its title attribute.
page.getByTestId() to locate an element based on its data-testid attribute (other attributes can be configured).

*/

import {test, expect} from '@playwright/test';

test('buillt-in Locators', async({page}) =>{

   await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
   
   let image =  await page.getByAltText('company-branding');
        await expect(image).toBeVisible();

        await page.getByPlaceholder('Username').fill('Admin');
        await page.getByPlaceholder('Password').type('admin123');

        await page.getByRole('button', {name : 'submit'}).click();

     
     const name = await page.locator("//li[@class = 'oxd-userdropdown']/span/p").textContent();
     await expect(page.getByText(name)).toBeVisible();


})

/* 
page.getByAltText() - image
page.getByLabel()
page.getByPlaceholder();
page.getByTestId()
page.getByRole - Aria role
page.getByTitle()
page.getByText()
 */