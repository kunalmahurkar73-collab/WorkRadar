import { test, expect } from '@playwright/test';

// Fixes for the Step 11 friend-session feedback (dashboard/details needed scrolling, search felt empty, sources hard to scan).
test.use({ viewport: { width: 390, height: 844 } });

test('dashboard shows who is blocked without scrolling on a phone', async ({ page }) => {
  await page.goto('/');
  const strip = page.getByRole('region', { name: 'Blocked right now' });
  await expect(strip).toBeVisible();
  await expect(strip).toContainText('Marcus Chen');
  await expect(strip).toContainText('Security & Mobile Engineer');
  const box = await strip.boundingBox();
  expect(box!.y).toBeLessThan(844);                    // starts inside the first screen
  await page.getByLabel('Demo view').selectOption('Maya Patel');
  await expect(page.getByRole('region', { name: 'Blocked right now' })).toContainText('Nobody is blocked right now');
});

test('item details put owner, due date, blocker and the actions near the top', async ({ page }) => {
  await page.goto('/work-items/DEMO-398');
  const glance = page.getByLabel('At a glance');
  await expect(glance).toContainText('Marcus Chen');
  await expect(glance).toContainText('Mobile QA');
  const done = page.getByRole('button', { name: 'Mark Done' });
  await expect(done).toBeVisible();
  expect((await done.boundingBox())!.y).toBeLessThan(844 * 1.6);   // within about one and a half screens
});

test('evidence shows a source icon and where it came from; search offers suggestions', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.activity-list .source-icon').first()).toBeVisible();
  await page.goto('/search');
  await expect(page.getByRole('region', { name: 'Search suggestions' })).toBeVisible();
  await page.getByRole('button', { name: 'checkout' }).click();
  await expect(page.getByRole('status').filter({ hasText: 'permitted' })).toContainText('found');
  await expect(page.getByText('DEMO-402').first()).toBeVisible();
});
