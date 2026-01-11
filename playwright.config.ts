import { defineConfig } from "@playwright/test";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { dirname, resolve } from "path";

// Load environment variables from .env file
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: resolve(__dirname, ".env") });

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  ...(process.env.CI ? { workers: 1 } : {}),
  reporter: "html",
  use: {
    baseURL: "https://www.saucedemo.com",
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },
  projects: [
    {
      name: "setup",
      testMatch: /\.setup\.ts$/,
    },
    {
      name: "ui-tests",
      testMatch: /ui-tests\/.*\.spec\.ts$/,
      use: {
        storageState: "tests/.auth/standard-user.json",
      },
      dependencies: ["setup"],
    },
    {
      name: "api-tests",
      testMatch: /api-tests\/.*\.spec\.ts$/,
    },
  ],
});
