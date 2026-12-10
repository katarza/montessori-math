import { test, expect } from '@playwright/test';

const URL = '/lessons/lesson-007.html';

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

test.describe('lesson-007 – Sabiranje bez ostatka', () => {
  test('page loads without console errors', async ({ page }) => {
    const errors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(err.message));
    await page.goto(URL);
    await page.waitForLoadState('networkidle');
    expect(errors).toEqual([]);
    await expect(page).toHaveTitle(/Sabiranje bez ostatka/);
  });

  // ── mode="count" (Aktivnost 21, tasks 0–5) ───────────────────────────

  test.describe('count: write the sum of the drawn numbers', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(URL);
    });

    test('shows lines and dots for both addends', async ({ page }) => {
      const task = page.locator('tens-units-add');
      const { a, b } = await numbers(task);
      const tens = Math.floor(a / 10) + Math.floor(b / 10);
      await expect(task.locator('.tu__ten')).toHaveCount(tens);
    });

    test('empty and wrong sums give "try again"', async ({ page }) => {
      const task = page.locator('tens-units-add');
      await task.locator('.btn-check').click();
      await expect(task.locator('.feedback--retry')).toBeVisible();
      const { s } = await numbers(task);
      await typeRow(task, 's', s + 10);
      await task.locator('.btn-check').click();
      await expect(task.locator('.feedback--retry')).toBeVisible();
      await expect(page.locator('.btn-next')).toBeHidden();
    });

    test('right sum + Enter solves it and draws the sum', async ({ page }) => {
      const task = page.locator('tens-units-add');
      const { s } = await numbers(task);
      await typeRow(task, 's', s);
      await page.keyboard.press('Enter');
      await expect(task.locator('.feedback--success')).toBeVisible();
      await expect(task.locator('.graphic--reveal')).toBeVisible();
      await expect(page.locator('.btn-next')).toBeVisible();
    });

    test('typed digits survive the Latin/Cyrillic switch', async ({ page }) => {
      const task = page.locator('tens-units-add');
      await task.locator('input[name="s-ten"]').fill('5');
      await page.getByRole('button', { name: 'Ћир' }).click();
      await expect(task.locator('input[name="s-ten"]')).toHaveValue('5');
    });
  });

  // ── mode="draw-sum" (Aktivnost 22, tasks 6–9) ────────────────────────

  test.describe('draw-sum: write the addends, draw and write the sum', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(URL + '?t=6');
    });

    test('a wrong drawing gives "try again"', async ({ page }) => {
      const task = page.locator('tens-units-add');
      const { a, b, s } = await numbers(task);
      await typeRow(task, 'a', a);
      await typeRow(task, 'b', b);
      await typeRow(task, 's', s);
      await drawRow(task, 's', s - 1);
      await task.locator('.btn-check').click();
      await expect(task.locator('.feedback--retry')).toBeVisible();
    });

    test('everything right solves it; reset clears the drawing', async ({ page }) => {
      const task = page.locator('tens-units-add');
      await drawRow(task, 's', 11);
      await task.locator('.btn-reset').click();
      await expect(task.locator('.graphic--build .tu__ten')).toHaveCount(0);

      const { a, b, s } = await numbers(task);
      await typeRow(task, 'a', a);
      await typeRow(task, 'b', b);
      await typeRow(task, 's', s);
      await drawRow(task, 's', s);
      await task.locator('.btn-check').click();
      await expect(task.locator('.feedback--success')).toBeVisible();
      await expect(page.locator('.btn-next')).toBeVisible();
    });
  });

  // ── mode="draw-addends" (Aktivnost 23, tasks 10–13) ──────────────────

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

  // ── Layout ───────────────────────────────────────────────────────────

  test('−/+ buttons sit beside the drawing on a computer and under it on a phone', async ({
    page,
  }) => {
    const sameRow = async () => {
      const task = page.locator('tens-units-add');
      const drawing = await task.locator('.graphic--build').first().boundingBox();
      const builder = await task.locator('.builder').first().boundingBox();
      return builder.y < drawing.y + drawing.height;
    };
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(URL + '?t=10');
    expect(await sameRow()).toBe(true);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(URL + '?t=10');
    expect(await sameRow()).toBe(false);
  });

  for (const t of [0, 6, 10]) {
    test(`task ${t} fits a 390×844 phone without scrolling`, async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(`${URL}?t=${t}`);
      const overflow = await page.evaluate(() => {
        const main = document.getElementById('main');
        return main.scrollHeight - main.clientHeight;
      });
      expect(overflow).toBeLessThanOrEqual(1);
    });
  }
});
