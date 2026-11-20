import { test, expect } from "@playwright/test";

test("home page visual snapshot", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");

  await expect(page).toHaveScreenshot("home-page.png", {
    fullPage: true,
    maxDiffPixelRatio: 0.01,
  });
});
