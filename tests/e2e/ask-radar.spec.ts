import { expect, test } from '@playwright/test';

const open = async (page: import('@playwright/test').Page) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Hi, Jordan.' })).toBeVisible();
  await page.getByRole('button', { name: 'Ask Radar', exact: true }).click();
  await expect(page.getByLabel('Ask Radar assistant')).toBeVisible();
};
const ask = async (page: import('@playwright/test').Page, question: string) => {
  const box = page.getByLabel('Ask Radar a question');
  await box.fill(question);
  await box.press('Enter');
};

test('simulated assistant answers grounded questions with streaming and citations', async ({ page }) => {
  await open(page);
  await expect(page.getByText('Simulated AI', { exact: true })).toBeVisible();
  await ask(page, 'What should I focus on today?');
  const log = page.getByRole('log', { name: 'Conversation with Radar' });
  await expect(log).toContainText('DEMO-402', { timeout: 15000 });
  await expect(log.getByRole('link', { name: 'DEMO-402' })).toBeVisible({ timeout: 15000 });
  await expect(page.getByRole('button', { name: 'Send' })).toBeDisabled();
  await ask(page, 'Are you a real AI?');
  await expect(log).toContainText('simulated assistant', { timeout: 15000 });
  await log.getByRole('link', { name: 'DEMO-402' }).first().click();
  await expect(page.getByRole('heading', { name: 'Work Item Details' })).toBeVisible();
});

test('assistant never leaks other actors work and resets when the demo view changes', async ({ page }) => {
  await open(page);
  await page.getByLabel('Demo view').selectOption('Maya Patel');
  await page.getByRole('button', { name: 'Ask Radar', exact: true }).click();
  await ask(page, 'Tell me about DEMO-402');
  const log = page.getByRole('log', { name: 'Conversation with Radar' });
  await expect(log).toContainText("can't see DEMO-402", { timeout: 15000 });
  await expect(log).not.toContainText('Checkout');
  await page.getByLabel('Demo view').selectOption('Jordan Taylor');
  await page.getByRole('button', { name: 'Ask Radar', exact: true }).click();
  await expect(page.getByRole('log', { name: 'Conversation with Radar' })).not.toContainText("can't see DEMO-402");
});

test('assistant answers instantly under reduced motion and closes with Escape', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  await open(page);
  await ask(page, 'Who is blocked and why?');
  await expect(page.getByRole('log', { name: 'Conversation with Radar' })).toContainText('Marcus Chen', { timeout: 5000 });
  await page.keyboard.press('Escape');
  await expect(page.getByLabel('Ask Radar assistant')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Ask Radar', exact: true })).toBeFocused();
  await context.close();
});
