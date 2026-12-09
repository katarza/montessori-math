import { test, expect } from '@playwright/test';

const URL = '/lessons/lesson-004.html';
// Task indexes: 0–2 strip-board-build (Akt 9), 3–11 strip-board-table (tables 1–9)

/** Clicks a strip stepper button `times` times. */
async function step(component, strip, delta, times) {
  const btn = component.locator(`[data-strip="${strip}"][data-delta="${delta}"]`);
  for (let i = 0; i < times; i++) await btn.click();
}

test.describe('lesson-004 – Tabele sabiranja', () => {
  test('page loads without console errors and has 12 tasks', async ({ page }) => {
    const errors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(err.message));
    await page.goto(URL);
    await expect(page).toHaveTitle('Lekcija 4 – Tabele sabiranja');
    await expect(page.locator('#counter')).toHaveText('1 / 12');
    expect(errors).toEqual([]);
  });

  test.describe('strip-board-build', () => {
    test('worked example 6 + 5: strips are preset, correct sum solves', async ({ page }) => {
      await page.goto(URL + '?t=0');
      const c = page.locator('strip-board-build');
      await expect(c.locator('strip-board')).toHaveAttribute('blue', '6');
      await expect(c.locator('strip-board')).toHaveAttribute('red', '5');
      await c.locator('input').fill('11');
      await c.locator('input').press('Enter');
      await expect(c.locator('.feedback--success')).toContainText('6 + 5 = 11');
      await expect(page.locator('.btn-next')).toBeVisible();
      await expect(c.locator('strip-board')).toHaveAttribute('highlight', '');
    });

    test('child builds the strips with + buttons, then writes the sum', async ({ page }) => {
      await page.goto(URL + '?t=1');
      const c = page.locator('strip-board-build');
      const a = parseInt(await c.getAttribute('a'), 10);
      const b = parseInt(await c.getAttribute('b'), 10);

      // Sum without strips → hint about the blue strip
      await c.locator('input').fill(String(a + b));
      await c.getByRole('button', { name: 'Proveri' }).click();
      await expect(c.locator('.feedback--retry')).toContainText(
        `Plava traka treba da bude duga ${a}`,
      );

      await step(c, 'blue', 1, a);
      await step(c, 'red', 1, b);
      await expect(c.locator('strip-board')).toHaveAttribute('red', String(b));
      await c.getByRole('button', { name: 'Proveri' }).click();
      await expect(c.locator('.feedback--success')).toBeVisible();
      await expect(page.locator('.btn-next')).toBeVisible();
    });

    test('wrong red strip gives a kind hint and does not advance', async ({ page }) => {
      await page.goto(URL + '?t=2');
      const c = page.locator('strip-board-build');
      const a = parseInt(await c.getAttribute('a'), 10);
      const b = parseInt(await c.getAttribute('b'), 10);
      await step(c, 'blue', 1, a);
      await step(c, 'red', 1, b + 1);
      await c.locator('input').fill(String(a + b));
      await c.getByRole('button', { name: 'Proveri' }).click();
      await expect(c.locator('.feedback--retry')).toContainText(
        `Crvena traka treba da bude duga ${b}`,
      );
      await expect(page.locator('.btn-next')).toBeHidden();
      // typed sum survives the re-render
      await expect(c.locator('input')).toHaveValue(String(a + b));
    });

    test('reset clears the strips', async ({ page }) => {
      await page.goto(URL + '?t=1');
      const c = page.locator('strip-board-build');
      await step(c, 'blue', 1, 2);
      await c.getByRole('button', { name: /Pokušaj ponovo/ }).click();
      await expect(c.locator('strip-board')).toHaveAttribute('blue', '0');
    });
  });

  test.describe('strip-board-table', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(URL + '?t=3');
    });

    test('focusing a row shows its strips on the board', async ({ page }) => {
      const c = page.locator('strip-board-table');
      const order = (await c.getAttribute('order')).split(',');
      await c.locator('input[data-row="4"]').focus();
      await expect(c.locator('strip-board')).toHaveAttribute('red', order[4]);
    });

    test('wrong rows turn orange and keep their value, correct rows lock', async ({ page }) => {
      const c = page.locator('strip-board-table');
      const a = parseInt(await c.getAttribute('a'), 10);
      const order = (await c.getAttribute('order')).split(',').map(Number);
      await c.locator('input[data-row="0"]').fill(String(a + order[0]));
      await c.locator('input[data-row="1"]').fill(String(a + order[1] + 1));
      await c.locator('input[data-row="1"]').press('Enter');

      await expect(c.locator('.row--correct input[data-row="0"]')).toBeDisabled();
      await expect(c.locator('.row--retry input[data-row="1"]')).toHaveValue(
        String(a + order[1] + 1),
      );
      await expect(c.locator('.feedback--retry')).toBeVisible();
      await expect(page.locator('.btn-next')).toBeHidden();
    });

    test('all correct rows solve the table', async ({ page }) => {
      const c = page.locator('strip-board-table');
      const a = parseInt(await c.getAttribute('a'), 10);
      const order = (await c.getAttribute('order')).split(',').map(Number);
      for (let i = 0; i < order.length; i++) {
        await c.locator(`input[data-row="${i}"]`).fill(String(a + order[i]));
      }
      await c.getByRole('button', { name: 'Proveri' }).click();
      await expect(c.locator('.feedback--success')).toContainText(`Tabela sabiranja sa ${a}`);
      await expect(page.locator('.btn-next')).toBeVisible();
    });

    test('feedback follows the Cyrillic toggle', async ({ page }) => {
      const c = page.locator('strip-board-table');
      await c.getByRole('button', { name: 'Proveri' }).click();
      await page.getByRole('button', { name: 'Ћир' }).click();
      await expect(c.locator('.feedback')).toContainText('Упиши број');
      await page.getByRole('button', { name: 'Lat' }).click();
    });
  });
});
