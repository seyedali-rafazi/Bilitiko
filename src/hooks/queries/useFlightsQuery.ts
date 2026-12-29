import { useMemo } from 'react';
import { useQueries, useQuery } from '@tanstack/react-query';
import { flightsApi } from '@/lib/api';
import { apiFightToFlight } from '@/lib/api-transforms';
import {
  buildDateStripDates,
  createConcurrencyLimiter,
  sortDatesByProximity,
  type DatePriceItem,
} from '@/lib/date-pricing';

const runWithConcurrencyLimit = createConcurrencyLimiter(3);

export const flightQueryKeys = {
  search: (params: {
    origin: string;
    destination: string;
    departureDate: string;
    flightClass: string;
    passengers?: number;
  }) => ['flights', 'search', params] as const,
  popular: () => ['flights', 'popular'] as const,
  destinations: () => ['flights', 'destinations'] as const,
  cities: () => ['flights', 'cities'] as const,
};

export function useFlightSearch(params: {
  origin: string | null;
  destination: string | null;
  departureDate: string | null;
  flightClass?: string | null;
  passengers?: number;
}) {
  const enabled = Boolean(params.origin && params.destination && params.departureDate);
  const passengers = params.passengers ?? 1;
  const flightClass = params.flightClass ?? 'economy';

  return useQuery({
    queryKey: flightQueryKeys.search({
      origin: params.origin ?? '',
      destination: params.destination ?? '',
      departureDate: params.departureDate ?? '',
      flightClass,
      passengers,
    }),
    queryFn: ({ signal }) =>
      flightsApi
        .search(
          {
            origin: params.origin!,
            destination: params.destination!,
            departure_date: params.departureDate!,
            flight_class: flightClass,
            passengers,
          },
          signal,
        )
        .then((res) => res.map(apiFightToFlight)),
    enabled,
    staleTime: 3 * 60 * 1000,
  });
}

export function useFlightDatePrices(params: {
  origin: string | null;
  destination: string | null;
  centerDate: string | null;
  flightClass?: string | null;
  passengers?: number;
  enabled?: boolean;
}): DatePriceItem[] {
  const passengers = params.passengers ?? 1;
  const flightClass = params.flightClass ?? 'economy';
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
        queryKey: flightQueryKeys.search({
          origin: params.origin ?? '',
          destination: params.destination ?? '',
          departureDate: date,
          flightClass,
          passengers,
        }),
        queryFn: ({ signal }: { signal?: AbortSignal }) => {
          const doFetch = () =>
            flightsApi
              .search(
                {
                  origin: params.origin!,
                  destination: params.destination!,
                  departure_date: date,
                  flight_class: flightClass,
                  passengers,
                },
                signal,
              )
              .then((res) => res.map(apiFightToFlight));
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
        price = Math.min(...q.data.map((f) => f.price));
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

export function usePopularFlights() {
  return useQuery({
    queryKey: flightQueryKeys.popular(),
    queryFn: () => flightsApi.getPopular(),
  });
}

export function usePopularDestinations() {
  return useQuery({
    queryKey: flightQueryKeys.destinations(),
    queryFn: () => flightsApi.getDestinations(),
  });
}

export function useFlightCities() {
  return useQuery({
    queryKey: flightQueryKeys.cities(),
    queryFn: () => flightsApi.getCities(),
    staleTime: 10 * 60 * 1000, // 10 minutes – cities rarely change
  });
}
