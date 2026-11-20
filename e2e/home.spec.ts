import { test, expect } from "@playwright/test";

test("home page loads and shows gym cards", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByText("Climb Where?")).toBeVisible();
  await expect(page.getByText("Fit Bloc")).toBeVisible();
  await expect(page.getByText("Boulder+")).toBeVisible();
});
