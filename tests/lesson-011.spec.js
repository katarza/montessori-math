import { test, expect } from '@playwright/test';

const URL = '/lessons/lesson-011.html';

/** Reads a, b and the sum of the visible task from its attributes. */
async function numbers(task) {
  const a = Number(await task.getAttribute('a'));
  const b = Number(await task.getAttribute('b'));
  return { a, b, s: a + b };
}

/** Types a number into the tens and units fields of a row ('a', 'b' or 's'). */
async function typeRow(task, row, n) {
  await task.locator(`input[name="${row}-ten"]`).fill(String(Math.floor(n / 10)));
  await task.locator(`input[name="${row}-unit"]`).fill(String(n % 10));
}

/** Draws a number in a row with the −/+ buttons. */
async function drawRow(task, row, n) {
  const builder = task.locator(`.builder[data-row="${row}"]`);
  for (let i = 0; i < Math.floor(n / 10); i++) await builder.locator('[data-step="10"]').click();
  for (let i = 0; i < n % 10; i++) await builder.locator('[data-step="1"]').click();
}

test.describe('lesson-011 – Sabiranje sa ostatkom', () => {
  test('page loads without console errors', async ({ page }) => {
    const errors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(err.message));
    await page.goto(URL);
    await page.waitForLoadState('networkidle');
    expect(errors).toEqual([]);
    await expect(page).toHaveTitle(/Sabiranje sa ostatkom/);
  });

  test('every task needs carrying', async ({ page }) => {
    for (let t = 0; t < 14; t++) {
      await page.goto(`${URL}?t=${t}`);
      const { a, b } = await numbers(page.locator('tens-units-add'));
      expect((a % 10) + (b % 10), `task ${t}`).toBeGreaterThanOrEqual(10);
    }
  });

  // ── count (Aktivnost 31, tasks 0–5) ──────────────────────────────────

  test.describe('count', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(URL);
    });

    test('a tens digit without the carry gets the carry hint', async ({ page }) => {
      const task = page.locator('tens-units-add');
      const { s } = await numbers(task);
      await typeRow(task, 's', s - 10);
      await task.locator('.btn-check').click();
      await expect(task.locator('.feedback--retry')).toContainText('ostatak');
    });

    test('another wrong sum gives "try again"', async ({ page }) => {
      const task = page.locator('tens-units-add');
      const { s } = await numbers(task);
      await typeRow(task, 's', s + 1);
      await task.locator('.btn-check').click();
      await expect(task.locator('.feedback--retry')).toContainText('Pokušaj ponovo');
    });

    test('the right sum + Enter solves it and shows the carried ten', async ({ page }) => {
      const task = page.locator('tens-units-add');
      const { a, b, s } = await numbers(task);
      await typeRow(task, 's', s);
      await page.keyboard.press('Enter');
      await expect(task.locator('.feedback--success')).toContainText(`${a} + ${b} = ${s}`);
      await expect(task.locator('.carry')).toBeVisible();
      await expect(page.locator('.btn-next')).toBeVisible();
    });
  });

  // ── write (Aktivnost 32, tasks 6–9) ──────────────────────────────────

  test('write: both numbers and the sum', async ({ page }) => {
    await page.goto(URL + '?t=6');
    const task = page.locator('tens-units-add');
    await expect(task.locator('.builder:not(.builder--none)')).toHaveCount(0);
    const { a, b, s } = await numbers(task);
    await typeRow(task, 'a', a);
    await typeRow(task, 'b', b);
    await typeRow(task, 's', s);
    await task.locator('.btn-check').click();
    await expect(task.locator('.feedback--success')).toBeVisible();
    await expect(task.locator('.graphic--reveal')).toBeVisible();
  });

  // ── draw-addends (Aktivnost 33, tasks 10–13) ─────────────────────────

  test('draw-addends: draw both numbers and write the sum', async ({ page }) => {
    await page.goto(URL + '?t=10');
    const task = page.locator('tens-units-add');
    const { a, b, s } = await numbers(task);
    await drawRow(task, 'a', a);
    await drawRow(task, 'b', b);
    await typeRow(task, 's', s);
    await task.locator('.btn-check').click();
    await expect(task.locator('.feedback--success')).toBeVisible();
    await expect(page.locator('.btn-next')).toBeVisible();
  });

  test('the write task fits a 390×844 phone', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(URL + '?t=6');
    const overflow = await page.evaluate(() => {
      const main = document.getElementById('main');
      return main.scrollHeight - main.clientHeight;
    });
    expect(overflow).toBeLessThanOrEqual(1);
  });
});
