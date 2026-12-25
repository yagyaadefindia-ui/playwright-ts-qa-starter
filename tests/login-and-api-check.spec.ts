import { test, expect } from '@playwright/test';

/**
 * Sample starter pattern demonstrating:
 * 1. User-facing semantic locators
 * 2. Waiting on an API response rather than hard-coded sleeps
 * 3. Web-first assertions with built-in auto-waiting
 *
 * Replace BASE_URL and sample credentials with a local/staging app before running.
 */
test.describe('Authentication & API/UI verification (template)', () => {
  test('submits login form and verifies response and dashboard state', async ({ page }) => {
    await page.goto('https://example.com/login');

    const [loginResponse] = await Promise.all([
      page.waitForResponse((res) => res.url().includes('/api/login') && res.request().method() === 'POST'),
      (async () => {
        await page.getByLabel('Email').fill('qa-user@example.com');
        await page.getByLabel('Password').fill('replace-with-env-secret');
        await page.getByRole('button', { name: 'Sign in' }).click();
      })(),
    ]);

    expect(loginResponse.status()).toBe(200);
    await expect(page.getByRole('heading', { name: /dashboard/i })).toBeVisible();
  });
});
