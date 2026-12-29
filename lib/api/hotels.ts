import type { CrawledStay } from "../crawler/providers";
import { fetchLocalApi } from "./client";

export interface PaginatedStaysResponse {
  items: CrawledStay[];
  page: number;
  hasMore: boolean;
}

export const staysApi = {
  /** GET /api/crawl/stays — paginated live crawl from Jabama & SnappTrip */
  searchPaginated: (
    params: {
      city: string;
      page: number;
      limit?: number;
      guests?: number;
      checkIn?: string | null;
      checkOut?: string | null;
    },
    signal?: AbortSignal,
  ): Promise<PaginatedStaysResponse> => {
    const qs = new URLSearchParams({
      city: params.city,
      limit: String(params.limit ?? 20),
      page: String(params.page),
      guests: String(params.guests ?? 2),
      paginated: "1",
    });
    if (params.checkIn) qs.set("checkIn", params.checkIn);
    if (params.checkOut) qs.set("checkOut", params.checkOut);
    return fetchLocalApi<PaginatedStaysResponse>(
      `/api/crawl/stays?${qs.toString()}`,
      "خطا در دریافت اطلاعات زنده هتل‌ها",
      signal,
    );
  },
};
