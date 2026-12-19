import { test, expect } from '@playwright/test';

test('dashboard metric cards open the matching items in the feed', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: /Focus Today/ }).first().click();
  await page.waitForURL('**/priority');
  const banner = page.getByRole('status').filter({ hasText: 'Showing' });
  await expect(banner).toContainText('Focus Today');
  const focusCount = await page.locator('.priority-result').count();
  expect(focusCount).toBeGreaterThan(0);
  expect(focusCount).toBeLessThanOrEqual(4);
  await banner.getByRole('button', { name: 'Show all items' }).click();
  await expect(page.locator('.priority-result')).toHaveCount(6);
  await expect(page.getByRole('status').filter({ hasText: 'Showing' })).toHaveCount(0);

  await page.goto('/');
  await page.getByRole('link', { name: /Blocked teammates/ }).click();
  await page.waitForURL('**/priority');
  await expect(page.locator('.priority-result')).toHaveCount(2);
  await expect(page.locator('.priority-result .badge.blocked')).toHaveCount(2);

  // Navigating to the feed later does not keep the old quick view.
  await page.getByRole('link', { name: 'Dashboard' }).first().click();
  await page.getByRole('link', { name: 'Priority Feed' }).first().click();
  await expect(page.locator('.priority-result')).toHaveCount(6);
});

test('add item edge cases: punctuation-only titles are rejected and the owner follows the demo view', async ({ page }) => {
  await page.goto('/priority');
  await page.getByRole('button', { name: 'Add work item' }).press('Enter');
  const dialog = page.getByRole('dialog', { name: 'Add a work item' });
  await dialog.getByLabel('Title').fill('...');
  await dialog.getByRole('button', { name: 'Add item' }).click();
  await expect(dialog.getByRole('alert')).toContainText('3 to 80 characters');
  await dialog.getByLabel('Title').fill('Edge case title');
  await page.getByLabel('Demo view').selectOption('Maya Patel');
  await expect(dialog.getByLabel('Owner')).toHaveValue('Maya Patel');
});
