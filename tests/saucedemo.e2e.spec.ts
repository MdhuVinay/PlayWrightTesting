import {test, expect} from '@playwright/test';

test('SauceDemo end-to-end flow', async ({page}) => {

    // 1. Open website
    await page.goto('https://www.saucedemo.com/');

    // 2. Login
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    // 3. Verify login success
    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.locator('.title')).toHaveText('Products');

    // 4. Add product to cart
    await page.locator('#add-to-cart-sauce-labs-backpack').click();

    // 5. Go to cart
    await page.locator('.shopping_cart_link').click();

    // 6. Verify product in cart
    await expect(page.locator('.inventory_item_name'))
        .toHaveText('Sauce Labs Backpack');

    // 7. Checkout
    await page.locator('#checkout').click();

    // 8. Enter checkout details
    await page.locator('#first-name').fill('Madhu');
    await page.locator('#last-name').fill('Vinay');
    await page.locator('#postal-code').fill('560001');
    await page.locator('#continue').click();

    // 9. Verify overview page
    await expect(page.locator('.title')).toHaveText('Checkout: Overview');

    // 10. Finish order
    await page.locator('#finish').click();

    // 11. Verify order success
    await expect(page.locator('.complete-header'))
        .toHaveText('Thank you for your order!');
});
