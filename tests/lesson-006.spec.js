import { test, expect } from '@playwright/test';

const URL = '/lessons/lesson-006.html';

/** Matches every pair of a bead-match (values read from its attribute). */
async function matchAll(match) {
  const pairs = JSON.parse(await match.getAttribute('pairs'));
  for (const value of pairs) {
    await match.locator(`[data-side="left"][data-count="${value}"]`).click();
    await match.locator(`[data-side="right"][data-count="${value}"]`).click();
  }
  return pairs;
}

test.describe('lesson-006 – Brojevi do 99', () => {
  test('page loads without console errors', async ({ page }) => {
    const errors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(err.message));
    await page.goto(URL);
    await page.waitForLoadState('networkidle');
    expect(errors).toEqual([]);
    await expect(page).toHaveTitle(/Brojevi do 99/);
  });

  // ── place-value-table (Aktivnost 16, task 0) ─────────────────────────

  test.describe('place-value-table', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(URL);
    });

    test('a bead in the wrong field gives "try again" and stays in the tray', async ({ page }) => {
      const table = page.locator('place-value-table');
      await table.locator('.piece[data-kind="ten"]').click();
      await table.locator('.slot[data-kind="unit"]').click();
      await expect(table.locator('.feedback--retry')).toBeVisible();
      await expect(table.locator('.piece')).toHaveCount(2);
      await expect(page.locator('.btn-next')).toBeHidden();
    });

    test('both beads in the right fields solve the task', async ({ page }) => {
      const table = page.locator('place-value-table');
      await table.locator('.piece[data-kind="unit"]').click();
      await table.locator('.slot[data-kind="unit"]').click();
      await expect(table.locator('.slot--done')).toHaveCount(1);
      // field first, then the bead, works too
      await table.locator('.slot[data-kind="ten"]').click();
      await table.locator('.piece[data-kind="ten"]').click();
      await expect(table.locator('.feedback--success')).toBeVisible();
      await expect(page.locator('.btn-next')).toBeVisible();
    });

    test('works with the keyboard', async ({ page }) => {
      const table = page.locator('place-value-table');
      await table.locator('.piece[data-kind="ten"]').focus();
      await page.keyboard.press('Enter');
      await table.locator('.slot[data-kind="ten"]').focus();
      await page.keyboard.press('Enter');
      await expect(table.locator('.slot--done')).toHaveCount(1);
    });
  });

  // ── bead-match with tens and units (Aktivnosti 17–19, tasks 1–3) ─────

  test.describe('bead-match with tens and units', () => {
    test('words ↔ graphic: names tens and units, matching all solves it', async ({ page }) => {
      await page.goto(URL + '?t=1');
      const match = page.locator('bead-match');
      await expect(match.locator('[data-side="left"][data-count="52"]')).toHaveAccessibleName(
        /5\s+desetica i 2\s+jedinice/,
      );
      await expect(match.locator('[data-side="right"][data-count="70"] .tu__ten')).toHaveCount(7);
      await matchAll(match);
      await expect(page.locator('.btn-next')).toBeVisible();
    });

    test('words ↔ card: "9 jedinica i 1 desetica" keeps the workbook order', async ({ page }) => {
      await page.goto(URL + '?t=2');
      const match = page.locator('bead-match');
      await expect(match.locator('[data-side="left"][data-count="19"]')).toHaveText(
        /9\s+jedinica i 1\s+desetica/,
      );
      await expect(
        match.locator('[data-side="right"][data-count="48"] .card__digit--ten'),
      ).toHaveText('4');
      await matchAll(match);
      await expect(page.locator('.btn-next')).toBeVisible();
    });

    test('number ↔ graphic: a wrong pair is not matched', async ({ page }) => {
      await page.goto(URL + '?t=3');
      const match = page.locator('bead-match');
      await match.locator('[data-side="left"][data-count="84"]').click();
      await match.locator('[data-side="right"][data-count="58"]').click();
      await expect(match.locator('.item--matched')).toHaveCount(0);
      await matchAll(match);
      await expect(page.locator('.btn-next')).toBeVisible();
    });
  });

  // ── bead-count-input graphic (Aktivnost 20, tasks 4–8) ───────────────

  test.describe('bead-count-input graphic', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(URL + '?t=4');
    });

    test('shows lines and dots for the number', async ({ page }) => {
      const task = page.locator('bead-count-input');
      const count = Number(await task.getAttribute('count'));
      await expect(task.locator('.tu__ten')).toHaveCount(Math.floor(count / 10));
      await expect(task.locator('.tu__dot')).toHaveCount(count % 10);
    });

    test('wrong number gives "try again"', async ({ page }) => {
      const task = page.locator('bead-count-input');
      const count = Number(await task.getAttribute('count'));
      await task.locator('input').fill(String((count % 10) * 10 + Math.floor(count / 10))); // digits swapped
      await task.locator('.btn-check').click();
      await expect(task.locator('.feedback--retry')).toBeVisible();
      await expect(page.locator('.btn-next')).toBeHidden();
    });

    test('right number + Enter solves it; the message follows the script', async ({ page }) => {
      const task = page.locator('bead-count-input');
      const count = Number(await task.getAttribute('count'));
      await task.locator('input').fill(String(count));
      await page.keyboard.press('Enter');
      await expect(task.locator('.feedback--success')).toContainText(`je ${count}`);
      await expect(page.locator('.btn-next')).toBeVisible();
      await page.getByRole('button', { name: 'Ћир' }).click();
      await expect(task.locator('.feedback--success')).toContainText(`је ${count}`);
    });
  });

  // ── Layout ───────────────────────────────────────────────────────────

  for (const [width, height] of [
    [390, 844],
    [360, 740],
  ]) {
    test(`every task fits a ${width}×${height} phone without scrolling`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      for (const t of [0, 1, 2, 3, 4]) {
        await page.goto(`${URL}?t=${t}`);
        const overflow = await page.evaluate(() => {
          const main = document.getElementById('main');
          return main.scrollHeight - main.clientHeight;
        });
        expect(overflow, `task ${t}`).toBeLessThanOrEqual(1);
      }
    });
  }
});
