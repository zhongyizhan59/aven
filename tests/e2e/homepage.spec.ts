import { expect, test } from "@playwright/test";

test("homepage renders key brand sections", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: "Aven" })).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "A quieter standard for clean living." }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: "Designed to disappear into the rhythm of home.",
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Bring quiet precision home." }),
  ).toBeVisible();
});
