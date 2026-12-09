import { test, expect } from '@playwright/test';

/**
 * Regression tests for shared behavior (base classes, sequencer, i18n).
 * Each test covers a bug that existed before the clean-code refactor.
 */

/** Collects uncaught page errors and console errors. */
function trackErrors(page) {
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
  return errors;
}

test('feedback message follows the Latin/Cyrillic toggle', async ({ page }) => {
  await page.goto('/lessons/lesson-003.html?t=0');
  const component = page.locator('bead-add-input');
  const a = parseInt(await component.getAttribute('a'), 10);
  const b = parseInt(await component.getAttribute('b'), 10);

  await component.locator('input').fill(String(a + b));
  await component.locator('input').press('Enter');
  await expect(component.locator('.feedback')).toContainText('Tačno');

  await page.getByRole('button', { name: 'Ћир' }).click();
  await expect(component.locator('.feedback')).toContainText('Тачно');
  // reset script for other tests sharing storage
  await page.getByRole('button', { name: 'Lat' }).click();
});

test('page and document title come from lessons.js in both scripts', async ({ page }) => {
  await page.goto('/lessons/lesson-002.html');
  await expect(page).toHaveTitle('Lekcija 2 – Brojevi do 19');
  await page.getByRole('button', { name: 'Ћир' }).click();
  await expect(page).toHaveTitle('Лекција 2 – Бројеви до 19');
  await expect(page.locator('#page-title')).toHaveText('Бројеви до 19');
  await page.getByRole('button', { name: 'Lat' }).click();
});

test('invalid ?t= parameter falls back to the first task', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/lessons/lesson-001.html?t=abc');
  await expect(page.locator('#counter')).toHaveText('1 / 20');
  expect(errors).toEqual([]);
});

test('bead-add-build: tapping a strip throws no errors', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/lessons/lesson-003.html?t=13');
  await page.locator('bead-add-build [data-count="1"]').click();
  await expect(page.locator('bead-add-build .feedback--retry')).toBeVisible();
  expect(errors).toEqual([]);
});

test('bead-add-build: a strip can be placed with the keyboard', async ({ page }) => {
  await page.goto('/lessons/lesson-003.html?t=13');
  const component = page.locator('bead-add-build');
  const a = parseInt(await component.getAttribute('a'), 10);
  const b = parseInt(await component.getAttribute('b'), 10);

  await component.locator(`[data-count="${a + b}"]`).focus();
  await page.keyboard.press('Enter');
  await expect(component.locator('.feedback--success')).toBeVisible();
});

test('bead-match: items are real buttons (keyboard works without extra code)', async ({ page }) => {
  await page.goto('/lessons/lesson-002.html');
  const match = page.locator('bead-match').first();
  const count = JSON.parse(await match.getAttribute('pairs'))[0];

  await match.locator(`button[data-side="left"][data-count="${count}"]`).focus();
  await page.keyboard.press('Enter');
  await match.locator(`button[data-side="right"][data-count="${count}"]`).focus();
  await page.keyboard.press('Space');
  await expect(match.locator(`.item--matched[data-count="${count}"]`)).toBeVisible();
});
