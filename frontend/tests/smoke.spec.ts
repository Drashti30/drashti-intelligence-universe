import { test, expect } from "@playwright/test";

test("Intelligence Universe homepage loads", async ({ page }) => {
  await page.goto("http://localhost:3000/");

  await expect(
    page.locator("#main-content")
  ).toBeVisible();
});