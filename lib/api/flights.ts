import { fetchLocalApi, request } from "./client";

export interface ApiFlight {
  _id: number;
  airline: string;
  logo?: string;
  flight_number: string;
  origin: string;
  destination: string;
  departure_time: string;
  arrival_time: string;
  duration: string;
  price: number | string;
  available_seats: number;
  stops?: number;
  flight_class: string;
  features?: string[];
  provider_name?: string;
  provider_slug?: "alibaba" | "mrbilit" | "jabama" | "snapptrip" | "flytoday";
  booking_url?: string;
}

export interface ApiPopularFlight {
  id?: number;
  from_city: string;
  to_city: string;
  from_code: string;
  to_code: string;
  price: string;
  image?: string;
}

export interface ApiDestination {
  id?: number;
  title: string;
  subtitle: string;
  image?: string;
  destination_code: string;
}

export interface ApiCity {
  id?: number;
  code: string;
  name: string;
  airport?: string;
  province?: string;
  country?: string;
  is_popular?: boolean;
}

export const flightsApi = {
  /** GET /api/crawl/flights — live crawl from Alibaba.ir & MrBilit.com */
  search: (
    params: {
      origin: string;
      destination: string;
      departure_date: string;
      flight_class?: string;
      passengers?: number;
      limit?: number;
    },
    signal?: AbortSignal,
  ): Promise<ApiFlight[]> => {
    const qs = new URLSearchParams({
      origin: params.origin,
      destination: params.destination,
      departure_date: params.departure_date,
      flight_class: params.flight_class ?? "economy",
      passengers: String(params.passengers ?? 1),
      limit: String(params.limit ?? 50),
    });
    return fetchLocalApi<ApiFlight[]>(
      `/api/crawl/flights?${qs}`,
      "خطا در دریافت پروازها",
      signal,
    );
  },

  /** GET /api/v1/flights/popular/routes */
  getPopular: () =>
    request<ApiPopularFlight[]>("/api/v1/flights/popular/routes"),

  /** GET /api/v1/flights/destinations/popular */
  getDestinations: () =>
    request<ApiDestination[]>("/api/v1/flights/destinations/popular"),

  /** GET /api/v1/flights/cities/all?flight_type=domestic|international|all */
  getCities: (flightType: "domestic" | "international" | "all" = "all") =>
    request<ApiCity[]>(
      `/api/v1/flights/cities/all?flight_type=${encodeURIComponent(flightType)}`,
    ),

  /** GET /api/v1/flights/cities/search?q=...&flight_type=... */
  searchCities: (
    q: string,
    flightType: "domestic" | "international" | "all" = "all",
  ) =>
    request<ApiCity[]>(
      `/api/v1/flights/cities/search?q=${encodeURIComponent(q)}&flight_type=${encodeURIComponent(flightType)}`,
    ),
};
