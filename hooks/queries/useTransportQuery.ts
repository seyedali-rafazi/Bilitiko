import { useMemo } from 'react';
import { useQueries, useQuery } from '@tanstack/react-query';
import { transportApi } from '@/lib/api';
import { apiTripToTransportTrip } from '@/lib/api-transforms';
import {
  buildDateStripDates,
  createConcurrencyLimiter,
  sortDatesByProximity,
  type DatePriceItem,
} from '@/lib/date-pricing';

const runWithConcurrencyLimit = createConcurrencyLimiter(3);

export const transportQueryKeys = {
  search: (params: {
    transport_type: 'bus' | 'train';
    origin: string;
    destination: string;
    departureDate: string;
    passengers?: number;
  }) => ['transport', 'search', params] as const,
  cities: (transport_type?: 'bus' | 'train') => ['transport', 'cities', transport_type] as const,
};

export function useTransportSearch(params: {
  transport_type: 'bus' | 'train';
  origin: string | null;
  destination: string | null;
  departureDate: string | null;
  passengers?: number;
}) {
  const enabled = Boolean(params.origin && params.destination && params.departureDate);
  const passengers = params.passengers ?? 1;

  return useQuery({
    queryKey: transportQueryKeys.search({
      transport_type: params.transport_type,
      origin: params.origin ?? '',
      destination: params.destination ?? '',
      departureDate: params.departureDate ?? '',
      passengers,
    }),
    queryFn: ({ signal }) =>
      transportApi
        .search(
          {
            transport_type: params.transport_type,
            origin: params.origin!,
            destination: params.destination!,
            departure_date: params.departureDate!,
            passengers,
          },
          signal,
        )
        .then((res) => res.map(apiTripToTransportTrip)),
    enabled,
    staleTime: 3 * 60 * 1000,
  });
}

export function useTransportDatePrices(params: {
  transport_type: 'bus' | 'train';
  origin: string | null;
  destination: string | null;
  centerDate: string | null;
  passengers?: number;
  enabled?: boolean;
}): DatePriceItem[] {
  const passengers = params.passengers ?? 1;
  const hasRoute = Boolean(params.origin && params.destination && params.centerDate);
  const allowBackground = Boolean(hasRoute && (params.enabled ?? true));

  const dates = useMemo(
    () => buildDateStripDates(params.centerDate),
    [params.centerDate],
  );

  const orderedDates = useMemo(
    () => sortDatesByProximity(dates, params.centerDate),
    [dates, params.centerDate],
  );

  const results = useQueries({
    queries: orderedDates.map((date) => {
      const isCenter = date === params.centerDate;
      return {
        queryKey: transportQueryKeys.search({
          transport_type: params.transport_type,
          origin: params.origin ?? '',
          destination: params.destination ?? '',
          departureDate: date,
          passengers,
        }),
        queryFn: ({ signal }: { signal?: AbortSignal }) => {
          const doFetch = () =>
            transportApi
              .search(
                {
                  transport_type: params.transport_type,
                  origin: params.origin!,
                  destination: params.destination!,
                  departure_date: date,
                  passengers,
                },
                signal,
              )
              .then((res) => res.map(apiTripToTransportTrip));
          return isCenter ? doFetch() : runWithConcurrencyLimit(doFetch, signal);
        },
        enabled: isCenter ? hasRoute : allowBackground,
        staleTime: 3 * 60 * 1000,
        retry: 0,
      };
    }),
  });

  return useMemo(() => {
    const byDate = new Map<string, { price: number | null; isLoading: boolean }>();
    orderedDates.forEach((date, idx) => {
      const q = results[idx];
      const isCenter = date === params.centerDate;
      const isWaiting = !isCenter && !allowBackground && q.data === undefined;
      const isLoading =
        isWaiting ||
        (q.fetchStatus === 'fetching' && q.data === undefined) ||
        (q.isPending && (isCenter ? hasRoute : allowBackground));
      let price: number | null = null;
      if (q.data && q.data.length > 0) {
        price = Math.min(...q.data.map((t) => t.price));
      }
      byDate.set(date, { price, isLoading });
    });

    return dates.map((date) => {
      const entry = byDate.get(date);
      return {
        date,
        price: entry?.price ?? null,
        isLoading: entry?.isLoading ?? false,
        isCenter: date === params.centerDate,
      };
    });
  }, [dates, orderedDates, results, params.centerDate, allowBackground, hasRoute]);
}

export function useTransportCities(transport_type?: 'bus' | 'train') {
  return useQuery({
    queryKey: transportQueryKeys.cities(transport_type),
    queryFn: () => transportApi.getCities(transport_type),
    staleTime: 10 * 60 * 1000,
  });
}
