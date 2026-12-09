import { test, expect } from '@playwright/test';

const URL = '/lessons/lesson-001.html';

test.describe('lesson-001 – Brojevi do 10', () => {
  test('page loads without console errors', async ({ page }) => {
    const errors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(err.message));
    await page.goto(URL);
    await page.waitForLoadState('networkidle');
    expect(errors).toEqual([]);
    await expect(page).toHaveTitle(/Brojevi do 10/);
  });

  // ── bead-builder (tasks 0–9, first task visible on load) ─────────────

  test.describe('bead-builder', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(URL);
    });

    test('+ adds beads and − removes them', async ({ page }) => {
      const builder = page.locator('bead-builder').first();
      const addBtn = builder.getByRole('button', { name: 'Dodaj perlu' });
      const removeBtn = builder.getByRole('button', { name: 'Ukloni perlu' });
      await expect(removeBtn).toBeDisabled();
      await addBtn.click();
      await expect(removeBtn).not.toBeDisabled();
    });

    test('adding target number of beads and clicking Proveri shows Bravo feedback', async ({
      page,
    }) => {
      const builder = page.locator('bead-builder').first();
      const addBtn = builder.getByRole('button', { name: 'Dodaj perlu' });
      const checkBtn = builder.getByRole('button', { name: 'Proveri' });
      const target = parseInt(await builder.getAttribute('target'), 10);
      for (let i = 0; i < target; i++) await addBtn.click();
      await checkBtn.click();
      await expect(builder.locator('.feedback')).toContainText('Bravo');
    });

    test('adding beyond target and clicking Proveri shows Previše feedback', async ({ page }) => {
      const builder = page.locator('bead-builder').first();
      const addBtn = builder.getByRole('button', { name: 'Dodaj perlu' });
      const checkBtn = builder.getByRole('button', { name: 'Proveri' });
      const target = parseInt(await builder.getAttribute('target'), 10);
      for (let i = 0; i <= target; i++) await addBtn.click();
      await checkBtn.click();
      await expect(builder.locator('.feedback')).toContainText('Previše');
    });

    test('reset button clears bead count', async ({ page }) => {
      const builder = page.locator('bead-builder').first();
      const addBtn = builder.getByRole('button', { name: 'Dodaj perlu' });
      const removeBtn = builder.getByRole('button', { name: 'Ukloni perlu' });
      const resetBtn = builder.getByRole('button', { name: /Pokušaj ponovo/ });
      await addBtn.click();
      await resetBtn.click();
      await expect(removeBtn).toBeDisabled();
    });

    test('solving shows Sledeći button which advances to next task', async ({ page }) => {
      const builder = page.locator('bead-builder').first();
      const addBtn = builder.getByRole('button', { name: 'Dodaj perlu' });
      const checkBtn = builder.getByRole('button', { name: 'Proveri' });
      const target = parseInt(await builder.getAttribute('target'), 10);
      for (let i = 0; i < target; i++) await addBtn.click();
      await checkBtn.click();
      const nextBtn = page.getByRole('button', { name: 'Sledeći zadatak' });
      await expect(nextBtn).toBeVisible();
      await nextBtn.click();
      await expect(page.locator('bead-builder')).toBeVisible();
    });
  });

  // ── bead-count-input (tasks 10–19, accessed via ?t=10) ───────────────

  test.describe('bead-count-input', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(URL + '?t=10');
    });

    test('correct answer shows success feedback', async ({ page }) => {
      const exercise = page.locator('bead-count-input').first();
      const count = parseInt(await exercise.getAttribute('count'), 10);
      const input = exercise.locator('input');
      const checkBtn = exercise.getByRole('button', { name: 'Proveri' });
      const feedback = exercise.locator('.feedback');
      await input.fill(String(count));
      await checkBtn.click();
      await expect(feedback).toContainText('Tačno');
      await expect(input).toBeDisabled();
    });

    test('wrong answer shows try-again feedback', async ({ page }) => {
      const exercise = page.locator('bead-count-input').first();
      const count = parseInt(await exercise.getAttribute('count'), 10);
      const input = exercise.locator('input');
      const checkBtn = exercise.getByRole('button', { name: 'Proveri' });
      const feedback = exercise.locator('.feedback');
      const wrong = count === 10 ? 1 : count + 1;
      await input.fill(String(wrong));
      await checkBtn.click();
      await expect(feedback).toContainText('Pokušaj ponovo');
      await expect(input).not.toBeDisabled();
    });

    test('Enter key submits the answer', async ({ page }) => {
      const exercise = page.locator('bead-count-input').first();
      const count = parseInt(await exercise.getAttribute('count'), 10);
      const input = exercise.locator('input');
      await input.fill(String(count));
      await input.press('Enter');
      await expect(exercise.locator('.feedback')).toContainText('Tačno');
    });

    test('solving shows Sledeći button which advances to next task', async ({ page }) => {
      const exercise = page.locator('bead-count-input').first();
      const count = parseInt(await exercise.getAttribute('count'), 10);
      const input = exercise.locator('input');
      const checkBtn = exercise.getByRole('button', { name: 'Proveri' });
      await input.fill(String(count));
      await checkBtn.click();
      const nextBtn = page.getByRole('button', { name: 'Sledeći zadatak' });
      await expect(nextBtn).toBeVisible();
      await nextBtn.click();
      await expect(page.locator('bead-count-input')).toBeVisible();
    });
  });

  // ── Screenshots ──────────────────────────────────────────────────────

  test('tablet screenshot 768×1024', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto(URL);
    await page.waitForLoadState('networkidle');
    await page.screenshot({
      path: 'test-results/screenshots/lesson-001-tablet.png',
      fullPage: false,
    });
  });

  test('phone screenshot 390×844', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(URL);
    await page.waitForLoadState('networkidle');
    await page.screenshot({
      path: 'test-results/screenshots/lesson-001-phone.png',
      fullPage: false,
    });
  });

  test('desktop screenshot 1440×900', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(URL);
    await page.waitForLoadState('networkidle');
    await page.screenshot({
      path: 'test-results/screenshots/lesson-001-desktop.png',
      fullPage: false,
    });
  });
});
