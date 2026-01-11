export interface AirportAttributes {
  name: string;
  city: string;
  country: string;
  iata: string;
  icao: string;
  latitude: string;
  longitude: string;
}

export interface Airport {
  id: string;
  type: string;
  attributes: AirportAttributes;
}

export interface AirportsResponse {
  data: Airport[];
}

export interface DistanceAttributes {
  kilometers: number;
  miles: number;
  nautical_miles: number;
}

export interface DistanceResponse {
  data: {
    id: string;
    type: string;
    attributes: DistanceAttributes;
  };
}
