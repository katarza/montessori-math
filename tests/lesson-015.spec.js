import { test, expect } from '@playwright/test';

const URL = '/lessons/lesson-015.html';

// Task indices: 0 = intro (carry-intro), 1–3 = stamps (stamp-add), 4–9 = paint the digits,
// 10–15 = columns
// (10 = 48 + 7 and 14 = 36 + 5, one-digit second numbers).

async function numbers(task) {
  const a = Number(await task.getAttribute('a'));
  const b = Number(await task.getAttribute('b'));
  return { a, b, s: a + b };
}

/** Colors the stamps of number `group` (a, b, s) to show n: one tap per column. */
async function drawStamps(task, group, n) {
  const tap = (kind, row) =>
    task.locator(`.cell[data-group="${group}"][data-kind="${kind}"][data-row="${row}"]`).click();
  if (n >= 10) await tap('ten', Math.floor(n / 10));
  if (n % 10) await tap('unit', n % 10);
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

test.describe('lesson-015 – Sabiranje sa ostatkom – markice', () => {
  test('page loads without console errors', async ({ page }) => {
    const errors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(err.message));
    await page.goto(URL);
    await page.waitForLoadState('networkidle');
    expect(errors).toEqual([]);
    await expect(page).toHaveTitle(/Sabiranje sa ostatkom – markice/);
  });

  test('every task needs carrying and stays ≤ 99', async ({ page }) => {
    for (let t = 1; t < 16; t++) {
      await page.goto(`${URL}?t=${t}`);
      const { a, b, s } = await numbers(page.locator('tens-units-add, stamp-add'));
      expect((a % 10) + (b % 10), `task ${t}: ${a} + ${b}`).toBeGreaterThanOrEqual(10);
      expect(s).toBeLessThanOrEqual(99);
    }
  });

  // ── Stamps (Aktivnost 44) ────────────────────────────────────────────

  // ── Intro (task 0): 10 units become 1 ten ────────────────────────────

  test('intro: "▶ Pokaži" plays the steps; then "Sledeći" and a replay button', async ({
    page,
  }) => {
    await page.goto(URL);
    const intro = page.locator('carry-intro');
    await expect(intro).toHaveAttribute('material', 'stamps');
    await expect(intro.locator('.eq')).toHaveText('64 + 17 = ?');
    await expect(page.locator('.btn-next')).toBeHidden();
    await intro.locator('.btn-play').click();
    const caption = intro.locator('.caption');
    await expect(caption).toContainText('Saberi jedinice');
    await expect(caption).toContainText('10 markica „1" je 1 markica „10"', { timeout: 8000 });
    await expect(page.locator('.btn-next')).toBeVisible({ timeout: 8000 });
    await expect(intro.locator('.eq')).toHaveText('64 + 17 = 81');
    await expect(caption).toContainText('64 + 17 = 81');
    await expect(intro.locator('.btn-play')).toHaveText(/Pokaži ponovo/);
    // the new ten stands with the other tens, the leftover units in the units column
    const tens = Math.floor(64 / 10) + Math.floor(17 / 10);
    await expect(intro.locator('.unit:not(.unit--gone)')).toHaveCount(81 % 10);
    await expect(intro.locator('.ten')).toHaveCount(tens + 1);
    await page.getByRole('button', { name: 'Ћир' }).click();
    await expect(intro.locator('.btn-play')).toHaveText(/Покажи поново/);
  });

  test.describe('stamps', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(URL + '?t=1');
    });

    test('the sum colored one ten short gets the carry hint', async ({ page }) => {
      const task = page.locator('stamp-add');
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
      const task = page.locator('stamp-add');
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
      await page.goto(URL + '?t=4');
      const task = page.locator('tens-units-add');
      const { s } = await numbers(task);
      await paintAll(task);
      await typeRow(task, 's', s - 10);
      await task.locator('.btn-check').click();
      await expect(task.locator('.feedback--retry')).toContainText('ostatak');
    });

    test('48 + 5: colored and written right solves it', async ({ page }) => {
      await page.goto(URL + '?t=9');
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
      await page.goto(URL + '?t=11');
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
      await page.goto(URL + '?t=10');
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
      [1024, 768, [0, 1, 4, 10]],
      [390, 844, [0, 4, 10]],
    ]) {
      await page.setViewportSize({ width, height });
      for (const t of tasks) {
        await page.goto(`${URL}?t=${t}`);
        expect(await overflow(), `${width}px task ${t}`).toBeLessThanOrEqual(1);
      }
    }
  });
});
