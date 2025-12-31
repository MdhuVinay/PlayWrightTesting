// tests/e2e/place-order-mock.spec.js

import { test, expect, request } from '@playwright/test';
import { ApiUtils } from "../utils/ApiUtils";

const loginPayLoad = {
    userEmail: 'anshika@gmail.com',
    userPassword: 'Iamking@000',
};

const orderPayLoad = {
    orders: [{ country: 'India', productOrderedId: '68a961459320a140fe1ca57a' }],
};

// Fake backend response for "My Orders"
const fakeOrdersResponse = {
    data: [],
    message: 'No Orders',
};

let apiResponse;

test.beforeAll(async () => {
    // 🔑 FIX: Add baseURL here!
    const apiContext = await request.newContext({
        baseURL: 'https://rahulshettyacademy.com'
    });

    const apiUtils = new ApiUtils(apiContext, loginPayLoad);

    // Now this will work: POST → https://rahulshettyacademy.com/api/ecom/auth/login
    apiResponse = await apiUtils.createOrder(orderPayLoad);

    await apiContext.dispose();
});

test('@SP | Mock orders list and verify UI empty state', async ({ page }) => {
    await page.addInitScript((token) => {
        window.localStorage.setItem('token', token);
    }, apiResponse.token);

    // Register mock BEFORE navigation
    await page.route('**/api/ecom/order/get-orders-for-customer/**', async (route) => {
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify(fakeOrdersResponse),
        });
    });

    await page.goto('https://rahulshettyacademy.com/client');

    await page.locator("button[routerlink*='myorders']").click();

    const emptyMessage = page.locator('.mt-4');
    await expect(emptyMessage).toBeVisible();
    await expect(emptyMessage).toHaveText(/no orders/i);
});