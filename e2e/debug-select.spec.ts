import { test } from "@playwright/test";

test("check body children when Select opens", async ({ page }) => {
  await page.goto("/");

  // Count body children BEFORE
  const before = await page.evaluate(() => {
    const body = document.body;
    return {
      childCount: body.children.length,
      children: Array.from(body.children).map((el) => ({
        tag: el.tagName,
        id: el.id,
        class: el.className,
        width: el.clientWidth,
      })),
      bodyWidth: body.clientWidth,
    };
  });
  console.log("BEFORE:", JSON.stringify(before, null, 2));

  // Open Select
  await page.locator('[data-slot="select-trigger"]').first().click();
  await page.waitForTimeout(500);

  // Count body children AFTER
  const after = await page.evaluate(() => {
    const body = document.body;
    return {
      childCount: body.children.length,
      children: Array.from(body.children).map((el) => ({
        tag: el.tagName,
        id: el.id,
        class: el.className,
        width: el.clientWidth,
      })),
      bodyWidth: body.clientWidth,
    };
  });
  console.log("AFTER:", JSON.stringify(after, null, 2));
});
