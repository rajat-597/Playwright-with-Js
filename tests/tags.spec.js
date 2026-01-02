
import {test, expect} from '@playwright/test';

test('test1@smoke', async({page}) => {

    console.log('This is my test 1 ... ');

})

test('test2@sanity', async({page}) => {

    console.log('This is my test 2 ... ');

})

test('test3@smoke', async({page}) => {

    console.log('This is my test 3 ... ');

})

test('test4@sanity', async({page}) => {

    console.log('This is my test 4 ... ');

})

test('[@smoke][@sanity]test5', async({page}) => {

    console.log('This is my test 5 ... ');

})