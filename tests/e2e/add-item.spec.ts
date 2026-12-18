import { test, expect } from '@playwright/test';

test('a user can add a made-up item, see it ranked, ask Radar about it, and reset', async ({ page }) => {
  await page.goto('/priority');
  await page.getByRole('button', { name: 'Add work item' }).press('Enter');
  const dialog = page.getByRole('dialog', { name: 'Add a work item' });
  await expect(dialog.getByText('Made-up items only.')).toBeVisible();
  await dialog.getByLabel('Title').fill('x');
  await dialog.getByRole('button', { name: 'Add item' }).click();
  await expect(dialog.getByRole('alert')).toContainText('3 to 80 characters');
  await dialog.getByLabel('Title').fill('Book venue for offsite');
  await dialog.getByLabel('Owner').selectOption('Maya Patel');
  await dialog.getByLabel('Impact').selectOption('100');
  await dialog.getByRole('button', { name: 'Add item' }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.getByText('Book venue for offsite').first()).toBeVisible();

  await page.getByLabel('Demo view').selectOption('Kenji Sato');
  await expect(page.getByText('Book venue for offsite')).toHaveCount(0);
  await page.getByLabel('Demo view').selectOption('Maya Patel');
  await expect(page.getByText('Book venue for offsite').first()).toBeVisible();

  await page.getByRole('button', { name: 'Ask Radar' }).click();
  await page.getByLabel('Ask Radar a question').fill('Tell me about venue');
  await page.getByRole('button', { name: 'Send' }).click();
  await expect(page.getByRole('log', { name: 'Conversation with Radar' })).toContainText('Book venue for offsite', { timeout: 15000 });

  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Reset Demo' }).click();
  await expect(page.locator('main').getByText('Book venue for offsite')).toHaveCount(0);
});
