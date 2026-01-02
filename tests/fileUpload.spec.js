
const {test, expect} = require('@playwright/test');

test.skip('single file upload', async({page}) => {

    await page.goto('https://www.foundit.in/resume');

    await page.waitForSelector('.mqfihd-upload');

    await page.locator('.mqfihd-upload').click();

    await page.locator('#file-upload').setInputFiles('tests/uploadFiles/testFile01.pdf');

    await page.waitForTimeout(5000);

})

test('multiple file upload', async({page}) => {

    await page.goto('https://davidwalsh.name/demo/multiple-file-upload.php');

    await page.waitForSelector('#filesToUpload');

    await page.locator('#filesToUpload').setInputFiles(["tests/uploadFiles/testFile01.pdf", "tests/uploadFiles/testFile02.pdf"]);

    await expect(page.locator('#fileList li:nth-child(1)')).toHaveText('testFile01.pdf');

    await expect(page.locator('#fileList li:nth-child(2)')).toHaveText('testFile02.pdf');

    await page.waitForTimeout(4000);

    // remove element (pass empty array)

    await page.locator('#filesToUpload').setInputFiles([]);

    await expect(page.locator('#fileList li:nth-child(1)')).toHaveText('No Files Selected');

  await page.waitForTimeout(4000);





    


})