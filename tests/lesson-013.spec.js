import { test, expect } from '@playwright/test';

const URL = '/lessons/lesson-013.html';

// Task indices: 0–3 = stamps (stamp-add), 4–9 = paint the digits, 10–15 = columns
// (13 = 47 + 2, a one-digit second number).

/** Reads a and b of the task on screen and computes the sum. */
async function numbers(task) {
  const a = Number(await task.getAttribute('a'));
  const b = Number(await task.getAttribute('b'));
  return { a, b, s: a + b };
}

/** Colors the stamps of number `group` (a, b, s) to show n: one tap per column. */
async function colorStamps(task, group, n) {
  const tap = (kind, row) =>
    task.locator(`.cell[data-group="${group}"][data-kind="${kind}"][data-row="${row}"]`).click();
  if (n >= 10) await tap('ten', Math.floor(n / 10));
  if (n % 10) await tap('unit', n % 10);
}

/** Types the two digits of a number into a row (an empty tens field when there is none). */
async function typeRow(task, row, n) {
  const tens = Math.floor(n / 10);
  await task.locator(`input[name="${row}-ten"]`).fill(tens ? String(tens) : '');
  await task.locator(`input[name="${row}-unit"]`).fill(String(n % 10));
}

test.describe('lesson-013 – Sabiranje bez ostatka, markice', () => {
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

  test('no task needs carrying', async ({ page }) => {
    for (let t = 0; t < 16; t++) {
      await page.goto(`${URL}?t=${t}`);
      const task = page.locator('tens-units-add, stamp-add');
      const { a, b } = await numbers(task);
      expect((a % 10) + (b % 10), `task ${t}: ${a} + ${b}`).toBeLessThan(10);
    }
  });

  // ── Stamps (Aktivnost 38) ────────────────────────────────────────────

  test.describe('stamps', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(URL);
    });

    test('no −/+ buttons; each number has 9 + 9 stamps; a tap colors from the top', async ({
      page,
    }) => {
      const task = page.locator('stamp-add');
      await expect(task.locator('.btn-step')).toHaveCount(0);
      for (const group of ['a', 'b', 's']) {
        await expect(task.locator(`.cell[data-group="${group}"]`)).toHaveCount(18);
      }
      const tens = task.locator('.cell[data-group="a"][data-kind="ten"]');
      await tens.nth(2).click(); // the 3rd stamp: stamps 1–3 turn blue
      await expect(task.locator('.cell[data-group="a"].stamp--ten')).toHaveCount(3);
      await expect(tens.nth(0)).toHaveAttribute('aria-pressed', 'true');
      await tens.nth(2).click(); // the last colored one again: back to 2
      await expect(task.locator('.cell[data-group="a"].stamp--ten')).toHaveCount(2);
      await expect(task.locator('.cell[data-group="b"].stamp--ten')).toHaveCount(0);
    });

    test('the stamps are big (≥ 48px) and the three numbers stand side by side on a laptop', async ({
      page,
    }) => {
      await page.setViewportSize({ width: 1024, height: 768 });
      await page.goto(URL);
      const layout = await page.locator('stamp-add').evaluate((host) => {
        const cell = host.shadowRoot.querySelector('.cell').getBoundingClientRect();
        const grids = [...host.shadowRoot.querySelectorAll('.grid')].map((g) =>
          g.getBoundingClientRect(),
        );
        return {
          cell: [cell.width, cell.height],
          tops: grids.map((g) => Math.round(g.top)),
          lefts: grids.map((g) => g.left),
        };
      });
      expect(Math.min(...layout.cell)).toBeGreaterThanOrEqual(48);
      expect(new Set(layout.tops).size).toBe(1); // one row, stamps line up
      expect(layout.lefts[0]).toBeLessThan(layout.lefts[1]);
      expect(layout.lefts[1]).toBeLessThan(layout.lefts[2]);
    });

    test('wrong stamps give the stamp hint, not the drawing hint', async ({ page }) => {
      const task = page.locator('stamp-add');
      const { s } = await numbers(task);
      await typeRow(task, 's', s);
      await task.locator('.btn-check').click();
      await expect(task.locator('.feedback--retry')).toContainText('markice');
      await expect(page.locator('.btn-next')).toBeHidden();
    });

    test('right stamps and sum + Enter solve it; the stamps lock', async ({ page }) => {
      const task = page.locator('stamp-add');
      const { a, b, s } = await numbers(task);
      await colorStamps(task, 'a', a);
      await colorStamps(task, 'b', b);
      await colorStamps(task, 's', s);
      await typeRow(task, 's', s);
      await task.locator('input[name="s-unit"]').press('Enter');
      await expect(task.locator('.feedback--success')).toContainText(`${a} + ${b} = ${s}`);
      await expect(page.locator('.btn-next')).toBeVisible();
      await expect(task.locator('.cell[data-group="s"].stamp--unit')).toHaveCount(s % 10);
      await expect(task.locator('.cell').first()).toBeDisabled();
    });

    test('colored stamps and the typed sum survive the script toggle; reset clears', async ({
      page,
    }) => {
      const task = page.locator('stamp-add');
      await colorStamps(task, 'a', 21);
      await task.locator('input[name="s-unit"]').fill('6');
      await page.getByRole('button', { name: 'Ћир' }).click();
      await expect(task.locator('.cell[data-group="a"].stamp--ten')).toHaveCount(2);
      await expect(task.locator('input[name="s-unit"]')).toHaveValue('6');
      await task.locator('.btn-reset').click();
      await expect(task.locator('.stamp--ten, .stamp--unit')).toHaveCount(0);
      await expect(task.locator('input[name="s-unit"]')).toHaveValue('');
    });
  });

  // ── Paint the digits (Aktivnost 39) ──────────────────────────────────

  test.describe('paint', () => {
    test('a tap cycles grey → blue → green and names the color', async ({ page }) => {
      await page.goto(URL + '?t=4');
      const digit = page.locator('tens-units-add .paint[data-key="a-ten"]');
      await expect(digit).toHaveAccessibleName(/neobojena/);
      await digit.click();
      await expect(digit).toHaveClass(/paint--ten/);
      await expect(digit).toHaveAccessibleName(/desetice/);
      await digit.click();
      await expect(digit).toHaveClass(/paint--unit/);
      await digit.click();
      await expect(digit).not.toHaveClass(/paint--/);
    });

    test('right sum but wrong colors gives the color hint', async ({ page }) => {
      await page.goto(URL + '?t=4');
      const task = page.locator('tens-units-add');
      const { s } = await numbers(task);
      await typeRow(task, 's', s);
      await task.locator('.paint').first().click(); // tens digit blue, the rest grey
      await task.locator('.btn-check').click();
      await expect(task.locator('.feedback--retry')).toContainText('plavo');
      await expect(page.locator('.btn-next')).toBeHidden();
    });

    test('27 + 2: the one-digit number has only a units digit; colored right it solves', async ({
      page,
    }) => {
      await page.goto(URL + '?t=9');
      const task = page.locator('tens-units-add');
      const { s } = await numbers(task);
      await expect(task.locator('.paint[data-key="b-ten"]')).toHaveCount(0);
      for (const btn of await task.locator('.paint[data-place="ten"]').all()) await btn.click();
      for (const btn of await task.locator('.paint[data-place="unit"]').all()) {
        await btn.click();
        await btn.click();
      }
      await typeRow(task, 's', s);
      await task.locator('.btn-check').click();
      await expect(task.locator('.feedback--success')).toBeVisible();
      await expect(task.locator('.equation')).toHaveText(`27 + 2 = ${s}`);
      await expect(page.locator('.btn-next')).toBeVisible();
    });

    test('colors and typed digits survive the script toggle', async ({ page }) => {
      await page.goto(URL + '?t=5');
      const task = page.locator('tens-units-add');
      await task.locator('.paint[data-key="a-ten"]').click();
      await task.locator('input[name="s-unit"]').fill('3');
      await page.getByRole('button', { name: 'Ћир' }).click();
      await expect(task.locator('.paint[data-key="a-ten"]')).toHaveClass(/paint--ten/);
      await expect(task.locator('.paint[data-key="a-ten"]')).toHaveAccessibleName(/десетице/);
      await expect(task.locator('input[name="s-unit"]')).toHaveValue('3');
    });
  });

  // ── Columns (Aktivnost 40) ───────────────────────────────────────────

  test.describe('columns', () => {
    test('a wrong digit gives "try again"; all right solves it', async ({ page }) => {
      await page.goto(URL + '?t=10');
      const task = page.locator('tens-units-add');
      const { a, b, s } = await numbers(task);
      await expect(task.locator('.equation')).toHaveText(`${a} + ${b} = ?`);
      await typeRow(task, 'a', a);
      await typeRow(task, 'b', b);
      await typeRow(task, 's', s + 1);
      await task.locator('.btn-check').click();
      await expect(task.locator('.feedback--retry')).toBeVisible();
      await typeRow(task, 's', s);
      await task.locator('.btn-check').click();
      await expect(task.locator('.feedback--success')).toBeVisible();
      await expect(page.locator('.btn-next')).toBeVisible();
    });

    test('47 + 2: the tens field of "2" may stay empty (or be 0)', async ({ page }) => {
      await page.goto(URL + '?t=13');
      const task = page.locator('tens-units-add');
      const { a, b, s } = await numbers(task);
      expect(b).toBeLessThan(10);
      await typeRow(task, 'a', a);
      await typeRow(task, 'b', b); // tens field left empty
      await typeRow(task, 's', s);
      await task.locator('.btn-check').click();
      await expect(task.locator('.feedback--success')).toBeVisible();
    });

    test('a two-digit number still needs its tens digit', async ({ page }) => {
      await page.goto(URL + '?t=13');
      const task = page.locator('tens-units-add');
      const { b, s } = await numbers(task);
      await task.locator('input[name="a-unit"]').fill('7'); // tens of 47 missing
      await typeRow(task, 'b', b);
      await typeRow(task, 's', s);
      await task.locator('.btn-check').click();
      await expect(task.locator('.feedback--retry')).toContainText('Upiši broj');
    });
  });

  // ── Layout ───────────────────────────────────────────────────────────

  test('every task fits a 1024×768 laptop; digit tasks also fit a 390×844 phone', async ({
    page,
  }) => {
    const overflow = () =>
      page.evaluate(() => {
        const main = document.getElementById('main');
        return main.scrollHeight - main.clientHeight;
      });
    await page.setViewportSize({ width: 1024, height: 768 });
    for (const t of [0, 4, 13]) {
      await page.goto(`${URL}?t=${t}`);
      expect(await overflow(), `1024: task ${t}`).toBeLessThanOrEqual(1);
    }
    await page.setViewportSize({ width: 390, height: 844 });
    for (const t of [4, 13]) {
      await page.goto(`${URL}?t=${t}`);
      expect(await overflow(), `390: task ${t}`).toBeLessThanOrEqual(1);
    }
  });
});
