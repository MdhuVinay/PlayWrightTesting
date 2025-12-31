/*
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

if (PRODUCT_NAMES.length === 0) {
    throw new Error('No products found in products.csv');
}

const USER_EMAIL = process.env.E2E_EMAIL || 'kumarvinay@gmail.com';
const USER_PASSWORD = process.env.E2E_PASSWORD || 'K!ng@123';

test('Client App - Buy Multiple Products in Single Browser Session', async ({ page }) => {
    const products = page.locator('.card-body');

    // Login once
    await page.goto('https://rahulshettyacademy.com/client');
    await page.locator('#userEmail').fill(USER_EMAIL);
    await page.locator('#userPassword').fill(USER_PASSWORD);
    await page.locator("[value='Login']").click();

    await page.waitForLoadState('networkidle');
    await products.first().waitFor({ state: 'visible' });

    // Add all products to cart
    for (const PRODUCT_NAME of PRODUCT_NAMES) {
        let found = false;
        for (let i = 0; i < await products.count(); i++) {
            const title = await products.nth(i).locator('b').textContent();
            if (title?.trim() === PRODUCT_NAME) {
                await products.nth(i).locator('text= Add To Cart').click();
                console.log(`✅ Added to cart: ${PRODUCT_NAME}`);
                found = true;
                break;
            }
        }
        expect(found, `Product "${PRODUCT_NAME}" not found. Check exact name/case in CSV`).toBeTruthy();
    }

    // Go to cart and verify
    await page.locator("[routerlink*='cart']").click();
    await page.locator('div li').first().waitFor();

    for (const name of PRODUCT_NAMES) {
        await expect(page.locator(`h3:has-text("${name}")`)).toBeVisible();
    }

    await page.getByText('Checkout').click();

    // FIXED: Country selection - avoids strict mode violation
    await page.getByPlaceholder('Select Country').pressSequentially('ind', { delay: 100 });
    const dropdown = page.locator('.ta-results');
    await dropdown.waitFor();

    // This selector matches ONLY the exact " India" button (with leading space and icon)
    await dropdown.locator('button').filter({ hasText: /^ India$/ }).click();
    // Alternative (also safe): await dropdown.locator('button:has-text(" India")').first().click();

    // Verify email and place order
    await expect(page.locator('.user__name [type="text"]').first()).toHaveText(USER_EMAIL);
    await page.locator('.action__submit').click();
    await expect(page.locator('.hero-primary')).toHaveText(' Thankyou for the order. ');

    // Capture order ID
    const orderIdLabel = await page.locator('.em-spacer-1 .ng-star-inserted').first().textContent();
    const orderId = orderIdLabel?.replace(/\|\s*|\s*\|/g, '').trim() ?? '';

    console.log(`✅ Order placed successfully!`);
    console.log(`Products: ${PRODUCT_NAMES.join(', ')}`);
    console.log(`Order ID: ${orderId}`);

    expect(orderId).not.toBe('');

    console.log('🎉 Multi-product purchase completed in SINGLE browser window!');
});*/
