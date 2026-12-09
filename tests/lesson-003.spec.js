import { test, expect } from '@playwright/test';

const URL = '/lessons/lesson-003.html';

test.describe('lesson-003 – Značenje sabiranja', () => {
  test('page loads without console errors', async ({ page }) => {
    const errors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(err.message));
    await page.goto(URL);
    await page.waitForLoadState('networkidle');
    expect(errors).toEqual([]);
    await expect(page).toHaveTitle(/Značenje sabiranja/);
  });

  test.describe('bead-add-input', () => {
    // Use ?t=0 — first task (always a bead-add-input from Aktivnost 6)
    test.beforeEach(async ({ page }) => {
      await page.goto(URL + '?t=0');
    });

    test('correct sum shows success feedback and Sledeći button', async ({ page }) => {
      const component = page.locator('bead-add-input');
      // Read the addends from the component attributes (set by task sequencer)
      const a = parseInt(await component.getAttribute('a'), 10);
      const b = parseInt(await component.getAttribute('b'), 10);
      const sum = a + b;

      await component.locator('input').fill(String(sum));
      await component.getByRole('button', { name: 'Proveri' }).click();

      await expect(component.locator('.feedback--success')).toBeVisible();
      await expect(component.locator('.feedback')).toContainText('Tačno');
      await expect(page.locator('.btn-next')).not.toHaveAttribute('hidden');
    });

    test('wrong sum shows retry feedback and does not advance', async ({ page }) => {
      const component = page.locator('bead-add-input');
      const a = parseInt(await component.getAttribute('a'), 10);
      const b = parseInt(await component.getAttribute('b'), 10);
      const wrongAnswer = a + b + 1 > 19 ? a + b - 1 : a + b + 1;

      await component.locator('input').fill(String(wrongAnswer));
      await component.getByRole('button', { name: 'Proveri' }).click();

      await expect(component.locator('.feedback--retry')).toBeVisible();
      await expect(page.locator('.btn-next')).toHaveAttribute('hidden');
    });

    test('Enter key submits the answer', async ({ page }) => {
      const component = page.locator('bead-add-input');
      const a = parseInt(await component.getAttribute('a'), 10);
      const b = parseInt(await component.getAttribute('b'), 10);

      await component.locator('input').fill(String(a + b));
      await component.locator('input').press('Enter');

      await expect(component.locator('.feedback--success')).toBeVisible();
    });

    test('Sledeći button advances to next task', async ({ page }) => {
      const component = page.locator('bead-add-input');
      const a = parseInt(await component.getAttribute('a'), 10);
      const b = parseInt(await component.getAttribute('b'), 10);

      await component.locator('input').fill(String(a + b));
      await component.getByRole('button', { name: 'Proveri' }).click();
      await page.locator('.btn-next').click();

      // After advancing, a new bead-add-input should be rendered
      await expect(page.locator('bead-add-input')).toBeVisible();
      // And the counter should show task 2
      await expect(page.locator('#counter')).toContainText('2 /');
    });

    test('empty input shows helpful message', async ({ page }) => {
      const component = page.locator('bead-add-input');
      await component.getByRole('button', { name: 'Proveri' }).click();
      await expect(component.locator('.feedback--retry')).toBeVisible();
    });
  });

  test.describe('bead-add-build', () => {
    // Task index 13 — first bead-add-build task
    test.beforeEach(async ({ page }) => {
      await page.goto(URL + '?t=13');
    });

    test('tapping the correct strip shows success and Sledeći button', async ({ page }) => {
      const component = page.locator('bead-add-build');
      const a = parseInt(await component.getAttribute('a'), 10);
      const b = parseInt(await component.getAttribute('b'), 10);
      const sum = a + b;

      await component.locator(`[data-count="${sum}"]`).click();

      await expect(component.locator('.feedback--success')).toBeVisible();
      await expect(page.locator('.btn-next')).not.toHaveAttribute('hidden');
    });

    test('tapping a wrong strip shows retry and does not advance', async ({ page }) => {
      const component = page.locator('bead-add-build');
      const a = parseInt(await component.getAttribute('a'), 10);
      const b = parseInt(await component.getAttribute('b'), 10);
      const wrong = a + b - 1 || 1;

      await component.locator(`[data-count="${wrong}"]`).click();

      await expect(component.locator('.feedback--retry')).toBeVisible();
      await expect(page.locator('.btn-next')).toHaveAttribute('hidden');
    });
  });

  test.describe('bead-add-equation', () => {
    // Task index 17 — first bead-add-equation task
    test.beforeEach(async ({ page }) => {
      await page.goto(URL + '?t=17');
    });

    test('correct equation shows success and Sledeći button', async ({ page }) => {
      const component = page.locator('bead-add-equation');
      const a = parseInt(await component.getAttribute('a'), 10);
      const b = parseInt(await component.getAttribute('b'), 10);

      await component.locator('[name="va"]').fill(String(a));
      await component.locator('[name="vb"]').fill(String(b));
      await component.locator('[name="vs"]').fill(String(a + b));
      await component.getByRole('button', { name: /Proveri|Провери/ }).click();

      await expect(component.locator('.feedback--success')).toBeVisible();
      await expect(page.locator('.btn-next')).not.toHaveAttribute('hidden');
    });

    test('wrong sum shows retry and keeps input values', async ({ page }) => {
      const component = page.locator('bead-add-equation');
      const a = parseInt(await component.getAttribute('a'), 10);
      const b = parseInt(await component.getAttribute('b'), 10);

      await component.locator('[name="va"]').fill(String(a));
      await component.locator('[name="vb"]').fill(String(b));
      await component.locator('[name="vs"]').fill(String(a + b + 1 > 19 ? a + b - 1 : a + b + 1));
      await component.getByRole('button', { name: /Proveri|Провери/ }).click();

      await expect(component.locator('.feedback--retry')).toBeVisible();
      await expect(page.locator('.btn-next')).toHaveAttribute('hidden');
      // Input values should be preserved on retry
      await expect(component.locator('[name="va"]')).toHaveValue(String(a));
    });

    test('Enter key submits the equation', async ({ page }) => {
      const component = page.locator('bead-add-equation');
      const a = parseInt(await component.getAttribute('a'), 10);
      const b = parseInt(await component.getAttribute('b'), 10);

      await component.locator('[name="va"]').fill(String(a));
      await component.locator('[name="vb"]').fill(String(b));
      await component.locator('[name="vs"]').fill(String(a + b));
      await component.locator('[name="vs"]').press('Enter');

      await expect(component.locator('.feedback--success')).toBeVisible();
    });
  });

  test('tablet screenshot 768×1024', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto(URL + '?t=0');
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveScreenshot('lesson-003-tablet.png', { fullPage: false });
  });

  test('phone screenshot 390×844', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(URL + '?t=0');
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveScreenshot('lesson-003-phone.png', { fullPage: false });
  });
});
