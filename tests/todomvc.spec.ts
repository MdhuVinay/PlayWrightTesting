import {test, expect} from '@playwright/test';

test.describe('TodoMVC E2E Tests', () => {
    // Navigate to the app before each test
    test.beforeEach(async ({page}) => {
        await page.goto('https://demo.playwright.dev/todomvc');
    });

    test('should add a new todo item', async ({page}) => {
        const newTodoInput = page.getByPlaceholder('What needs to be done?');

        // Add a todo
        await newTodoInput.fill('Buy milk');
        await newTodoInput.press('Enter');

        // Verify it appears in the list
        const todoItem = page.getByText('Buy milk');
        await expect(todoItem).toBeVisible();
        await expect(page.getByTestId('todo-count')).toHaveText('1 item left');
    });

    test('should add multiple todos and mark one as completed', async ({page}) => {
        const newTodoInput = page.getByPlaceholder('What needs to be done?');

        // Add first todo
        await newTodoInput.fill('Learn Playwright');
        await newTodoInput.press('Enter');

        // Add second todo
        await newTodoInput.fill('Write E2E tests');
        await newTodoInput.press('Enter');

        // Verify both are added
        await expect(page.getByText('Learn Playwright')).toBeVisible();
        await expect(page.getByText('Write E2E tests')).toBeVisible();
        await expect(page.getByTestId('todo-count')).toHaveText('2 items left');

        // Mark the first one as completed
        await page.getByText('Learn Playwright').locator('../input[type="checkbox"]').check();

        // Verify counter updates and completed filter works
        await expect(page.getByTestId('todo-count')).toHaveText('1 item left');

        // Switch to Completed filter
        await page.getByRole('link', {name: 'Completed'}).click();
        await expect(page.getByText('Learn Playwright')).toBeVisible();
        await expect(page.getByText('Write E2E tests')).not.toBeVisible();
    });

    test('should clear completed todos', async ({page}) => {
        const newTodoInput = page.getByPlaceholder('What needs to be done?');

        // Add and complete a todo
        await newTodoInput.fill('Temporary task');
        await newTodoInput.press('Enter');
        await page.getByText('Temporary task').locator('../input[type="checkbox"]').check();

        // Clear completed
        await page.getByRole('button', {name: 'Clear completed'}).click();

        // Verify it's gone
        await expect(page.getByText('Temporary task')).not.toBeVisible();
        await expect(page.getByTestId('todo-count')).toHaveText('0 items left');
    });
});