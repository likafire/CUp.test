import { test, expect } from "../fixtures/api.ts";
import type { APIResponse } from "@playwright/test";
import type { AirportsResponse } from "../services/types.ts";

test("Check total airport count is 30", async ({ api }) => {
  // Steps
  // 1. Send GET request to /api/airports endpoint
  // 2. Check response status is 200
  // 3. Check response contains exactly 30 airports
  //
  // Expected result
  // Response contains exactly 30 airports

  let response: APIResponse;
  let data: AirportsResponse;

  await test.step("Send GET request to airports endpoint", async () => {
    response = await api.airportsEndpoint.getAirports();
  });

  await test.step("Check response status is 200", async () => {
    expect(response.status(), "Response status should be 200").toBe(200);
  });

  await test.step("Check response contains exactly 30 airports", async () => {
    data = await response.json();
    expect(data.data, "Response should contain data array").toBeDefined();
    expect(
      data.data,
      "Response should contain exactly 30 airports"
    ).toHaveLength(30);
  });
});
