import { test, expect } from '@playwright/test';

const URL = '/lessons/lesson-010.html';

/** Columns of a row the child has to fill (the workbook examples are given). */
async function openColumns(grid) {
  const row = Number(await grid.getAttribute('row'));
  const given = (await grid.getAttribute('given')).split(',').map(Number);
  const givenCols = [];
  for (let i = 0; i < given.length; i += 2) if (given[i] === row) givenCols.push(given[i + 1]);
  return { row, cols: [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((c) => !givenCols.includes(c)) };
}

test.describe('lesson-010 – Tabele sabiranja, ponavljanje', () => {
  test('page loads without console errors', async ({ page }) => {
    const errors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(err.message));
    await page.goto(URL);
    await page.waitForLoadState('networkidle');
    expect(errors).toEqual([]);
    await expect(page).toHaveTitle(/Tabele sabiranja/);
  });

  // ── add-grid (Aktivnost 29, tasks 0–8) ───────────────────────────────

  test.describe('add-grid', () => {
    test('the workbook examples are already in the table', async ({ page }) => {
      await page.goto(URL);
      const grid = page.locator('add-grid');
      const cells = grid.locator('.cell--given');
      await expect(cells).toHaveCount(4);
      await expect(cells.last()).toHaveText('12'); // 7 + 5
    });

    test('a wrong sum gives "try again" and keeps the cell open', async ({ page }) => {
      await page.goto(URL);
      const grid = page.locator('add-grid');
      await grid.locator('input').fill('9');
      await page.keyboard.press('Enter');
      await expect(grid.locator('.feedback--retry')).toBeVisible();
      await expect(grid.locator('.cell--done')).toHaveCount(0);
    });

    test('filling the whole row (Enter) solves the task', async ({ page }) => {
      await page.goto(URL + '?t=6'); // row 7: rows 1–6 are filled
      const grid = page.locator('add-grid');
      const { row, cols } = await openColumns(grid);
      for (const c of cols) {
        await expect(grid.locator('.equation')).toContainText(`${row} + ${c} =`);
        await grid.locator('input').fill(String(row + c));
        await page.keyboard.press('Enter');
      }
      await expect(grid.locator('.feedback--success')).toContainText(`Red sa ${row}`);
      await expect(page.locator('.btn-next')).toBeVisible();
    });

    test('a tap on a cell of the row chooses that sum', async ({ page }) => {
      await page.goto(URL + '?t=2'); // row 3
      const grid = page.locator('add-grid');
      await grid.locator('button.cell[data-col="8"]').click();
      await expect(grid.locator('.equation')).toContainText('3 + 8 =');
      await expect(grid.locator('input')).toBeFocused();
    });

    test('the table fits a 360px phone without horizontal scroll', async ({ page }) => {
      await page.setViewportSize({ width: 360, height: 740 });
      await page.goto(URL);
      const overflowX = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflowX).toBeLessThanOrEqual(0);
      const overflowY = await page.evaluate(() => {
        const main = document.getElementById('main');
        return main.scrollHeight - main.clientHeight;
      });
      expect(overflowY).toBeLessThanOrEqual(1);
    });
  });

  // ── strip-board-table no-board (Aktivnost 30, tasks 9–14) ────────────

  test.describe('mental addition columns', () => {
    test('no strip board; all right answers solve the column', async ({ page }) => {
      await page.goto(URL + '?t=9');
      const table = page.locator('strip-board-table');
      await expect(table.locator('strip-board')).toHaveCount(0);
      const firsts = (await table.getAttribute('firsts')).split(',').map(Number);
      const order = (await table.getAttribute('order')).split(',').map(Number);
      for (const [i, b] of order.entries()) {
        await table.locator(`input[data-row="${i}"]`).fill(String(firsts[i] + b));
      }
      await table.locator('.btn-check').click();
      await expect(table.locator('.feedback--success')).toBeVisible();
      await expect(page.locator('.btn-next')).toBeVisible();
    });
  });
});
