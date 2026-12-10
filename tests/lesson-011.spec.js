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
    for (let t = 1; t < 15; t++) {
      await page.goto(`${URL}?t=${t}`);
      const { a, b } = await numbers(page.locator('tens-units-add'));
      expect((a % 10) + (b % 10), `task ${t}`).toBeGreaterThanOrEqual(10);
    }
  });

  // ── Intro (task 0): 10 units become 1 ten ────────────────────────────

  test('intro: "▶ Pokaži" plays the steps; then "Sledeći" and a replay button', async ({
    page,
  }) => {
    await page.goto(URL);
    const intro = page.locator('carry-intro');
    await expect(intro).not.toHaveAttribute('material', /./);
    await expect(intro.locator('.eq')).toHaveText('14 + 48 = ?');
    await expect(page.locator('.btn-next')).toBeHidden();
    await intro.locator('.btn-play').click();
    const caption = intro.locator('.caption');
    await expect(caption).toContainText('Saberi jedinice');
    await expect(caption).toContainText('10 jedinica je 1 desetica', { timeout: 8000 });
    await expect(page.locator('.btn-next')).toBeVisible({ timeout: 8000 });
    await expect(intro.locator('.eq')).toHaveText('14 + 48 = 62');
    await expect(caption).toContainText('14 + 48 = 62');
    await expect(intro.locator('.btn-play')).toHaveText(/Pokaži ponovo/);
    // the new ten stands with the other tens, the leftover units in the units column
    const tens = Math.floor(14 / 10) + Math.floor(48 / 10);
    await expect(intro.locator('.unit:not(.unit--gone)')).toHaveCount(62 % 10);
    await expect(intro.locator('.ten')).toHaveCount(tens + 1);
    await page.getByRole('button', { name: 'Ћир' }).click();
    await expect(intro.locator('.btn-play')).toHaveText(/Покажи поново/);
  });

  // ── count (Aktivnost 31, tasks 1–6) ──────────────────────────────────

  test.describe('count', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(URL + '?t=1');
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

  // ── write (Aktivnost 32, tasks 7–10) ──────────────────────────────────

  test('write: both numbers and the sum', async ({ page }) => {
    await page.goto(URL + '?t=7');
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

  // ── draw-addends (Aktivnost 33, tasks 11–14) ─────────────────────────

  test('draw-addends: draw both numbers and write the sum', async ({ page }) => {
    await page.goto(URL + '?t=11');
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
    await page.goto(URL + '?t=7');
    const overflow = await page.evaluate(() => {
      const main = document.getElementById('main');
      return main.scrollHeight - main.clientHeight;
    });
    expect(overflow).toBeLessThanOrEqual(1);
  });
});
