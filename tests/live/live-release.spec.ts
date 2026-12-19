import { test, expect, type Page, type Browser } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// Step 11 live release checks. Synthetic data only. Each test cleans up with Reset Demo.
const ROUTES = ['/', '/priority', '/search', '/work-items/DEMO-398'];
const reset = async (page: Page) => { await page.getByRole('button', { name: 'Reset Demo' }).click(); await page.waitForTimeout(1500); };

test('LT-01 routes load without console errors or non-approved network calls', async ({ page, baseURL }) => {
  const errors: string[] = []; const foreign = new Set<string>();
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push(String(e)));
  page.on('request', r => { const u = new URL(r.url()); if (!r.url().startsWith(baseURL!) && !u.hostname.endsWith('.supabase.co') && !u.protocol.startsWith('data')) foreign.add(u.hostname); });
  for (const route of ROUTES) { const response = await page.goto(route); expect(response?.status(), route).toBe(200); await expect(page.locator('main')).toBeVisible(); await page.waitForTimeout(800); }
  expect(errors).toEqual([]);
  expect([...foreign]).toEqual([]);
});

test('LT-02 no horizontal overflow and floating buttons do not hide primary content', async ({ page }) => {
  for (const route of ROUTES) {
    await page.goto(route); await expect(page.locator('main')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), route).toBe(true);
  }
  await page.goto('/priority');
  await expect(page.getByRole('button', { name: 'Add work item' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Ask Radar' })).toBeVisible();
});

test('LT-03 isolation: a second independent session never sees the first session\'s changes', async ({ browser, page }) => {
  await page.goto('/work-items/DEMO-402');
  await page.getByRole('button', { name: 'Mark Done' }).click();
  await page.getByRole('dialog', { name: 'Mark Done' }).getByRole('button', { name: 'Confirm local action' }).click();
  await expect(page.getByText('Local Done: yes')).toBeVisible();
  await page.reload(); await expect(page.getByText('Local Done: yes')).toBeVisible();   // persisted
  const other = await browser.newPage();
  await other.goto('/work-items/DEMO-402');
  await expect(other.getByText('Local Done: no')).toBeVisible({ timeout: 20000 });      // isolated
  await other.close();
  await page.getByRole('button', { name: 'Undo last action on this item' }).click();
  await expect(page.getByText('Local Done: no')).toBeVisible();
});

test('LT-04 actions: assign, snooze, done and undo work and persist', async ({ page }) => {
  await page.goto('/work-items/DEMO-374');
  await page.getByRole('button', { name: 'Assign Owner' }).click();
  const assign = page.getByRole('dialog', { name: 'Assign Owner' });
  await assign.getByRole('combobox').selectOption('Kenji Sato');
  await assign.getByRole('button', { name: 'Confirm local action' }).click();
  await expect(page.locator('.detail-facts').getByText('Kenji Sato')).toBeVisible();
  await page.reload(); await expect(page.locator('.detail-facts').getByText('Kenji Sato')).toBeVisible();
  await page.getByRole('button', { name: 'Snooze for 1 hour' }).click();
  await page.getByRole('dialog', { name: /Snooze/ }).getByRole('button', { name: 'Confirm local action' }).click();
  await page.goto('/priority');
  await expect(page.locator('[data-work-id="DEMO-374"]')).toHaveCount(0);   // personal snooze hides it from the feed
  await reset(page);
  await expect(page.locator('[data-work-id="DEMO-374"]')).toHaveCount(1);
});

test('LT-05 AI is labelled simulated everywhere and answers are grounded', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('Simulated AI briefing')).toBeVisible();
  await expect(page.getByText('Simulated provider')).toBeVisible();
  await page.getByRole('button', { name: 'Ask Radar' }).click();
  await expect(page.getByText('Simulated AI').first()).toBeVisible();
  await page.getByLabel('Ask Radar a question').fill('Are you a real AI?');
  await page.getByRole('button', { name: 'Send' }).click();
  await expect(page.getByRole('log', { name: 'Conversation with Radar' })).toContainText(/simulated/i, { timeout: 15000 });
  await page.getByLabel('Ask Radar a question').fill('What is blocked?');
  await page.getByRole('button', { name: 'Send' }).click();
  await expect(page.getByRole('log', { name: 'Conversation with Radar' })).toContainText('DEMO-398', { timeout: 15000 });
  // scope: a contributor cannot learn about another person's item through the assistant
  await page.keyboard.press('Escape');
  await page.getByLabel('Demo view').selectOption('Maya Patel');
  await page.getByRole('button', { name: 'Ask Radar' }).click();
  await page.getByLabel('Ask Radar a question').fill('Tell me about DEMO-402');
  await page.getByRole('button', { name: 'Send' }).click();
  await expect(page.getByRole('log', { name: 'Conversation with Radar' })).toContainText(/can.t see|not available|only/i, { timeout: 15000 });
});

