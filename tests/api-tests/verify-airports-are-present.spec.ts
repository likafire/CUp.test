import { test, expect } from "../fixtures/api.ts";
import type { APIResponse } from "@playwright/test";
import type { AirportsResponse } from "../services/types.ts";

test("Check Akureyri Airport, St. Anthony Airport, CFB Bagotville airports are present", async ({
  api,
}) => {
  // Steps
  // 1. Send GET request to /api/airports endpoint
  // 2. Check response status is 200
  // 3. Check response includes: Akureyri Airport, St. Anthony Airport, CFB Bagotville
  //
  // Expected result
  // Response includes all three specified airports

  let response: APIResponse;
  let data: AirportsResponse;

  await test.step("Send GET request to airports endpoint", async () => {
    response = await api.airportsEndpoint.getAirports();
  });

  await test.step("Check response status is 200", async () => {
    expect(response.status(), "Response status should be 200").toBe(200);
  });

  await test.step("Check response includes specified airports", async () => {
    data = await response.json();
    expect(data.data, "Response should contain data array").toBeDefined();

    const airportNames = data.data.map((airport) => airport.attributes.name);

    expect(airportNames, "Response should include Akureyri Airport").toContain(
      "Akureyri Airport"
    );
    expect(
      airportNames,
      "Response should include St. Anthony Airport"
    ).toContain("St. Anthony Airport");
    expect(airportNames, "Response should include CFB Bagotville").toContain(
      "CFB Bagotville"
    );
  });
});
