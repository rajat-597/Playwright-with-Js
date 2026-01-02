
import {test, expect} from '@playwright/test';

test('Drag and Drop' , async({page}) => {

    await page.goto('https://demoqa.com/droppable/');

    await page.waitForSelector('#draggable');

    const dragElement = await page.locator("#draggable");

    const dropElement = await page.locator("#simpleDropContainer #droppable");

    // approach 1

    // await dragElement.hover();
    // await page.mouse.down();

    // await dropElement.hover();
    // await page.mouse.up();

    // second approach

    await dragElement.dragTo(dropElement);
    await page.waitForTimeout(5000);
})