import { test, expect } from '@playwright/test';

const URL = '/lessons/lesson-015.html';

// Task indices: 0–2 = stamps (draw-all), 3–8 = paint the digits, 9–14 = columns
// (10 = 48 + 7 and 14 = 36 + 5, one-digit second numbers).

async function numbers(task) {
  const a = Number(await task.getAttribute('a'));
  const b = Number(await task.getAttribute('b'));
  return { a, b, s: a + b };
}

/** Colors n stamps of a row with the + buttons. */
async function drawStamps(task, row, n) {
  const builder = task.locator(`.builder[data-row="${row}"]`);
  for (let i = 0; i < Math.floor(n / 10); i++) await builder.locator('[data-step="10"]').click();
  for (let i = 0; i < n % 10; i++) await builder.locator('[data-step="1"]').click();
}

/** Types the digits of n into a row (empty tens field for a one-digit number). */
async function typeRow(task, row, n) {
  const tens = Math.floor(n / 10);
  await task.locator(`input[name="${row}-ten"]`).fill(tens ? String(tens) : '');
  await task.locator(`input[name="${row}-unit"]`).fill(String(n % 10));
}

/** Colors every digit right: tens once (blue), units twice (green). */
async function paintAll(task) {
  for (const btn of await task.locator('.paint[data-place="ten"]').all()) await btn.click();
  for (const btn of await task.locator('.paint[data-place="unit"]').all()) {
    await btn.click();
    await btn.click();
  }
}

test.describe('lesson-015 – Sabiranje postavljeno sa ostatkom', () => {
  test('page loads without console errors', async ({ page }) => {
    const errors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(err.message));
    await page.goto(URL);
    await page.waitForLoadState('networkidle');
    expect(errors).toEqual([]);
    await expect(page).toHaveTitle(/Sabiranje postavljeno sa ostatkom/);
  });

  test('every task needs carrying and stays ≤ 99', async ({ page }) => {
    for (let t = 0; t < 15; t++) {
      await page.goto(`${URL}?t=${t}`);
      const { a, b, s } = await numbers(page.locator('tens-units-add'));
      expect((a % 10) + (b % 10), `task ${t}: ${a} + ${b}`).toBeGreaterThanOrEqual(10);
      expect(s).toBeLessThanOrEqual(99);
    }
  });

  // ── Stamps (Aktivnost 44) ────────────────────────────────────────────

  test.describe('stamps', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(URL);
    });

    test('the sum colored one ten short gets the carry hint', async ({ page }) => {
      const task = page.locator('tens-units-add');
      const { a, b, s } = await numbers(task);
      await drawStamps(task, 'a', a);
      await drawStamps(task, 'b', b);
      await drawStamps(task, 's', s - 10); // 10 units not exchanged for a ten
      await typeRow(task, 's', s);
      await task.locator('.btn-check').click();
      await expect(task.locator('.feedback--retry')).toContainText('ostatak');
      await expect(page.locator('.btn-next')).toBeHidden();
    });

    test('right stamps and sum solve it; "+1" marks the carried ten', async ({ page }) => {
      const task = page.locator('tens-units-add');
      const { a, b, s } = await numbers(task);
      await drawStamps(task, 'a', a);
      await drawStamps(task, 'b', b);
      await drawStamps(task, 's', s);
      await typeRow(task, 's', s);
      await task.locator('input[name="s-unit"]').press('Enter');
      await expect(task.locator('.feedback--success')).toContainText(`${a} + ${b} = ${s}`);
      await expect(task.locator('.carry')).toHaveText('+1');
      await expect(page.locator('.btn-next')).toBeVisible();
    });
  });

  // ── Paint the digits (Aktivnost 45) ──────────────────────────────────

  test.describe('paint', () => {
    test('a tens digit without the carry gets the carry hint', async ({ page }) => {
      await page.goto(URL + '?t=3');
      const task = page.locator('tens-units-add');
      const { s } = await numbers(task);
      await paintAll(task);
      await typeRow(task, 's', s - 10);
      await task.locator('.btn-check').click();
      await expect(task.locator('.feedback--retry')).toContainText('ostatak');
    });

    test('48 + 5: colored and written right solves it', async ({ page }) => {
      await page.goto(URL + '?t=8');
      const task = page.locator('tens-units-add');
      const { b, s } = await numbers(task);
      expect(b).toBeLessThan(10);
      await paintAll(task);
      await typeRow(task, 's', s);
      await task.locator('.btn-check').click();
      await expect(task.locator('.feedback--success')).toBeVisible();
      await expect(page.locator('.btn-next')).toBeVisible();
    });
  });

  // ── Columns (Aktivnost 46) ───────────────────────────────────────────

  test.describe('columns', () => {
    test('48 + 7: copied into the columns and added solves it', async ({ page }) => {
      await page.goto(URL + '?t=10');
      const task = page.locator('tens-units-add');
      const { a, b, s } = await numbers(task);
      await expect(task.locator('.equation')).toHaveText(`${a} + ${b} = ?`);
      await typeRow(task, 'a', a);
      await typeRow(task, 'b', b);
      await typeRow(task, 's', s);
      await task.locator('.btn-check').click();
      await expect(task.locator('.feedback--success')).toBeVisible();
      await expect(task.locator('.equation')).toHaveText(`${a} + ${b} = ${s}`);
    });

    test('digits of the two numbers swapped give "try again"', async ({ page }) => {
      await page.goto(URL + '?t=9');
      const task = page.locator('tens-units-add');
      const { a, b, s } = await numbers(task);
      await typeRow(task, 'a', b);
      await typeRow(task, 'b', a + 1);
      await typeRow(task, 's', s);
      await task.locator('.btn-check').click();
      await expect(task.locator('.feedback--retry')).toBeVisible();
      await expect(page.locator('.btn-next')).toBeHidden();
    });
  });

  test('stamp and digit tasks fit a 1024×768 laptop; digit tasks a 390×844 phone', async ({
    page,
  }) => {
    const overflow = () =>
      page.evaluate(() => {
        const main = document.getElementById('main');
        return main.scrollHeight - main.clientHeight;
      });
    for (const [width, height, tasks] of [
      [1024, 768, [0, 3, 9]],
      [390, 844, [3, 9]],
    ]) {
      await page.setViewportSize({ width, height });
      for (const t of tasks) {
        await page.goto(`${URL}?t=${t}`);
        expect(await overflow(), `${width}px task ${t}`).toBeLessThanOrEqual(1);
      }
    }
  });
});
