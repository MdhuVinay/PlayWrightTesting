import {test, expect} from '@playwright/test';
import {readFileSync} from 'fs';
import {join} from 'path';

// Load products from CSV
const csvFilePath = join(process.cwd(), 'test-data', 'products.csv');
const csvContent = readFileSync(csvFilePath, 'utf-8');

const PRODUCT_NAMES: string[] = csvContent
    .trim()
    .split('\n')
    .slice(1)
    .map(line => line.trim())
    .filter(line => line.length > 0)
    .map(line => line.split(',')[0].trim());

const USER_EMAIL = process.env.E2E_EMAIL || 'kumarvinay@gmail.com';
const USER_PASSWORD = process.env.E2E_PASSWORD || 'K!ng@123';

// Only ONE test → ONE browser window → ONE order with all products
test(`Buy all products in one order: ${PRODUCT_NAMES.join(', ')}`, async ({page}) => {
    const products = page.locator('.card-body');

    // Login once
    await page.goto('https://rahulshettyacademy.com/client');
    await page.locator('#userEmail').fill(USER_EMAIL);
    await page.locator('#userPassword').fill(USER_PASSWORD);
    await page.locator("[value='Login']").click();

    await page.waitForLoadState('networkidle');
    await products.first().waitFor({state: 'visible'});

    // Add ALL products to cart
    for (const name of PRODUCT_NAMES) {
        let found = false;
        for (let i = 0; i < await products.count(); i++) {
            const title = await products.nth(i).locator('b').textContent();
            if (title?.trim() === name) {
                await products.nth(i).locator('text= Add To Cart').click();
                console.log(`Added to cart: ${name}`);
                found = true;
                break;
            }
        }
        expect(found, `Product "${name}" not found on dashboard`).toBeTruthy();
    }

    // Go to cart and verify all items
    await page.locator("[routerlink*='cart']").click();
    await page.locator('div li').first().waitFor();

    for (const name of PRODUCT_NAMES) {
        await expect(page.locator(`h3:has-text("${name}")`)).toBeVisible();
    }

    await page.getByText('Checkout').click();

    // Select India (fixed)
    await page.getByPlaceholder('Select Country').pressSequentially('ind', {delay: 100});
    await page.locator('.ta-results').waitFor();
    await page.locator('.ta-results button').filter({hasText: /^ India$/}).click();

    // Place order
    await expect(page.locator('.user__name [type="text"]').first()).toHaveText(USER_EMAIL);
    await page.locator('.action__submit').click();
    await expect(page.locator('.hero-primary')).toHaveText(' Thankyou for the order. ');

    // Capture final order ID
    const orderIdLabel = await page.locator('.em-spacer-1 .ng-star-inserted').first().textContent();
    const orderId = orderIdLabel?.replace(/\|\s*|\s*\|/g, '').trim() ?? '';

    console.log(`Single order placed with ${PRODUCT_NAMES.length} items`);
    console.log(`Products: ${PRODUCT_NAMES.join(', ')}`);
    console.log(`Order ID: ${orderId}`);
});