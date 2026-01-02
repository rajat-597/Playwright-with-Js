
import {test, expect } from '@playwright/test';

let page;

test.beforeEach(async({browser}) => { 
     page = await browser.newPage();
    console.log("I am inside before each ... ");
})

test.afterEach(async() => {
    console.log("I am inside After each ... ");
})

/* test('Home', async() => {
    console.log('I am inside homepage .. ');
})

test('Add to cart', async() => {
 console.log(' I am inside add to cart page ... ');
}) */


 test.describe("Login functionality", async() => {
    test('[@smoke] valid Login scenario with correct credentials', async() => {
        console.log('test1');
    })

     test('[@smoke][@regression] invalid Login scenario with wrong credentials', async() => {
        console.log('test2');
    })
 })

  test.describe("HomePage functionality", async() => {
    test('[@smoke] check title', async() => {
        console.log('test3');
    })

     test('[@smoke][@regression] check links present on homepage', async() => {
        console.log('test4');
    })

      test('[@smoke][@regression] check logo present on homepage', async() => {
        console.log('test5');
    })
 })



 

