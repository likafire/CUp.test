import { test as setup } from "@playwright/test";
import { LoginPage } from "./pages/LoginPage.ts";
import { userCredentials } from "./config/user-credentials.ts";

const authFile = "tests/.auth/standard-user.json";

setup("authenticate", async ({ page }) => {
  const loginPage = new LoginPage(page);

  await page.goto("/");
  await loginPage.login(
    userCredentials.standardUser.username,
    userCredentials.standardUser.password
  );

  // Wait for navigation to inventory page
  await page.waitForURL("**/inventory.html");

  // Save authenticated state
  await page.context().storageState({ path: authFile });
});
