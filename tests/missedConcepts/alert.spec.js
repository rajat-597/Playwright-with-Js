
import {test, expect} from '@playwright/test';

test.skip('Alert dialog handle', async({page}) =>{

    await page.goto('https://rahulshettyacademy.com/AutomationPractice/#top');

    page.on('dialog', async(dialog) => {
      await expect(dialog.type()).toContain('alert');
      await expect(dialog.message()).toContain('Hello , share this practice page and share your knowledge');
        dialog.accept();
    })

    await page.locator('#alertbtn').click();


})


test.skip('handle dropdown', async({page}) =>{

    await page.goto('https://rahulshettyacademy.com/AutomationPractice/#top');

    await page.waitForSelector('#dropdown-class-example');

    await page.locator('#dropdown-class-example').click();

   await page.locator('#dropdown-class-example').selectOption({label:'Option1'});

   await page.waitForTimeout(3000);

})


test.skip('Radio Button', async({page}) =>{

    await page.goto('https://rahulshettyacademy.com/AutomationPractice/#top');

    await page.waitForSelector("//input[@value = 'radio1']");

    const radio = await page.locator("//input[@value = 'radio1']");
    await radio.check();
    await expect(radio.isChecked()).toBeTruthy();


})

test.skip('CheckBox', async({page}) =>{

    await page.goto('https://rahulshettyacademy.com/AutomationPractice/#top');

    const checkboxes = await ['input#checkBoxOption1', 'input#checkBoxOption3'];

    for(let checkbox of checkboxes){
      await page.locator(checkbox).check();
      await expect(await page.locator(checkbox).isChecked()).toBeTruthy();
    }

    await page.waitForTimeout(5000);

})

test.skip('mouse Hover@sanity', async({page}) =>{

    await page.goto('https://rahulshettyacademy.com/AutomationPractice/#top');

    await page.waitForSelector('#mousehover');
    await page.locator('#mousehover').hover();

    await page.waitForTimeout(5000);
})

test.skip('upload Files' , async({page}) => {
  await page.goto('https://davidwalsh.name/demo/multiple-file-upload.php');

   await page.waitForSelector('#filesToUpload');
 // const file = await["tests/uploadFiles/file-sample_01.pdf", "tests/uploadFiles/file-sample_02.pdf"];
  // await page.locator('#filesToUpload').setInputFiles(file);

  // to upload single file
  await page.locator("#filesToUpload").setInputFiles("tests/uploadFiles/file-sample_01.pdf");
  await page.waitForTimeout(4000);

})

test('Reporter1', async() => {
  console.log("Hello world");
})

test('Reporter2', async() => {
  console.log("Hello Team");
})

test('Reporter3', async() => {
  console.log("GOod evening");
})




