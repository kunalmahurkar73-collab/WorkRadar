import { test, expect } from '@playwright/test';

test('a tester can give general feedback and rate an Ask Radar answer', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Give feedback' }).press('Enter');
  const dialog = page.getByRole('dialog', { name: 'Give feedback' });
  await expect(dialog.getByText('No personal or company data.')).toBeVisible();
  await dialog.getByRole('button', { name: 'Send feedback' }).click();
  await expect(dialog.getByRole('alert')).toContainText('rating');
  await dialog.getByLabel('What is your feedback about?').selectOption('priority_feed');
  await dialog.getByRole('radio', { name: '5' }).check();
  await dialog.getByLabel(/What worked/).fill('visit https://example.test');
  await dialog.getByRole('button', { name: 'Send feedback' }).click();
  await expect(dialog.getByRole('alert')).toContainText('links');
  await dialog.getByLabel(/What worked/).fill('Clear and fast');
  await dialog.getByRole('button', { name: 'Send feedback' }).click();
  await expect(dialog.getByRole('status')).toContainText('Thank you');
  await dialog.getByRole('button', { name: 'Done' }).click();

  await page.getByRole('button', { name: 'Ask Radar' }).click();
  await page.getByLabel('Ask Radar a question').fill('What is blocked?');
  await page.getByRole('button', { name: 'Send' }).click();
  await page.getByRole('button', { name: 'Helpful answer', exact: true }).click({ timeout: 15000 });
  await expect(page.getByText('Thanks for the feedback')).toBeVisible();
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('workradar-feedback') ?? '[]').map((row: { kind: string }) => row.kind));
  expect(stored).toEqual(['general', 'answer_helpful']);
});
