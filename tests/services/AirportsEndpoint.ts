import type { APIRequestContext, APIResponse } from "@playwright/test";

export class AirportsEndpoint {
  private readonly request: APIRequestContext;
  private readonly baseURL = "https://airportgap.com/api/airports";

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async getAirports(): Promise<APIResponse> {
    return await this.request.get(this.baseURL);
  }

  async calculateDistance(from: string, to: string): Promise<APIResponse> {
    return await this.request.post(`${this.baseURL}/distance`, {
      data: {
        from,
        to,
      },
    });
  }
}
