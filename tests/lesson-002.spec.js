import { test, expect } from '@playwright/test';

const URL = '/lessons/lesson-002.html';

test.describe('lesson-002 – Brojevi do 19', () => {
  test('page loads without console errors', async ({ page }) => {
    const errors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(err.message));
    await page.goto(URL);
    await page.waitForLoadState('networkidle');
    expect(errors).toEqual([]);
    await expect(page).toHaveTitle(/Brojevi do 19/);
  });

  // ── bead-match (tasks 0 & 1, first task visible on load) ─────────────

  test.describe('bead-match', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(URL);
    });

    test('shows bead bars on the left and numbers on the right', async ({ page }) => {
      const match = page.locator('bead-match').first();
      await expect(match.locator('[data-side="left"]').first()).toBeVisible();
      await expect(match.locator('[data-side="right"]').first()).toBeVisible();
    });

    test('selecting a bead bar highlights it', async ({ page }) => {
      const match = page.locator('bead-match').first();
      const pairsAttr = await match.getAttribute('pairs');
      const pairs = JSON.parse(pairsAttr);
      const count = pairs[0];
      await match.locator(`[data-side="left"][data-count="${count}"]`).click();
      await expect(match.locator('.item--selected')).toBeVisible();
    });

    test('correct match pairs both items and clears selection', async ({ page }) => {
      const match = page.locator('bead-match').first();
      const pairsAttr = await match.getAttribute('pairs');
      const count = JSON.parse(pairsAttr)[0];
      await match.locator(`[data-side="left"][data-count="${count}"]`).click();
      await match.locator(`[data-side="right"][data-count="${count}"]`).click();
      await expect(match.locator(`.item--matched[data-count="${count}"]`)).toBeVisible();
      await expect(match.locator(`.num--matched[data-count="${count}"]`)).toBeVisible();
    });

    test('wrong match does not pair items', async ({ page }) => {
      const match = page.locator('bead-match').first();
      const pairsAttr = await match.getAttribute('pairs');
      const pairs = JSON.parse(pairsAttr);
      // Click first left bar, then click second bar's number (wrong match)
      await match.locator(`[data-side="left"][data-count="${pairs[0]}"]`).click();
      await match.locator(`[data-side="right"][data-count="${pairs[1]}"]`).click();
      // Nothing should be matched
      await expect(match.locator('.item--matched')).toHaveCount(0);
    });

    test('matching all pairs shows Sledeći button', async ({ page }) => {
      const match = page.locator('bead-match').first();
      const pairsAttr = await match.getAttribute('pairs');
      const pairs = JSON.parse(pairsAttr);
      for (const count of pairs) {
        await match.locator(`[data-side="left"][data-count="${count}"]`).click();
        await match.locator(`[data-side="right"][data-count="${count}"]`).click();
      }
      await expect(page.getByRole('button', { name: 'Sledeći zadatak' })).toBeVisible();
    });
  });

  // ── bead-choice (tasks 2–11, ?t=2) ───────────────────────────────────

  test.describe('bead-choice', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(URL + '?t=2');
    });

    test('shows bead bar and three choice buttons', async ({ page }) => {
      const choice = page.locator('bead-choice').first();
      await expect(choice.locator('bead-bar')).toBeVisible();
      const opts = await choice.getByRole('button').all();
      expect(opts.length).toBeGreaterThanOrEqual(3);
    });

    test('clicking correct answer shows success feedback and Sledeći button', async ({ page }) => {
      const choice = page.locator('bead-choice').first();
      const count = parseInt(await choice.getAttribute('count'), 10);
      await choice.getByRole('button', { name: String(count), exact: true }).click();
      await expect(choice.locator('.feedback')).toContainText('Tačno');
      await expect(page.getByRole('button', { name: 'Sledeći zadatak' })).toBeVisible();
    });

    test('clicking wrong answer shows retry feedback and does not advance', async ({ page }) => {
      const choice = page.locator('bead-choice').first();
      const count = parseInt(await choice.getAttribute('count'), 10);
      const optAttr = await choice.getAttribute('options');
      const options = optAttr.split(',').map(Number);
      const wrong = options.find((o) => o !== count);
      await choice.getByRole('button', { name: String(wrong), exact: true }).click();
      await expect(choice.locator('.feedback')).toContainText('Pokušaj ponovo');
      await expect(page.getByRole('button', { name: 'Sledeći zadatak' })).not.toBeVisible();
    });

    test('Sledeći button advances to next task', async ({ page }) => {
      const choice = page.locator('bead-choice').first();
      const count = parseInt(await choice.getAttribute('count'), 10);
      await choice.getByRole('button', { name: String(count), exact: true }).click();
      await page.getByRole('button', { name: 'Sledeći zadatak' }).click();
      await expect(page.locator('bead-choice, bead-count-input').first()).toBeVisible();
    });
  });

  // ── bead-count-input with teen numbers (?t=12) ───────────────────────

  test.describe('bead-count-input (teen numbers)', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(URL + '?t=12');
    });

    test('correct teen number shows success feedback', async ({ page }) => {
      const exercise = page.locator('bead-count-input').first();
      const count = parseInt(await exercise.getAttribute('count'), 10);
      await exercise.locator('input').fill(String(count));
      await exercise.getByRole('button', { name: 'Proveri' }).click();
      await expect(exercise.locator('.feedback')).toContainText('Tačno');
      await expect(exercise.locator('input')).toBeDisabled();
    });

    test('wrong number shows try-again feedback', async ({ page }) => {
      const exercise = page.locator('bead-count-input').first();
      const count = parseInt(await exercise.getAttribute('count'), 10);
      const wrong = count === 19 ? 1 : count + 1;
      await exercise.locator('input').fill(String(wrong));
      await exercise.getByRole('button', { name: 'Proveri' }).click();
      await expect(exercise.locator('.feedback')).toContainText('Pokušaj ponovo');
      await expect(exercise.locator('input')).not.toBeDisabled();
    });

    test('Enter key submits the answer', async ({ page }) => {
      const exercise = page.locator('bead-count-input').first();
      const count = parseInt(await exercise.getAttribute('count'), 10);
      await exercise.locator('input').fill(String(count));
      await exercise.locator('input').press('Enter');
      await expect(exercise.locator('.feedback')).toContainText('Tačno');
    });

    test('solving shows Sledeći button', async ({ page }) => {
      const exercise = page.locator('bead-count-input').first();
      const count = parseInt(await exercise.getAttribute('count'), 10);
      await exercise.locator('input').fill(String(count));
      await exercise.getByRole('button', { name: 'Proveri' }).click();
      await expect(page.getByRole('button', { name: 'Sledeći zadatak' })).toBeVisible();
    });
  });

  // ── Screenshots ──────────────────────────────────────────────────────

  test('tablet screenshot 768×1024', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto(URL);
    await page.waitForLoadState('networkidle');
    await page.screenshot({
      path: 'test-results/screenshots/lesson-002-tablet.png',
      fullPage: false,
    });
  });

  test('phone screenshot 390×844', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(URL);
    await page.waitForLoadState('networkidle');
    await page.screenshot({
      path: 'test-results/screenshots/lesson-002-phone.png',
      fullPage: false,
    });
  });

  test('teen number phone screenshot 390×844', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(URL + '?t=12');
    await page.waitForLoadState('networkidle');
    await page.screenshot({
      path: 'test-results/screenshots/lesson-002-phone-teen-input.png',
      fullPage: false,
    });
  });
});
