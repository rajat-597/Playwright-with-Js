
import {test,expect} from '@playwright/test';

// only 
/* test.only('test1', async({page}) => {
    console.log('This is test 1');
}) */

// skip (we can skip using skip in test or using conditions)
/* test.skip('This test will be skipped', async({page}) => {
    console.log('This is test 2');
}) */

// skip based on condition
/* test('test3', async({page, browserName}) => {
    console.log('This is test 3'); // although we are skipping but this is test 3 will be printed as skip condition are true after that.
    if(browserName === 'chromium'){
        test.skip();
    }
}) */

    // it will also do the same thing as skip(it is to tell that there is some issue with code)
/* test.fixme('test4', async({page}) => {
    console.log('This is test 4');
}) */

    // fail
  //  note: if one is fail and other is pass then it will fail, but both exp and act are fail then it will pass
 /* test('test5', async({page}) => {
    test.fail();
    console.log('This is test 5');
     expect(2).toBe(1); 
}) */

    // fail
/* test('test6', async({page, browserName}) => {
    console.log('This is test 6');
    if(browserName === 'firefox') // actual -- fail
        {
        test.fail(); // expected -- fail (so overall it will pass)
    }
})  */

    test('test6', async({page}) => {
        // test.slow(); 
        test.setTimeout(5000);
    console.log('This is test 6');
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/#top');
})