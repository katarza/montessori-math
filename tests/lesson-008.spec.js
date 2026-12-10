import { test, expect } from '@playwright/test';

const URL = '/lessons/lesson-008.html';

/** Clicks a strip stepper n times. */
async function step(task, color, delta, n) {
  for (let i = 0; i < n; i++) {
    await task.locator(`[data-strip="${color}"][data-delta="${delta}"]`).click();
  }
}

/** Rows of a strip-board-table, read from its attributes: [{ first, second }]. */
async function rowsOf(table) {
  const order = (await table.getAttribute('order')).split(',').map(Number);
  const firstsAttr = await table.getAttribute('firsts');
  const a = Number(await table.getAttribute('a'));
  const firsts = firstsAttr ? firstsAttr.split(',').map(Number) : order.map(() => a);
  return order.map((second, i) => ({ first: firsts[i], second }));
}

test.describe('lesson-008 – Tabele oduzimanja', () => {
  test('page loads without console errors', async ({ page }) => {
    const errors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(err.message));
    await page.goto(URL);
    await page.waitForLoadState('networkidle');
    expect(errors).toEqual([]);
    await expect(page).toHaveTitle(/Tabele oduzimanja/);
  });

  // ── strip-board-build op="minus" (Aktivnost 24, tasks 0–2) ───────────

  test('worked example: strips are placed, the child writes the result', async ({ page }) => {
    await page.goto(URL);
    const task = page.locator('strip-board-build');
    const board = task.locator('strip-board');
    await expect(board).toHaveAttribute('total', '17');
    await expect(board).toHaveAttribute('blue', '4');
    await task.locator('input').fill('13');
    await page.keyboard.press('Enter');
    await expect(task.locator('.feedback--success')).toContainText('17 − 4 = 13');
    await expect(page.locator('.btn-next')).toBeVisible();
  });

  test('the board has exactly as many fields as the minuend', async ({ page }) => {
    await page.goto(URL + '?t=1'); // 15 − 9
    const task = page.locator('strip-board-build');
    const a = Number(await task.getAttribute('a'));
    await expect(task.locator('strip-board')).toHaveAttribute('total', String(a));
    const visibleNumbers = task.locator('strip-board').locator('.num:not(.cell--off)');
    await expect(visibleNumbers).toHaveCount(a);
    await expect(visibleNumbers.last()).toHaveText(String(a));
  });

  test('a wrong blue strip names the subtrahend', async ({ page }) => {
    await page.goto(URL + '?t=1');
    const task = page.locator('strip-board-build');
    await task.locator('.btn-check').click();
    await expect(task.locator('.feedback--retry')).toContainText('9');
  });

  test('building the blue strip and writing the result solves it', async ({ page }) => {
    await page.goto(URL + '?t=1');
    const task = page.locator('strip-board-build');
    const a = Number(await task.getAttribute('a'));
    const b = Number(await task.getAttribute('b'));
    await expect(task.locator('[data-strip="grey"]')).toHaveCount(0);
    await step(task, 'blue', 1, b);
    await expect(task.locator('strip-board')).toHaveAttribute('blue', String(b));
    await task.locator('input').fill(String(a - b));
    await task.locator('.btn-check').click();
    await expect(task.locator('.feedback--success')).toBeVisible();
    await expect(page.locator('.btn-next')).toBeVisible();
  });

  // ── strip-board-table op="minus" (Aktivnosti 25–26, tasks 3–28) ─────

  test('subtraction table: the focused row sets the board size and the blue strip', async ({
    page,
  }) => {
    await page.goto(URL + '?t=13'); // 11 − 7, 11 − 4 …
    const table = page.locator('strip-board-table');
    const rows = await rowsOf(table);
    await table.locator('input[data-row="1"]').focus();
    const board = table.locator('strip-board');
    await expect(board).toHaveAttribute('op', 'minus');
    await expect(board).toHaveAttribute('total', String(rows[1].first));
    await expect(board).toHaveAttribute('blue', String(rows[1].second));
  });

  test('mixed column: wrong rows turn orange, all right rows solve it', async ({ page }) => {
    await page.goto(URL + '?t=17'); // 9 − 4, 6 − 6, 16 − 8 …
    const table = page.locator('strip-board-table');
    const rows = await rowsOf(table);
    await table.locator('input[data-row="0"]').fill(String(rows[0].first - rows[0].second + 1));
    await table.locator('.btn-check').click();
    await expect(table.locator('.row--retry')).toHaveCount(1);

    for (const [i, { first, second }] of rows.entries()) {
      await table.locator(`input[data-row="${i}"]`).fill(String(first - second));
    }
    await table.locator('.btn-check').click();
    await expect(table.locator('.feedback--success')).toBeVisible();
    await expect(page.locator('.btn-next')).toBeVisible();
  });

  test('results of 0 are accepted (1 − 1, 2 − 2, 3 − 3)', async ({ page }) => {
    await page.goto(URL + '?t=3');
    const table = page.locator('strip-board-table');
    const rows = await rowsOf(table);
    for (const [i, { first, second }] of rows.entries()) {
      await table.locator(`input[data-row="${i}"]`).fill(String(first - second));
    }
    await page.keyboard.press('Enter');
    await expect(table.locator('.feedback--success')).toBeVisible();
  });

  test('no fact twice in a task; practice columns (tasks 18–29) fill the 3 × 3 grid', async ({
    page,
  }) => {
    // Tasks 3–16 = tables per minuend (Aktivnost 25), 17–28 = practice columns (Aktivnost 26)
    for (let t = 3; t <= 28; t++) {
      await page.goto(`${URL}?t=${t}`);
      const rows = await rowsOf(page.locator('strip-board-table'));
      const facts = rows.map(({ first, second }) => `${first}-${second}`);
      expect(new Set(facts).size, `task ${t + 1}: ${facts}`).toBe(facts.length);
      if (t >= 17) expect(rows, `task ${t + 1}`).toHaveLength(9);
    }
  });
});
