import { test, expect } from '@playwright/test';

/**
 * Regression tests for shared behavior (base classes, sequencer, i18n).
 * Each test covers a bug that existed before the clean-code refactor.
 */

/** Collects uncaught page errors and console errors. */
function trackErrors(page) {
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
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

// ── Consistency checks: catch typical mistakes when adding a lesson or string ──

test('every i18n key exists in both Latin and Cyrillic', async ({ page }) => {
  await page.goto('/index.html');
  const missing = await page.evaluate(async () => {
    const { data } = await import('./scripts/i18n.js');
    const lat = Object.keys(data.lat);
    const cyr = Object.keys(data.cyr);
    return {
      onlyLat: lat.filter((k) => !cyr.includes(k)),
      onlyCyr: cyr.filter((k) => !lat.includes(k)),
    };
  });
  expect(missing).toEqual({ onlyLat: [], onlyCyr: [] });
});

test('every lesson in lessons.js opens, has its accent and no errors', async ({ page }) => {
  await page.goto('/index.html');
  const lessons = await page.evaluate(async () => (await import('./lessons/lessons.js')).lessons);
  const errors = trackErrors(page);
  for (const lesson of lessons) {
    await page.goto(`/lessons/${lesson.file}`);
    await expect(page.locator('body')).toHaveAttribute('data-accent', lesson.accent);
    await expect(page.locator('#page-title')).toHaveText(lesson.title.lat);
    await expect(page.locator('.task-card')).toBeVisible();
  }
  expect(errors).toEqual([]);
});

test('home page lists every lesson and translates', async ({ page }) => {
  await page.goto('/index.html');
  await expect(page.locator('h1')).toHaveCount(1);
  await page.getByRole('button', { name: 'Ћир' }).click();
  await expect(page.locator('h1')).toHaveText('Изабери лекцију!');
  await expect(page.locator('.skip-link')).toHaveText('Прескочи на садржај');
  await page.getByRole('button', { name: 'Lat' }).click();
});
