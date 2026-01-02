
const { test, expect } = require('@playwright/test');

test('home page', async ({page}) => {
    await page.goto('https://demoblaze.com/index.html');

    // to verify URL
      let pageURL = await page.url();
      console.log("PageUrl ", pageURL);

      await expect(page).toHaveURL('https://demoblaze.com/index.html');

          // to verify title
    let pageTitle = await page.title();
    console.log("pageTitle ", pageTitle);
    await expect(page).toHaveTitle('STORE');

      await page.close();
})

// page is the fixture in playwright which contains a lots of functions to interact with page.
// Note async will always return a promise and await will wait till the promise is resolve or reject.
// here test we are importing to create the test and expect to provide validation.
// goto - this command will open the url in the browser
// title - this will return the title
// url - this will return the url.