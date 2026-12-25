import { test, expect } from "@playwright/test";

test("Intelligence Universe homepage loads", async ({ page }) => {
  const response = await page.goto("/");

  expect(response?.status()).toBe(200);

  await expect(
    page.locator("#main-content")
  ).toBeVisible();

  await expect(
    page.locator("h1").first()
  ).toBeVisible();

  await expect(page).toHaveTitle(
    /Drashti Mehta/
  );
});