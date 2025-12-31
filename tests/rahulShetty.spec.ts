import {expect, test} from "@playwright/test";

test('incorrect username and password test', async ({page}) => {
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    await page.locator("#username").fill("rahulshetty")
    await page.locator("#password").fill("password")
    await page.locator("#signInBtn").click()
    await expect(page.locator("[style*='block']")).toContainText('Incorrect')
});

test('correct username and password test', async ({page}) => {
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    await page.locator("#username").fill("rahulshettyacademy")
    await page.locator("#password").fill("learning")
    await page.locator("#signInBtn").click()
    console.log(await page.locator("a:has-text('iphone X')").textContent());
   // await page.locator("a:has-text('iphone X')").first().textContent()
   // await page.locator("a:has-text('iphone X')").nth(1).textContent()
    await page.locator("a:has-text('iphone X')").allTextContents();
    const all = page.locator('input[type="checkbox"]');
    
});