import { test, expect } from '@playwright/test';

test('mouse users switch demo view from the persona menu; native select stays in sync', async ({ page }) => {
  await page.goto('/priority');
  await page.locator('.persona-menu .persona-pill').click();
  const list = page.locator('.persona-list');
  await expect(list).toBeVisible();
  await expect(list.locator('.persona-option')).toHaveCount(7);
  await expect(list).toContainText('Technical Writer');
  await list.locator('.persona-option', { hasText: 'Maya Patel' }).click();
  await expect(list).toHaveCount(0);
  await expect(page.getByLabel('Demo view')).toHaveValue('Maya Patel');
  await expect(page.locator('.persona-pill')).toContainText('Technical Writer');
  await page.locator('.persona-menu .persona-pill').click();
  await page.keyboard.press('Escape');
  await expect(page.locator('.persona-list')).toHaveCount(0);
});
