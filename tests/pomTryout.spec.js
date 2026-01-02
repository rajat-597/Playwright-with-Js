
import {test, expect} from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { CartPage } from '../pages/CartPage';

test('End to End Test Case', async({page}) => {

    // login page
    const login = new LoginPage(page);

    await login.navigateToLoginPage();
    await login.SubmitLogin("Rajat179284", "Rajat12345@");

    await page.waitForTimeout(3000);

    // Homepage 

    const home = new HomePage(page);
    await home.selectProduct('Samsung galaxy s7');
    await  home.clickCart();

    // Add to cart

    const cart = new CartPage(page);
    await cart.presenceOfProduct('Samsung galaxy s7');

    const count = await cart.itemsCount(); // we cannot directly use expect(cart.itemsCount(), as async method returns promise, so first we need to store it in a variable and then use it.)
    await expect(count).toBe(9);
})