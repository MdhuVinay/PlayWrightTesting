// tests/e2e/place-order.spec.ts

import { test, expect, request } from '@playwright/test';
import { ApiUtils, CreateOrderResponse } from '../utils/ApiUtils';

const BASE_URL = 'https://rahulshettyacademy.com';

const loginPayload = {
    userEmail: 'kumarvinay@gmail.com',
    userPassword: 'K!ng@123',
};

const orderPayload = {
    orders: [{ country: 'Cuba', productOrderedId: '68a961459320a140fe1ca57a' }],
};

let orderData: CreateOrderResponse;

test.beforeAll(async () => {
    const apiContext = await request.newContext({ baseURL: BASE_URL });
    const apiUtils = new ApiUtils(apiContext, loginPayload);

    orderData = await apiUtils.createOrder(orderPayload);

    await apiContext.dispose();
});

test('@API + UI | Verify created order appears in My Orders', async ({ page }) => {
    // Inject token early
    await page.addInitScript((token: string) => {
        window.localStorage.setItem('token', token);
    }, orderData.token);

    await page.goto(`${BASE_URL}/client`);

    // More resilient button locator (text + role)
    await page.getByRole('button', { name: /orders/i }).click();

    // Wait for table to load
    await expect(page.locator('tbody')).toBeVisible();

    // Locate exact order row
    const orderRow = page.locator(`tbody tr:has(th:has-text("${orderData.orderId}"))`);

    await expect(orderRow).toBeVisible({ timeout: 10000 });

    // Click the "View" button in that row
    await orderRow.getByRole('button', { name: /view/i }).click();

    // Verify order ID in details
    const detailsOrderId = await page.locator('.col-text').textContent();
    expect(detailsOrderId?.trim()).toBe(orderData.orderId); // Use .toBe() for exact match (more reliable)
});