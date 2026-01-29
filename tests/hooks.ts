import { test as base } from "@playwright/test";

export const test = base.extend({});

test.afterEach(async ({ page }, testInfo) => {
  if (testInfo.status !== testInfo.expectedStatus) {
    await page.screenshot({
      path: `reports/screenshots/${testInfo.title}-${Date.now()}.png`,
      fullPage: true
    });
  }
});
