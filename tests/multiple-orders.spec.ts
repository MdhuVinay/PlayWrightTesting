import { test, expect } from '@playwright/test';
import { readFileSync } from 'fs';
import { join } from 'path';

// Load products from CSV
const csvFilePath = join(process.cwd(), 'test-data', 'products.csv');
const csvContent = readFileSync(csvFilePath, 'utf-8');

const PRODUCT_NAMES: string[] = csvContent
    .trim()
    .split('\n')
    .slice(1) // skip header
    .map(line => line.trim())
    .filter(line => line.length > 0)
    .map(line => line.split(',')[0].trim());

const USER_EMAIL = process.env.E2E_EMAIL || 'kumarvinay@gmail.com';
const USER_PASSWORD = process.env.E2E_PASSWORD || 'K!ng@123';

// Each product gets its own test → separate browser window → separate order
for (const PRODUCT_NAME of PRODUCT_NAMES) {
    test(`Place separate order for "${PRODUCT_NAME}"`, async ({ page }) => {
        const products = page.locator('.card-body');

        // Login
        await page.goto('https://rahulshettyacademy.com/client');
        await page.locator('#userEmail').fill(USER_EMAIL);
        await page.locator('#userPassword').fill(USER_PASSWORD);
        await page.locator("[value='Login']").click();

        await page.waitForLoadState('networkidle');
        await products.first().waitFor({ state: 'visible' });

        // Add this one product
        let found = false;
        for (let i = 0; i < await products.count(); i++) {
            const title = await products.nth(i).locator('b').textContent();
            if (title?.trim() === PRODUCT_NAME) {
                await products.nth(i).locator('text= Add To Cart').click();
                found = true;
                break;
            }
        }
        expect(found, `Product "${PRODUCT_NAME}" not found on dashboard`).toBeTruthy();

        // Go to cart & checkout
        await page.locator("[routerlink*='cart']").click();
        await page.locator('div li').first().waitFor();
        await expect(page.locator(`h3:has-text("${PRODUCT_NAME}")`)).toBeVisible();
        await page.getByText('Checkout').click();

        // Select India (fixed strict mode issue)
        await page.getByPlaceholder('Select Country').pressSequentially('ind', { delay: 100 });
        await page.locator('.ta-results').waitFor();
        await page.locator('.ta-results button').filter({ hasText: /^ India$/ }).click();

        // Place order
        await expect(page.locator('.user__name [type="text"]').first()).toHaveText(USER_EMAIL);
        await page.locator('.action__submit').click();
        await expect(page.locator('.hero-primary')).toHaveText(' Thankyou for the order. ');

        // Capture order ID
        const orderIdLabel = await page.locator('.em-spacer-1 .ng-star-inserted').first().textContent();
        const orderId = orderIdLabel?.replace(/\|\s*|\s*\|/g, '').trim() ?? '';

        console.log(`Order placed for "${PRODUCT_NAME}" | Order ID: ${orderId}`);
    });
}