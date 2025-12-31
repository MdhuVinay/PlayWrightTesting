import {test, expect} from '@playwright/test';

test('test', async ({page}) => {
    await page.goto('https://www.youtube.com/');
    await page.getByRole('combobox', {name: 'Search'}).click();
    await page.getByRole('combobox', {name: 'Search'}).fill('onde ondu');
    // This works perfectly in one line
    // await page.getByRole('combobox', { name: 'Search' }).fill('onde ondu');
    await page.getByRole('button', {name: 'onde ondu sala devil song'}).click();
    await page.locator('#inline-player > #container').click();
    await page.locator('#movie_player video').click();
});

test('test2', async ({ page }) => {
    await page.goto('https://www.youtube.com/');

    // Search and navigate
    await page.getByRole('combobox', { name: 'Search' }).fill('devil');
    await page.keyboard.press('Enter');

    // Soften this locator if needed (e.g. partial text) to reduce brittleness
    await page.getByRole('link', { name: /The Devil - Official Trailer/i }).first().click();

    const skipButton = page.locator(":text-is('Skip')")

    try {
        // Wait at most 5s for the button to become visible
        await skipButton.waitFor({ state: 'visible', timeout: 5000 });
        await skipButton.click();
        console.log('Ad skipped successfully.');
    } catch {
        console.log('Skip button did not appear; continuing with video.');
    }

    await page.pause();
});


test('test3', async ({ page }) => {
    await page.goto('https://www.youtube.com/');
    await page.getByRole('combobox', { name: 'Search' }).click();
    await page.getByRole('combobox', { name: 'Search' }).fill('devil kannada trailer');
    await page.getByRole('combobox', { name: 'Search' }).press('Enter');
    await page.getByTitle('The Devil - Official Trailer | Darshan, Rachana Rai | Prakash Veer | B Ajaneesh').click();
    await page.getByRole('button', { name: 'Skip', exact: true }).click();
    // await page.locator('.ytp-timed-markers-container').click();
    // await page.locator('.ytp-timed-markers-container').click();
    // await page.locator('#movie_player video').click();
    // await page.locator('.ytp-timed-markers-container').click();
    // await page.getByRole('button', { name: 'Play keyboard shortcut k' }).click();
});

test('test4', async ({ page }) => {
    await page.goto('https://www.youtube.com/');

    await page.getByRole('combobox', { name: 'Search' }).fill('devil kannada trailer');
    await page.keyboard.press('Enter');

    await page.getByTitle('The Devil - Official Trailer | Darshan, Rachana Rai | Prakash Veer | B Ajaneesh').click();

    const skipBtn = page.getByRole('button', { name: 'Skip', exact: true });

    if (await skipBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
        await skipBtn.click();
    }
    await page.pause()
});




test('test flipkart', async ({ page }) => {
    await page.goto('https://www.flipkart.com/');
    await page.getByRole('link', { name: 'Women Slipper Flip Flops' }).click();
    const page1Promise = page.waitForEvent('popup');
    await page.getByRole('link', { name: 'Accupressure Women Slippers' }).click();
    const page1 = await page1Promise;
});