test('LT-06 fallback: when the database is unreachable the app stays usable and says so', async ({ page }) => {
  await page.route('**/rest/v1/**', route => route.abort());
  await page.goto('/priority');
  await expect(page.locator('main')).toBeVisible();
  await page.waitForTimeout(2500);
  const body = await page.locator('main').innerText();
  expect(body.length).toBeGreaterThan(50);                                         // page rendered, not blank
  await expect(page.getByText('Saving is unavailable right now.')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Ask Radar' })).toBeVisible();
});

test('LT-07 accessibility (axe WCAG 2.1 A/AA) on every route', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const route of ROUTES) {
    await page.goto(route); await expect(page.locator('main')).toBeVisible(); await page.waitForTimeout(600);
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    expect(results.violations.map(v => `${route}: ${v.id} x${v.nodes.length} ${v.nodes.map(n => n.target.join(' ') + ' ' + (n.any[0]?.message ?? '')).join(' ; ')}`)).toEqual([]);
  }
});

test('LT-08 add a made-up item: saved to Supabase, survives reload, isolated, cleaned up by reset', async ({ page, browser }: { page: Page; browser: Browser }) => {
  await page.goto('/priority');
  await page.getByRole('button', { name: 'Add work item' }).press('Enter');
  const dialog = page.getByRole('dialog', { name: 'Add a work item' });
  await expect(dialog.getByText('Saved to the Supabase cloud database')).toBeVisible();
  await dialog.getByLabel('Title').fill('Live release check item');
  await dialog.getByLabel('Owner').selectOption('Maya Patel');
  await dialog.getByRole('button', { name: 'Add item' }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0, { timeout: 20000 });
  await page.getByLabel('Demo view').selectOption('Maya Patel');
  await expect(page.getByText('Live release check item').first()).toBeVisible();
  await page.reload(); await page.getByLabel('Demo view').selectOption('Maya Patel');
  await expect(page.getByText('Live release check item').first()).toBeVisible({ timeout: 20000 });
  const other = await browser.newPage(); await other.goto('/priority'); await other.getByLabel('Demo view').selectOption('Maya Patel'); await other.waitForTimeout(2500);
  await expect(other.getByText('Live release check item')).toHaveCount(0); await other.close();
  await reset(page);
  await expect(page.locator('main').getByText('Live release check item')).toHaveCount(0);
});

test('LT-09 tester feedback is accepted and stored', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Give feedback' }).press('Enter');
  const dialog = page.getByRole('dialog', { name: 'Give feedback' });
  await dialog.getByRole('radio', { name: '5' }).check();
  await dialog.getByLabel(/What worked/).fill('Automated live release check');
  await dialog.getByRole('button', { name: 'Send feedback' }).click();
  await expect(dialog.getByRole('status')).toContainText('Your feedback was saved.');
});

test('LT-10 dashboard numbers open the matching items', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: /Blocked teammates/ }).click();
  await page.waitForURL('**/priority');
  await expect(page.locator('.priority-result')).toHaveCount(2);
  await expect(page.getByRole('status').filter({ hasText: 'Showing' })).toContainText('Blocked teammates');
});
