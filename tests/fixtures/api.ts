import { test as base } from "@playwright/test";
import { AirportsEndpoint } from "../services/AirportsEndpoint.ts";

type ApiFixtures = {
  api: {
    airportsEndpoint: AirportsEndpoint;
  };
};

export const test = base.extend<ApiFixtures>({
  api: async ({ request }, use) => {
    const api = {
      airportsEndpoint: new AirportsEndpoint(request),
    };

    await use(api);
  },
});

export { expect } from "@playwright/test";
