import { test } from '@playwright/test';
const vps = { phone:[390,844], p360:[360,740], tablet:[768,1024], land:[1024,768], desk:[1440,900] };
for (const [n,[w,h]] of Object.entries(vps)) for (const t of [0,1,11]) test(n+t, async ({ page }) => {
  await page.setViewportSize({ width: w, height: h });
  await page.goto('/lessons/lesson-004.html?t='+t); await page.waitForTimeout(1500);
  await page.screenshot({ path: 'C:/Users/kdjor/AppData/Local/Temp/claude/e4e6d5c46f78bb1d/cb680782-683b-4f20-80f1-84073e2f10da/scratchpad/l4-'+n+'-t'+t+'.png' });
});
test('anim', async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.goto('/lessons/lesson-004.html?t=3'); await page.waitForTimeout(1500);
  await page.locator('strip-board-table input[data-row="5"]').focus();
  await page.waitForTimeout(700);
  await page.locator('strip-board-table').screenshot({ path: 'C:/Users/kdjor/AppData/Local/Temp/claude/e4e6d5c46f78bb1d/cb680782-683b-4f20-80f1-84073e2f10da/scratchpad/l4-anim-mid.png' });
  await page.waitForTimeout(1000);
  await page.locator('strip-board-table').screenshot({ path: 'C:/Users/kdjor/AppData/Local/Temp/claude/e4e6d5c46f78bb1d/cb680782-683b-4f20-80f1-84073e2f10da/scratchpad/l4-anim-end.png' });
});
