import { test, expect } from '@playwright/test';

const URL = '/lessons/lesson-009.html';

/** Reads the task's numbers from its attributes; after = what the exchange gives. */
async function numbersOf(task) {
  const tens = Number(await task.getAttribute('tens'));
  const units = Number(await task.getAttribute('units'));
  const total = tens * 10 + units;
  return { tens, units, total, after: { tens: Math.floor(total / 10), units: total % 10 } };
}

/** Puts ten-bars and single beads into the field by tapping the list. */
async function place(task, tens, units) {
  for (let i = 0; i < tens; i++) await task.locator('.tile[data-part="tens"]').click();
  for (let i = 0; i < units; i++) await task.locator('.tile[data-part="units"]').click();
}

test.describe('lesson-009 – Promena 10 jedinica u 1 deseticu', () => {
  test('page loads without console errors', async ({ page }) => {
    const errors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(err.message));
    await page.goto(URL);
    await page.waitForLoadState('networkidle');
    expect(errors).toEqual([]);
    await expect(page).toHaveTitle(/Promena 10 jedinica/);
  });

  // ── Aktivnost 27 (tasks 0–4): loose beads → ten-bar + single beads ───

  test.describe('exchange only', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(URL);
    });

    test('the number is a horizontal chain of beads; the field is empty', async ({ page }) => {
      const task = page.locator('bead-exchange');
      const { units } = await numbersOf(task);
      const chain = task.locator('.before .row .bead');
      await expect(chain).toHaveCount(units);
      const first = await chain.first().boundingBox();
      const last = await chain.last().boundingBox();
      expect(Math.abs(first.y - last.y)).toBeLessThan(2);
      await expect(task.locator('.zone .bead')).toHaveCount(0);
    });

    test('dragging a ten-bar into the field places it', async ({ page }) => {
      const task = page.locator('bead-exchange');
      const tile = await task.locator('.tile[data-part="tens"]').boundingBox();
      const zone = await task.locator('.zone').boundingBox();
      await page.mouse.move(tile.x + tile.width / 2, tile.y + tile.height / 2);
      await page.mouse.down();
      await page.mouse.move(zone.x + zone.width / 2, zone.y + zone.height / 2, { steps: 8 });
      await page.mouse.up();
      await expect(task.locator('.zone .bar')).toHaveCount(1);
    });

    test('the right amount without the exchange asks to exchange', async ({ page }) => {
      const task = page.locator('bead-exchange');
      const { units } = await numbersOf(task);
      await place(task, 0, units);
      await task.locator('.btn-check').click();
      await expect(task.locator('.feedback--retry')).toContainText('Zameni 10 jedinica');
    });

    test('a wrong amount gives "try again"; a tap on a placed piece takes it away', async ({
      page,
    }) => {
      const task = page.locator('bead-exchange');
      await place(task, 2, 2);
      await task.locator('.btn-check').click();
      await expect(task.locator('.feedback--retry')).toContainText('Prebroj');
      await task.locator('.zone .bar').first().click();
      await expect(task.locator('.zone .bar')).toHaveCount(1);
      await task.locator('.zone .bead--rest').first().click();
      await expect(task.locator('.zone .bead--rest')).toHaveCount(1);
    });

    test('a right answer lies bead under bead below the number', async ({ page }) => {
      const task = page.locator('bead-exchange');
      const { units, after } = await numbersOf(task);
      await place(task, after.tens, after.units);
      const chain = task.locator('.before .bead');
      const built = task.locator('.zone .bead');
      await expect(built).toHaveCount(units);
      for (const i of [0, 9, units - 1]) {
        const above = await chain.nth(i).boundingBox();
        const below = await built.nth(i).boundingBox();
        expect(Math.abs(above.x - below.x)).toBeLessThan(1);
      }
    });

    test('1 ten-bar + the rest solves it (keyboard works too)', async ({ page }) => {
      const task = page.locator('bead-exchange');
      const { after } = await numbersOf(task);
      await task.locator('.tile[data-part="tens"]').focus();
      await page.keyboard.press('Enter');
      await place(task, after.tens - 1, after.units);
      await expect(task.locator('.zone .bead--rest')).toHaveCount(after.units);
      await task.locator('.btn-check').click();
      await expect(task.locator('.feedback--success')).toContainText('10 jedinica = 1 desetica');
      await expect(page.locator('.btn-next')).toBeVisible();
    });

    test('reset empties the field', async ({ page }) => {
      const task = page.locator('bead-exchange');
      await place(task, 1, 3);
      await task.locator('.btn-reset').click();
      await expect(task.locator('.zone .bead')).toHaveCount(0);
    });
  });

  // ── Aktivnost 28 (tasks 5–8): exchange + write the number ────────────

  test.describe('exchange and write the number', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(URL + '?t=5');
    });

    test('right beads but a wrong number gives "try again"', async ({ page }) => {
      const task = page.locator('bead-exchange');
      const { after } = await numbersOf(task);
      await place(task, after.tens, after.units);
      await task.locator('input[name="ten"]').fill(String(after.units));
      await task.locator('input[name="unit"]').fill(String(after.tens));
      await task.locator('.btn-check').click();
      await expect(task.locator('.feedback--retry')).toBeVisible();
    });

    test('right beads and number + Enter solve it; message follows the script', async ({
      page,
    }) => {
      const task = page.locator('bead-exchange');
      const { total, after } = await numbersOf(task);
      await place(task, after.tens, after.units);
      await task.locator('input[name="ten"]').fill(String(after.tens));
      await task.locator('input[name="unit"]').fill(String(after.units));
      await page.keyboard.press('Enter');
      await expect(task.locator('.feedback--success')).toContainText(`je ${total}`);
      await page.getByRole('button', { name: 'Ћир' }).click();
      await expect(task.locator('.feedback--success')).toContainText(`је ${total}`);
    });
  });

  test('19 beads stay on one row at 360px, no horizontal scroll', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto(URL + '?t=1'); // 19 beads
    const chain = page.locator('bead-exchange .before .row .bead');
    const first = await chain.first().boundingBox();
    const last = await chain.last().boundingBox();
    expect(Math.abs(first.y - last.y)).toBeLessThan(2);
    const overflowX = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflowX).toBeLessThanOrEqual(0);
  });

  for (const t of [0, 8]) {
    test(`task ${t} fits a 390×844 phone, also when solved`, async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(`${URL}?t=${t}`);
      const task = page.locator('bead-exchange');
      const { after } = await numbersOf(task);
      await place(task, after.tens, after.units);
      const overflow = await page.evaluate(() => {
        const main = document.getElementById('main');
        return main.scrollHeight - main.clientHeight;
      });
      expect(overflow).toBeLessThanOrEqual(1);
    });
  }
});
