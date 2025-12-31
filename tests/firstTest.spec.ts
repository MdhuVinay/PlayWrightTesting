import {test} from "@playwright/test";

test('the first test', async ({page}) => {
    await page.goto("https://playwright.dev/docs/best-practices")
})