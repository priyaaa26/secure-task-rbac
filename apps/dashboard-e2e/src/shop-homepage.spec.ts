import { test, expect } from '@playwright/test';

test.describe('Dashboard App', () => {
  test('should load the dashboard application', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/dashboard/i);
  });
});
