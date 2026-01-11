import { test, expect } from "../fixtures/app.ts";

test("Check adding first item to cart", async ({ app }) => {
  // Preconditions
  // 1. User is logged in as standard user (handled by setup)
  //
  // Steps
  // 1. Check inventory page is opened
  // 2. Add first item to cart
  // 3. Check cart badge is displayed and displays count "1"
  //
  // Expected result
  // Cart badge is displayed and shows count "1"

  await test.step("Check inventory page is opened", async () => {
    await app.inventoryPage.openInventoryPage();
    await app.inventoryPage.waitForPageLoad();
    await expect(
      app.inventoryPage.getPageHeader(),
      "Page header should be visible"
    ).toBeVisible();
  });

  await test.step("Add first item to cart", async () => {
    await app.inventoryPage.addItemToCart(0);
  });

  await test.step("Check cart badge displays 1", async () => {
    const cartBadge = app.inventoryPage.getCartBadge();
    await expect(cartBadge, "Cart badge should be displayed").toBeVisible();

    await expect(
      cartBadge,
      "Cart badge should have item count of 1"
    ).toHaveText("1");
  });
});
