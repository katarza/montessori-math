import { test, expect } from '@playwright/test';

const URL = '/lessons/lesson-014.html';

// Task indices: 0–3 = circle (both drawn), 4–7 = draw-circle, 8–11 = draw-cross.

/** a, b and the difference of the task on screen (read from its attributes). */
async function numbers(task) {
  const a = Number(await task.getAttribute('a'));
  const b = Number(await task.getAttribute('b'));
  return { a, b, d: a - b };
}

/** Presses a +/− button `count` times. */
async function press(locator, count) {
  for (let i = 0; i < count; i++) await locator.click();
}

/** Draws n in a row with the + buttons. */
async function draw(task, row, n) {
  const builder = task.locator(`.builder[data-row="${row}"]`);
  await press(builder.locator('[data-step="10"]'), Math.floor(n / 10));
  await press(builder.locator('[data-step="1"]'), n % 10);
}

/**
 * Circles / crosses out n in the top number: one tap on the n-th line from the left
 * and one on the n-th dot from the bottom (data-pos 1 = the first line, the bottom dot).
 */
async function takeAway(task, n) {
  const tap = (kind, pos) => task.locator(`.take[data-kind="${kind}"][data-pos="${pos}"]`).click();
  if (n >= 10) await tap('ten', Math.floor(n / 10));
  if (n % 10) await tap('unit', n % 10);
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

  test('the three rows are drawn alike: line under line, dot under dot', async ({ page }) => {
    for (const [width, height] of [
      [768, 1024],
      [390, 844],
    ]) {
      await page.setViewportSize({ width, height });
      for (const t of [0, 4]) {
        await page.goto(`${URL}?t=${t}`);
        const task = page.locator('tens-units-add');
        // draw something in every drawn row, so each row has lines and dots
        for (const row of ['b', 's']) {
          const builder = task.locator(`.builder[data-row="${row}"]`);
          if (await builder.count()) {
            await builder.locator('[data-step="10"]').click();
            await builder.locator('[data-step="1"]').click();
          }
        }
        const rows = await task.evaluate((host) =>
          ['a', 'b', 's'].map((row) => {
            const g = host.shadowRoot.querySelector(`.graphic[data-row="${row}"]`);
            const box = (sel) => g.querySelector(sel).getBoundingClientRect();
            return {
              units: Math.round(box('.pad__units').left),
              ten: Math.round(box('.item--ten').left),
              tenWidth: Math.round(box('.item--ten').width),
              height: Math.round(g.getBoundingClientRect().height),
            };
          }),
        );
        for (const key of ['units', 'ten', 'tenWidth', 'height']) {
          expect(new Set(rows.map((r) => r[key])).size, `${width}px task ${t}: ${key}`).toBe(1);
        }
      }
      // tablet portrait: the whole task fits the screen
      if (width === 768) {
        const overflow = await page.evaluate(() => {
          const main = document.getElementById('main');
          return main.scrollHeight - main.clientHeight;
        });
        expect(overflow).toBeLessThanOrEqual(1);
      }
    }
  });

  // ── Circle (Aktivnost 41) ────────────────────────────────────────────

  test.describe('circle', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(URL);
    });

    test('no −/+ for circling: tens are circled from the left, units from the bottom', async ({
      page,
    }) => {
      const task = page.locator('tens-units-add');
      const top = task.locator('.graphic[data-row="a"]');
      const circled = top.locator('.take[aria-pressed="true"]');
      await expect(task.locator('.builder[data-row="a"]')).toHaveCount(0);
      // 25: tap the 3rd dot from the top → dots 3, 4, 5 are circled
      await top.locator('.take--unit').nth(2).click();
      await expect(top.locator('.take--unit[aria-pressed="true"]')).toHaveCount(3);
      await expect(top.locator('.take--unit').last()).toHaveAttribute('aria-pressed', 'true');
      // tap the first circled dot again → one less
      await top.locator('.take--unit').nth(2).click();
      await expect(top.locator('.take--unit[aria-pressed="true"]')).toHaveCount(2);
      // 25: a tap on the 2nd line circles both lines; a tap on the 1st only the 1st
      await top.locator('.take--ten').nth(1).click();
      await expect(top.locator('.take--ten[aria-pressed="true"]')).toHaveCount(2);
      await top.locator('.take--ten').first().click();
      await expect(top.locator('.take--ten').first()).toHaveAttribute('aria-pressed', 'true');
      await expect(top.locator('.take--ten').last()).toHaveAttribute('aria-pressed', 'false');
      await expect(circled).toHaveCount(3);
      await expect(top).toHaveAccessibleName(/zaokruženo: 1\s+desetica i 2\s+jedinice/);
      // tapping the circled ones again gives everything back
      await top.locator('.take--ten').first().click();
      await top.locator('.take--unit').nth(3).click();
      await top.locator('.take--unit').nth(4).click();
      await expect(circled).toHaveCount(0);
    });

    // Owner's choice (2026-12-10): all rows the same, smaller size – a dot's row is
    // about 19 px, a line at least 20 px wide on tablets (14 px on phones)
    test('a clicked line is not highlighted (only keyboard focus shows a ring)', async ({
      page,
    }) => {
      const line = page.locator('tens-units-add .take--ten').first();
      await line.click(); // the mouse stays over the line
      const look = await line.evaluate((el) => {
        const cs = window.getComputedStyle(el);
        return [cs.backgroundColor, cs.outlineStyle];
      });
      expect(look).toEqual(['rgba(0, 0, 0, 0)', 'none']);
      // keyboard: Tab to the next line shows the focus ring again
      await page.keyboard.press('Tab');
      const next = page.locator('tens-units-add .take--ten').nth(1);
      await expect(next).toBeFocused();
      expect(await next.evaluate((el) => window.getComputedStyle(el).outlineStyle)).toBe('solid');
    });

    test('the −/+ buttons of the difference: tens on one line, units under it', async ({
      page,
    }) => {
      for (const width of [768, 1024]) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(URL);
        const parts = await page
          .locator('tens-units-add .builder[data-row="s"] .builder__part')
          .evaluateAll((els) => els.map((el) => el.getBoundingClientRect()));
        expect(parts).toHaveLength(2);
        expect(parts[1].top, `${width}`).toBeGreaterThanOrEqual(parts[0].bottom);
        const middle = (r) => r.left + r.width / 2;
        expect(Math.abs(middle(parts[0]) - middle(parts[1]))).toBeLessThan(4);
      }
    });

    test('the lines and dots of the top number keep a usable size', async ({ page }) => {
      for (const [width, min] of [
        [390, 14],
        [768, 19],
        [1024, 19],
      ]) {
        await page.setViewportSize({ width, height: 800 });
        await page.goto(URL);
        const sizes = await page.locator('tens-units-add').evaluate((host) =>
          [...host.shadowRoot.querySelectorAll('.take')].map((b) => {
            const r = b.getBoundingClientRect();
            return Math.min(r.width, r.height);
          }),
        );
        expect(Math.min(...sizes), `${width}`).toBeGreaterThanOrEqual(min);
      }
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
      await expect(task.locator('.take[aria-pressed="true"]')).toHaveCount(0);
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
    await expect(task.locator('.graphic[data-row="a"] .take--ten')).toHaveCount(Math.floor(a / 10));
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
      await expect(task.locator('.take')).toHaveCount(0);
      await draw(task, 'a', 23);
      await takeAway(task, 12);
      await expect(task.locator('.take[aria-pressed="true"] .take__mark--cross')).toHaveCount(3);
      await press(task.locator('.builder[data-row="a"] [data-step="-1"]'), 3);
      await expect(task.locator('.take--unit')).toHaveCount(0);
      await expect(task.locator('.take[aria-pressed="true"]')).toHaveCount(1);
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
