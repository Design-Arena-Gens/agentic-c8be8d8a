import { test, expect } from "@playwright/test";

test.describe("Merchant Center Doctor", () => {
  test("exibe headline principal", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", {
        name: "Diagnóstico instantâneo para remover deturpações do seu e-commerce"
      })
    ).toBeVisible();
  });
});
