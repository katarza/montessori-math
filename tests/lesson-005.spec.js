import { test, expect } from '@playwright/test';

const URL = '/lessons/lesson-005.html';
// Task indexes: 0–4 bead-sub-cross plain (0 = example), 5–11 bead-sub-cross with "−"
// (5 = example), 12–15 bead-add-equation op="minus".

/** Reads a and b from a component's attributes (never hardcode numbers in tests). */
async function readAB(component) {
  return {
    a: parseInt(await component.getAttribute('a'), 10),
    b: parseInt(await component.getAttribute('b'), 10),
  };
}

/** Clicks "+" (cross one bead) `times` times. */
async function cross(component, times) {
  const btn = component.locator('[data-delta="1"]');
  for (let i = 0; i < times; i++) await btn.click();
}

test.describe('lesson-005 – Značenje oduzimanja', () => {
  test('page loads without console errors and has 16 tasks', async ({ page }) => {
    const errors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(err.message));
    await page.goto(URL);
    await expect(page).toHaveTitle('Lekcija 5 – Značenje oduzimanja');
    await expect(page.locator('#counter')).toHaveText('1 / 16');
    expect(errors).toEqual([]);
  });

  test.describe('bead-sub-cross', () => {
    test('worked example: beads already crossed, picking the right strip solves', async ({
      page,
    }) => {
      await page.goto(URL + '?t=0');
      const c = page.locator('bead-sub-cross');
      const { a, b } = await readAB(c);
      await expect(c.locator('.mbead--crossed')).toHaveCount(b);
      await c.locator(`.pal-item[data-count="${a - b}"]`).click();
      await c.getByRole('button', { name: 'Proveri' }).click();
      await expect(c.locator('.feedback--success')).toContainText(`${a} − ${b} = ${a - b}`);
      await expect(page.locator('.btn-next')).toBeVisible();
    });

    test('child crosses beads one by one, then picks the strip', async ({ page }) => {
      await page.goto(URL + '?t=1');
      const c = page.locator('bead-sub-cross');
      const { a, b } = await readAB(c);

      // Nothing crossed yet → kind hint with the number to cross
      await c.getByRole('button', { name: 'Proveri' }).click();
      await expect(c.locator('.feedback--retry')).toContainText('Precrtaj tačno');

      await cross(c, b);
      await expect(c.locator('.mbead--crossed')).toHaveCount(b);
      await expect(c.locator('.minuend')).toHaveAttribute(
        'aria-label',
        new RegExp(`ostalo ${a - b}`),
      );
      await c.locator(`.pal-item[data-count="${a - b}"]`).click();
      await c.getByRole('button', { name: 'Proveri' }).click();
      await expect(c.locator('.feedback--success')).toBeVisible();
      await expect(page.locator('.btn-next')).toBeVisible();
    });

    test('wrong strip gives "try again" and does not advance', async ({ page }) => {
      await page.goto(URL + '?t=6');
      const c = page.locator('bead-sub-cross');
      const { a, b } = await readAB(c);
      await cross(c, b);
      await c.locator(`.pal-item[data-count="${a - b + 1}"]`).click();
      await c.getByRole('button', { name: 'Proveri' }).click();
      await expect(c.locator('.feedback--retry')).toContainText('Pokušaj ponovo');
      await expect(page.locator('.btn-next')).toBeHidden();
    });

    test('"−" button gives a bead back; reset clears everything', async ({ page }) => {
      await page.goto(URL + '?t=2');
      const c = page.locator('bead-sub-cross');
      await cross(c, 2);
      await c.locator('[data-delta="-1"]').click();
      await expect(c.locator('.mbead--crossed')).toHaveCount(1);
      await c.getByRole('button', { name: /Pokušaj ponovo/ }).click();
      await expect(c.locator('.mbead--crossed')).toHaveCount(0);
    });

    test('Akt. 13 uses uncolored beads, Akt. 14 shows the "−" sign', async ({ page }) => {
      await page.goto(URL + '?t=1');
      await expect(page.locator('bead-sub-cross .mbead--plain').first()).toBeVisible();
      await page.goto(URL + '?t=6');
      await expect(page.locator('bead-sub-cross .op', { hasText: '−' })).toBeVisible();
    });
  });

  test.describe('bead-add-equation op="minus"', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(URL + '?t=12');
    });

    test('correct numbers and difference solve the task', async ({ page }) => {
      const c = page.locator('bead-add-equation');
      const { a, b } = await readAB(c);
      await expect(c.locator('.op').first()).toHaveText('−');
      await c.locator('[name="va"]').fill(String(a));
      await c.locator('[name="vb"]').fill(String(b));
      await c.locator('[name="vs"]').fill(String(a - b));
      await c.locator('[name="vs"]').press('Enter');
      await expect(c.locator('.feedback--success')).toContainText(`${a} − ${b} = ${a - b}`);
      await expect(page.locator('.btn-next')).toBeVisible();
    });

    test('a sum instead of a difference is not accepted', async ({ page }) => {
      const c = page.locator('bead-add-equation');
      const { a, b } = await readAB(c);
      await c.locator('[name="va"]').fill(String(a));
      await c.locator('[name="vb"]').fill(String(b));
      await c.locator('[name="vs"]').fill(String(a + b));
      await c.locator('[name="vs"]').press('Enter');
      await expect(c.locator('.feedback--retry')).toBeVisible();
      await expect(c.locator('[name="vs"]')).toBeFocused();
    });
  });
});

test('lower beads line up under the upper beads (bead under bead)', async ({ page }) => {
  for (const width of [360, 390, 768]) {
    await page.setViewportSize({ width, height: 900 });
    for (const t of [1, 6]) {
      await page.goto(`${URL}?t=${t}`);
      const offsets = await page.locator('bead-sub-cross').evaluate((host) => {
        const upper = [...host.shadowRoot.querySelectorAll('.mbead')];
        const lower = [...host.shadowRoot.querySelectorAll('.sbead')];
        return lower.map((b, i) =>
          Math.abs(b.getBoundingClientRect().left - upper[i].getBoundingClientRect().left),
        );
      });
      for (const dx of offsets) expect(dx, `t=${t} at ${width}px`).toBeLessThan(1);
    }
  }
});

test('crossing tasks fit a phone screen without scrolling (palette in 3 rows)', async ({
  page,
}) => {
  for (const [width, height] of [
    [390, 844],
    [360, 740],
  ]) {
    await page.setViewportSize({ width, height });
    for (const t of [0, 1, 6]) {
      await page.goto(`${URL}?t=${t}`);
      await expect(page.locator('bead-sub-cross .palette--3')).toBeVisible();
      const overflow = await page.evaluate(() => {
        const main = document.getElementById('main');
        return main.scrollHeight - main.clientHeight;
      });
      expect(overflow, `t=${t} at ${width}×${height}`).toBeLessThanOrEqual(0);
    }
  }
});
