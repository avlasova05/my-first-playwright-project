const { test, expect } = require('@playwright/test');
const { addStep } = require('allure-playwright');

test('Test Login', async ({ page }) => {
  addStep('Open login page');
  await page.goto('https://example.com/login');
  
  addStep('Enter username and password');
  await page.fill('#username', 'user');
  await page.fill('#password', 'pass');
  await page.click('button[type="submit"]');
  
  addStep('Verify successful login');
  await expect(page).toHaveURL('https://example.com/dashboard');
});