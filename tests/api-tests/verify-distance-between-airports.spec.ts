import { test, expect } from "../fixtures/api.ts";
import type { APIResponse } from "@playwright/test";
import type { DistanceResponse } from "../services/types.ts";

test("Check distance between KIX and NRT is greater than 400 km", async ({
  api,
}) => {
  // Steps
  // 1. Send POST request to /api/airports/distance with KIX and NRT
  // 2. Check response status is 200
  // 3. Check calculated distance is greater than 400 km
  //
  // Expected result
  // Distance between KIX and NRT is greater than 400 km

  let response: APIResponse;
  let data: DistanceResponse;

  await test.step("Send POST request to calculate distance between KIX and NRT", async () => {
    response = await api.airportsEndpoint.calculateDistance("KIX", "NRT");
  });

  await test.step("Check response status is 200", async () => {
    expect(response.status(), "Response status should be 200").toBe(200);
  });

  await test.step("Check calculated distance is greater than 400 km", async () => {
    data = await response.json();
    expect(data.data, "Response should contain data").toBeDefined();
    expect(
      data.data.attributes,
      "Response should contain attributes"
    ).toBeDefined();
    expect(
      data.data.attributes.kilometers,
      "Distance should be greater than 400 km"
    ).toBeGreaterThan(400);
  });
});
