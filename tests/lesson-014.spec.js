import { test, expect } from '@playwright/test';

const URL = '/lessons/lesson-014.html';

// Task indices: 0–3 = circle (both drawn), 4–7 = draw-circle, 8–11 = draw-cross.

/** a, b and the difference of the task on screen (read from its attributes). */
async function numbers(task) {
  const a = Number(await task.getAttribute('a'));
  const b = Number(await task.getAttribute('b'));
  return { a, b, d: a - b };
}

/** Presses a +/− button `count` times (attribute = data-step or data-take). */
async function press(locator, count) {
  for (let i = 0; i < count; i++) await locator.click();
}

/** Draws n in a row with the + buttons. */
async function draw(task, row, n) {
  const builder = task.locator(`.builder[data-row="${row}"]`);
  await press(builder.locator('[data-step="10"]'), Math.floor(n / 10));
  await press(builder.locator('[data-step="1"]'), n % 10);
}

/** Circles / crosses out n in the top number. */
async function takeAway(task, n) {
  await press(task.locator('[data-take="10"]'), Math.floor(n / 10));
  await press(task.locator('[data-take="1"]'), n % 10);
}

async function writeDifference(task, d) {
  const tens = Math.floor(d / 10);
  await task.locator('input[name="s-ten"]').fill(tens ? String(tens) : '');
  await task.locator('input[name="s-unit"]').fill(String(d % 10));
}

test.describe('lesson-014 – Oduzimanje bez ostatka', () => {
  test('page loads without console errors', async ({ page }) => {
    const errors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(err.message));
    await page.goto(URL);
    await page.waitForLoadState('networkidle');
    expect(errors).toEqual([]);
    await expect(page).toHaveTitle(/Oduzimanje bez ostatka/);
  });

  test('no task needs borrowing; the sign is minus', async ({ page }) => {
    for (let t = 0; t < 12; t++) {
      await page.goto(`${URL}?t=${t}`);
      const task = page.locator('tens-units-add');
      const { a, b } = await numbers(task);
      expect(a % 10, `task ${t}: ${a} − ${b}`).toBeGreaterThanOrEqual(b % 10);
      expect(Math.floor(a / 10)).toBeGreaterThanOrEqual(Math.floor(b / 10));
      await expect(task.locator('.op').nth(1)).toHaveText('−');
    }
  });

  // ── Circle (Aktivnost 41) ────────────────────────────────────────────

  test.describe('circle', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(URL);
    });

    test('circling marks the last lines and dots and names them', async ({ page }) => {
      const task = page.locator('tens-units-add');
      const top = task.locator('.graphic[data-row="a"]');
      await takeAway(task, 12);
      await expect(top.locator('.tu__taken--circle')).toHaveCount(3);
      await expect(top.locator('.tu__ten').last()).toHaveClass(/tu__taken--circle/);
      await expect(top).toHaveAccessibleName(/zaokruženo: 1\s+desetica i 2\s+jedinice/);
      // never more than the top number has
      await press(task.locator('[data-take="10"]'), 1);
      await expect(task.locator('[data-take="10"]')).toBeDisabled();
    });

    test('nothing circled gives the circle hint', async ({ page }) => {
      const task = page.locator('tens-units-add');
      const { d } = await numbers(task);
      await draw(task, 's', d);
      await writeDifference(task, d);
      await task.locator('.btn-check').click();
      await expect(task.locator('.feedback--retry')).toContainText('Zaokruži');
      await expect(page.locator('.btn-next')).toBeHidden();
    });

    test('wrong drawing of what is left gives the drawing hint', async ({ page }) => {
      const task = page.locator('tens-units-add');
      const { b, d } = await numbers(task);
      await takeAway(task, b);
      await draw(task, 's', d + 1);
      await writeDifference(task, d);
      await task.locator('.btn-check').click();
      await expect(task.locator('.feedback--retry')).toContainText('Nacrtaj');
    });

    test('circled, drawn and written right + Enter solves it', async ({ page }) => {
      const task = page.locator('tens-units-add');
      const { a, b, d } = await numbers(task);
      await takeAway(task, b);
      await draw(task, 's', d);
      await writeDifference(task, d);
      await task.locator('input[name="s-unit"]').press('Enter');
      await expect(task.locator('.feedback--success')).toContainText(`${a} − ${b} = ${d}`);
      await expect(page.locator('.btn-next')).toBeVisible();
      await page.getByRole('button', { name: 'Ћир' }).click();
      await expect(task.locator('.feedback--success')).toContainText('Тачно');
    });

    test('reset clears the circles', async ({ page }) => {
      const task = page.locator('tens-units-add');
      await takeAway(task, 11);
      await task.locator('.btn-reset').click();
      await expect(task.locator('.tu__taken--circle')).toHaveCount(0);
    });
  });

  // ── Draw and circle (Aktivnost 42) ───────────────────────────────────

  test('draw-circle: 34 − 3 (one-digit number) solves with drawing, circling and writing', async ({
    page,
  }) => {
    await page.goto(URL + '?t=7');
    const task = page.locator('tens-units-add');
    const { a, b, d } = await numbers(task);
    expect(b).toBeLessThan(10);
    await expect(task.locator('.graphic[data-row="a"] .tu__ten')).toHaveCount(Math.floor(a / 10));
    await draw(task, 'b', b);
    await takeAway(task, b);
    await draw(task, 's', d);
    await writeDifference(task, d);
    await task.locator('.btn-check').click();
    await expect(task.locator('.feedback--success')).toBeVisible();
  });

  // ── Draw and cross out (Aktivnost 43) ────────────────────────────────

  test.describe('draw-cross', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(URL + '?t=8');
    });

    test('crossing out needs a drawing; making the drawing smaller removes marks', async ({
      page,
    }) => {
      const task = page.locator('tens-units-add');
      await expect(task.locator('[data-take="10"]')).toBeDisabled();
      await draw(task, 'a', 23);
      await takeAway(task, 12);
      await expect(task.locator('.tu__taken--cross')).toHaveCount(3);
      await press(task.locator('.builder[data-row="a"] [data-step="-1"]'), 3);
      await expect(task.locator('.tu__dot.tu__taken--cross')).toHaveCount(0);
    });

    test('drawn and crossed out right solves it', async ({ page }) => {
      const task = page.locator('tens-units-add');
      const { a, b, d } = await numbers(task);
      await draw(task, 'a', a);
      await draw(task, 'b', b);
      await takeAway(task, b);
      await draw(task, 's', d);
      await writeDifference(task, d);
      await task.locator('.btn-check').click();
      await expect(task.locator('.feedback--success')).toBeVisible();
      await expect(page.locator('.btn-next')).toBeVisible();
    });
  });

  test('every task fits a 768×1024 tablet; no horizontal scroll on a 360px phone', async ({
    page,
  }) => {
    for (const [width, height, check] of [
      [768, 1024, 'vertical'],
      [360, 740, 'horizontal'],
    ]) {
      await page.setViewportSize({ width, height });
      for (const t of [0, 4, 8]) {
        await page.goto(`${URL}?t=${t}`);
        const overflow = await page.evaluate((dir) => {
          const main = document.getElementById('main');
          const root = document.documentElement;
          return dir === 'vertical'
            ? main.scrollHeight - main.clientHeight
            : root.scrollWidth - root.clientWidth;
        }, check);
        expect(overflow, `${width}px task ${t}`).toBeLessThanOrEqual(1);
      }
    }
  });
});
