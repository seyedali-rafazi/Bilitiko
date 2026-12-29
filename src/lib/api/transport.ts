import { fetchLocalApi, request } from "./client";

export interface ApiTransportTrip {
  _id: number;
  transport_type: "bus" | "train";
  company: string;
  logo?: string;
  trip_number: string;
  origin: string;
  destination: string;
  departure_time: string;
  arrival_time: string;
  duration: string;
  price: number | string;
  available_seats: number;
  features?: string[];
  provider_name?: string;
  provider_slug?: "alibaba" | "mrbilit" | "jabama" | "snapptrip" | "flytoday";
  booking_url?: string;
}

export interface ApiTransportCity {
  code?: string;
  name: string;
  airport?: string;
  province?: string;
  is_popular?: boolean;
}

export const transportApi = {
  /** GET /api/crawl/transport — live crawl from Alibaba.ir & SnappTrip (bus & train) */
  search: (
    params: {
      transport_type: "bus" | "train";
      origin: string;
      destination: string;
      departure_date: string;
      passengers?: number;
      limit?: number;
    },
    signal?: AbortSignal,
  ): Promise<ApiTransportTrip[]> => {
    const qs = new URLSearchParams({
      transport_type: params.transport_type,
      origin: params.origin,
      destination: params.destination,
      departure_date: params.departure_date,
      passengers: String(params.passengers ?? 1),
      limit: String(params.limit ?? 40),
    });
    return fetchLocalApi<ApiTransportTrip[]>(
      `/api/crawl/transport?${qs}`,
      "خطا در دریافت بلیط‌ها",
      signal,
    );
  },

  /** GET /api/v1/transport/cities/all?transport_type=bus */
  getCities: (transport_type?: "bus" | "train") => {
    const qs = transport_type ? `?transport_type=${transport_type}` : "";
    return request<ApiTransportCity[]>(`/api/v1/transport/cities/all${qs}`);
  },

  /** GET /api/v1/transport/cities/search?q=تهران&transport_type=bus */
  searchCities: (q: string, transport_type?: "bus" | "train") => {
    const qs = new URLSearchParams({ q });
    if (transport_type) qs.set("transport_type", transport_type);
    return request<ApiTransportCity[]>(`/api/v1/transport/cities/search?${qs}`);
  },
};
