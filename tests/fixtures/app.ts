import { test as base } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage.ts";
import { InventoryPage } from "../pages/InventoryPage.ts";

type AppFixtures = {
  app: {
    loginPage: LoginPage;
    inventoryPage: InventoryPage;
  };
};

export const test = base.extend<AppFixtures>({
  app: async ({ page }, use) => {
    const app = {
      loginPage: new LoginPage(page),
      inventoryPage: new InventoryPage(page),
    };

    await use(app);
  },
});

export { expect } from "@playwright/test";
