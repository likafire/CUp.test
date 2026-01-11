import { test, expect } from "../fixtures/app.ts";

test("Check total inventory items count is 6", async ({ app }) => {
  // Preconditions
  // 1. User is logged in as standard user (handled by setup)
  //
  // Steps
  // 1. Check inventory page is opened
  // 2. Check total items count is 6
  //
  // Expected result
  // Total items count equals 6

  await test.step("Check inventory page is opened", async () => {
    await app.inventoryPage.openInventoryPage();
    await app.inventoryPage.waitForPageLoad();
    await expect(
      app.inventoryPage.getPageHeader(),
      "Page header should be visible"
    ).toBeVisible();
  });

  await test.step("Check total items count is 6", async () => {
    const itemsCount = await app.inventoryPage.getItemsCount();
    expect(itemsCount, "Inventory items count should be 6").toBe(6);
  });
});
