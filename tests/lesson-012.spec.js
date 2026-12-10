import { test, expect } from '@playwright/test';

const URL = '/lessons/lesson-012.html';

// Task indices: 0 = place-value-table (stamps), 1 = bead-match (stamps ↔ card),
// 2–7 = bead-choice with stamps, 8–12 = stamp-color (8 = workbook example 95).

/** Colors `count` stamps of a column by tapping the last one (it colors the ones above too). */
async function colorStamps(task, kind, count) {
  if (count > 0) await task.locator(`.cell[data-kind="${kind}"][data-row="${count}"]`).click();
}

test.describe('lesson-012 – Brojevi do 99, markice', () => {
  test('page loads without console errors', async ({ page }) => {
    const errors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(err.message));
    await page.goto(URL);
    await page.waitForLoadState('networkidle');
    expect(errors).toEqual([]);
    await expect(page).toHaveTitle(/markice/);
  });

  // ── place-value-table with stamps (Aktivnost 34, task 0) ─────────────

  test.describe('place-value-table with stamps', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(URL);
    });

    test('the tray holds the stamps "10" and "1"', async ({ page }) => {
      const table = page.locator('place-value-table');
      await expect(table.locator('.piece[data-kind="ten"] .stamp--ten')).toHaveText('10');
      await expect(table.locator('.piece[data-kind="unit"] .stamp--unit')).toHaveText('1');
    });

    test('a stamp in the wrong field gives "try again"', async ({ page }) => {
      const table = page.locator('place-value-table');
      await table.locator('.piece[data-kind="unit"]').click();
      await table.locator('.slot[data-kind="ten"]').click();
      await expect(table.locator('.feedback--retry')).toContainText('markica'); // not "perla"
      await expect(table.locator('.slot[data-kind="ten"]')).toHaveAccessibleName(/markice/);
      await expect(page.locator('.btn-next')).toBeHidden();
    });

    test('stamps can be dragged: wrong field = "try again", right fields solve it', async ({
      page,
    }) => {
      const table = page.locator('place-value-table');
      /** Drags a stamp from the tray onto a field, in small steps like a finger. */
      const drag = async (kind, slotKind) => {
        const from = await table.locator(`.piece[data-kind="${kind}"]`).boundingBox();
        const to = await table.locator(`.slot[data-kind="${slotKind}"]`).boundingBox();
        await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2);
        await page.mouse.down();
        await page.mouse.move(to.x + to.width / 2, to.y + to.height / 2, { steps: 10 });
        await page.mouse.up();
      };
      await drag('unit', 'ten');
      await expect(table.locator('.feedback--retry')).toContainText('markica');
      await expect(table.locator('.slot--done')).toHaveCount(0);
      await expect(table.locator('.piece--selected')).toHaveCount(0); // a drag is not a tap
      await drag('unit', 'unit');
      await expect(table.locator('.slot--done')).toHaveCount(1);
      await drag('ten', 'ten');
      await expect(table.locator('.feedback--success')).toBeVisible();
      await expect(page.locator('.btn-next')).toBeVisible();
    });

    test('both stamps in the right fields solve the task (keyboard)', async ({ page }) => {
      const table = page.locator('place-value-table');
      for (const kind of ['unit', 'ten']) {
        await table.locator(`.piece[data-kind="${kind}"]`).focus();
        await page.keyboard.press('Enter');
        await table.locator(`.slot[data-kind="${kind}"]`).focus();
        await page.keyboard.press('Enter');
      }
      await expect(table.locator('.feedback--success')).toContainText('Markica 1');
      await expect(page.locator('.btn-next')).toBeVisible();
    });
  });

  // ── bead-match stamps ↔ card (Aktivnost 35, task 1) ──────────────────

  test('bead-match: each stamp group shows its tens and units; matching all solves it', async ({
    page,
  }) => {
    await page.goto(URL + '?t=1');
    const match = page.locator('bead-match');
    const pairs = JSON.parse(await match.getAttribute('pairs'));
    for (const value of pairs) {
      const left = match.locator(`[data-side="left"][data-count="${value}"]`);
      await expect(left.locator('.stamp--ten')).toHaveCount(Math.floor(value / 10));
      await expect(left.locator('.stamp--unit')).toHaveCount(value % 10);
    }
    // a wrong pair is not matched
    await match.locator(`[data-side="left"][data-count="${pairs[0]}"]`).click();
    await match.locator(`[data-side="right"][data-count="${pairs[1]}"]`).click();
    await expect(match.locator('.item--matched')).toHaveCount(0);
    for (const value of pairs) {
      await match.locator(`[data-side="left"][data-count="${value}"]`).click();
      await match.locator(`[data-side="right"][data-count="${value}"]`).click();
    }
    await expect(page.locator('.btn-next')).toBeVisible();
  });

  // ── bead-choice with stamps (Aktivnost 36, tasks 2–7) ────────────────

  test.describe('bead-choice with stamps', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(URL + '?t=2');
    });

    test('shows the stamps of the number, named in words', async ({ page }) => {
      const task = page.locator('bead-choice');
      const count = Number(await task.getAttribute('count'));
      await expect(task.locator('.stamp--ten')).toHaveCount(Math.floor(count / 10));
      await expect(task.locator('.stamp--unit')).toHaveCount(count % 10);
      await expect(task.locator('.picture')).toHaveAccessibleName(/desetic/);
    });

    test('a wrong option gives "try again", the right one solves it', async ({ page }) => {
      const task = page.locator('bead-choice');
      const count = await task.getAttribute('count');
      const wrong = (await task.getAttribute('options')).split(',').find((o) => o !== count);
      await task.locator(`.btn-option[data-value="${wrong}"]`).click();
      await expect(task.locator('.feedback--retry')).toBeVisible();
      await expect(page.locator('.btn-next')).toBeHidden();
      await task.locator(`.btn-option[data-value="${count}"]`).click();
      await expect(task.locator('.feedback--success')).toBeVisible();
      await expect(page.locator('.btn-next')).toBeVisible();
    });
  });

  // ── stamp-color (Aktivnost 37, tasks 8–12) ───────────────────────────

  test.describe('stamp-color', () => {
    test('a tap colors the stamps from the top; a tap on the last one takes it back', async ({
      page,
    }) => {
      await page.goto(URL + '?t=8');
      const task = page.locator('stamp-color');
      await colorStamps(task, 'ten', 3);
      await expect(task.locator('.stamp--ten')).toHaveCount(3);
      await task.locator('.cell[data-kind="ten"][data-row="3"]').click();
      await expect(task.locator('.stamp--ten')).toHaveCount(2);
      await expect(task.locator('.cell[data-kind="ten"][data-row="2"]')).toHaveAttribute(
        'aria-pressed',
        'true',
      );
    });

    test('a colored stamp is really blue / green, not white (it must not disappear)', async ({
      page,
    }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' }); // no color transition
      await page.goto(URL + '?t=8');
      const task = page.locator('stamp-color');
      await colorStamps(task, 'ten', 1);
      await colorStamps(task, 'unit', 1);
      // Compared with the blue tens digit and the green units digit of the number card
      const colors = await task.evaluate((host) => {
        const style = (sel) => window.getComputedStyle(host.shadowRoot.querySelector(sel));
        return {
          ten: style('.cell[data-kind="ten"][data-row="1"]').backgroundColor,
          unit: style('.cell[data-kind="unit"][data-row="1"]').backgroundColor,
          blank: style('.cell[data-kind="ten"][data-row="2"]').backgroundColor,
          pvTen: style('.card__digit--ten').color,
          pvUnit: style('.card__digit--unit').color,
        };
      });
      expect(colors.ten).toBe(colors.pvTen);
      expect(colors.unit).toBe(colors.pvUnit);
      expect(colors.blank).not.toBe(colors.pvTen);
    });

    test('digits swapped gives "try again"; reset clears the stamps', async ({ page }) => {
      await page.goto(URL + '?t=9');
      const task = page.locator('stamp-color');
      const n = Number(await task.getAttribute('n'));
      await colorStamps(task, 'ten', n % 10);
      await colorStamps(task, 'unit', Math.floor(n / 10));
      await task.locator('.btn-check').click();
      await expect(task.locator('.feedback--retry')).toBeVisible();
      await expect(page.locator('.btn-next')).toBeHidden();
      await task.locator('.btn-reset').click();
      await expect(task.locator('.stamp--ten, .stamp--unit')).toHaveCount(0);
    });

    test('the right stamps solve it and lock the stamps', async ({ page }) => {
      await page.goto(URL + '?t=10');
      const task = page.locator('stamp-color');
      const n = Number(await task.getAttribute('n'));
      await colorStamps(task, 'ten', Math.floor(n / 10));
      await colorStamps(task, 'unit', n % 10);
      await task.locator('.btn-check').click();
      await expect(task.locator('.feedback--success')).toContainText(String(n));
      await expect(page.locator('.btn-next')).toBeVisible();
      await expect(task.locator('.cell').first()).toBeDisabled();
    });
  });

  // ── Layout ───────────────────────────────────────────────────────────

  test('stamp-color: number beside the stamps on a laptop, above them on a phone; fits both', async ({
    page,
  }) => {
    const layout = () =>
      page.locator('stamp-color').evaluate((host) => {
        const grid = host.shadowRoot.querySelector('.grid').getBoundingClientRect();
        const card = host.shadowRoot.querySelector('.card').getBoundingClientRect();
        const main = document.getElementById('main');
        return {
          beside: card.left >= grid.right,
          above: card.bottom <= grid.top,
          overflow: main.scrollHeight - main.clientHeight,
        };
      });
    for (const [width, height, side] of [
      [1024, 768, 'beside'],
      [390, 844, 'above'],
    ]) {
      await page.setViewportSize({ width, height });
      await page.goto(URL + '?t=8');
      const result = await layout();
      expect(result[side], `${width}px`).toBe(true);
      expect(result.overflow, `${width}px`).toBeLessThanOrEqual(1);
    }
  });

  test('every task type fits a 390×844 phone without horizontal scroll', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    for (const t of [0, 1, 2, 8]) {
      await page.goto(`${URL}?t=${t}`);
      const overflowX = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflowX, `task ${t}`).toBeLessThanOrEqual(0);
    }
  });
});
