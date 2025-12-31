import {expect, test} from "@playwright/test";

test('browser context test', async ({page}) => {
    /*const context = await browser.newContext();
    const page = await context.newPage();*/
    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google")

});