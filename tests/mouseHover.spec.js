
import {test, expect} from '@playwright/test';

test('Mouse hover', async({page}) => {

    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    const desktop = await page.locator("id=mousehover");

    await desktop.hover();

    await page.waitForTimeout(5000);
})