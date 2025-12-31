import {test, expect} from '@playwright/test';

test('1️⃣ Native HTML date input – W3Schools', async ({page}) => {
    await page.goto('https://www.w3schools.com/howto/howto_html_datepicker.asp');

    const dateInput = page.locator('input[type="date"]');
    await dateInput.fill('2025-12-29');
    await expect(dateInput).toHaveValue('2025-12-29');
});

test('2️⃣ jQuery UI Datepicker – Popup Calendar', async ({page}) => {
    await page.goto('https://jqueryui.com/datepicker/');

    // Calendar is inside iframe
    const frame = page.frameLocator('.demo-frame');
    const input = frame.locator('#datepicker');

    await input.click();

    while (!(await frame.getByText('December').isVisible())) {
        await frame.getByRole('button', {name: 'Next'}).click();
    }

    await frame.getByRole('link', {name: '29'}).click();
    await expect(input).toHaveValue(/12\/29/);
});

test('3️⃣ React Datepicker – reactdatepicker.com', async ({page}) => {
    await page.goto('https://reactdatepicker.com/');

    const input = page.locator('input').first();
    await input.click();

    while (!(await page.getByText('December 2025').isVisible())) {
        await page.getByLabel('Next Month').click();
    }

    await page.getByText('29').click();
    await expect(input).toHaveValue(/12\/29/);
});

test('4️⃣ Material UI Date Picker', async ({page}) => {
    await page.goto('https://mui.com/x/react-date-pickers/date-picker/');

    const input = page.getByLabel('Choose date');
    await input.click();

    await page.getByRole('button', {name: 'calendar view is open, switch to year view'}).click();
    await page.getByText('2025').click();
    await page.getByText('Dec').click();
    await page.getByRole('gridcell', {name: '29'}).click();

    await expect(input).toHaveValue(/12\/29/);
});

test('5️⃣ Ant Design Date Picker', async ({page}) => {
    await page.goto('https://ant.design/components/date-picker/');

    const input = page.locator('input').first();
    await input.click();

    await page.getByRole('button', {name: 'year'}).click();
    await page.getByText('2025').click();
    await page.getByText('Dec').click();
    await page.getByText('29').click();

    await expect(input).toHaveValue(/2025-12-29/);
});

test('6️⃣ Travel-style Calendar – PHPTravels', async ({page}) => {
    await page.goto('https://phptravels.net/home');

    const checkIn = page.locator('#checkin');
    await checkIn.click();

    while (!(await page.getByText('December 2025').isVisible())) {
        await page.getByRole('button', {name: 'Next'}).click();
    }

    await page.getByText('29').first().click();
    await expect(checkIn).toHaveValue(/29/);
});

test("Calendar validations", async ({page}) => {

    const monthNumber = "6";
    const date = "15";
    const year = "2040";
    const expectedList = [monthNumber, date, year];

    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
    await page.locator(".react-date-picker__inputGroup").click();
    await page.locator(".react-calendar__navigation__label").click();
    await page.locator(".react-calendar__navigation__label").click();
    await page.getByText(year).click();
    await page.locator(".react-calendar__year-view__months__month").nth(Number(monthNumber) - 1).click();
    await page.locator("//abbr[text()='" + date + "']").click();

    const inputs = page.locator('.react-date-picker__inputGroup__input')

    for (let i = 0; i < expectedList.length; i++) {
        const value = await inputs.nth(i).inputValue();
        expect(value).toEqual(expectedList[i]);

    }

})