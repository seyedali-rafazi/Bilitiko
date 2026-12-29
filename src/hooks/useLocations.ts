'use client';

import { useEffect, useState } from 'react';
import { flightsApi, transportApi, type ApiCity, type ApiTransportCity } from '@/lib/api';
import {
  DOMESTIC_AIRPORTS,
  INTERNATIONAL_AIRPORTS,
  BUS_CITIES,
  TRAIN_CITIES,
} from '@/lib/constants';
import type { City } from '@/lib/types';

export type LocationMode = 'domestic-flight' | 'international-flight' | 'bus' | 'train';

const FALLBACK_MAP: Record<LocationMode, City[]> = {
  'domestic-flight': DOMESTIC_AIRPORTS,
  'international-flight': INTERNATIONAL_AIRPORTS,
  bus: BUS_CITIES,
  train: TRAIN_CITIES,
};

// Module-level cache so opening/switching search boxes does not refetch repeatedly
const locationCache = new Map<LocationMode, City[]>();
const inFlightRequests = new Map<LocationMode, Promise<City[]>>();

function mapApiCity(item: ApiCity | ApiTransportCity): City | null {
  const code = (item as ApiCity).code || item.name;
  if (!code || !item.name) return null;
  return {
    code,
    name: item.name,
    airport: item.airport,
    province: item.province,
    isPopular: Boolean(item.is_popular),
  };
}

async function fetchLocationsFromBackend(mode: LocationMode): Promise<City[]> {
  const cached = locationCache.get(mode);
  if (cached) return cached;

  const existing = inFlightRequests.get(mode);
  if (existing) return existing;

  const task = (async () => {
    const fallback = FALLBACK_MAP[mode];
    try {
      let raw: Array<ApiCity | ApiTransportCity>;
      if (mode === 'domestic-flight') {
        raw = await flightsApi.getCities('domestic');
      } else if (mode === 'international-flight') {
        raw = await flightsApi.getCities('international');
      } else if (mode === 'bus') {
        raw = await transportApi.getCities('bus');
      } else {
        raw = await transportApi.getCities('train');
      }

      const mapped = Array.isArray(raw)
        ? raw.map(mapApiCity).filter((x): x is City => x !== null)
        : [];

      // Use backend catalog when it returns a full structured list;
      // otherwise keep the complete fallback catalog (e.g. legacy backend or empty DB).
      const hasFullList =
        mapped.length >= fallback.length &&
        mapped.some((c) => Boolean(c.airport));
      const finalItems = hasFullList ? mapped : fallback;

      locationCache.set(mode, finalItems);
      return finalItems;
    } catch {
      return fallback;
    } finally {
      inFlightRequests.delete(mode);
    }
  })();

  inFlightRequests.set(mode, task);
  return task;
}

/**
 * Fetches the complete catalog of airports, bus cities/terminals, or train stations
 * from the FastAPI backend, starting immediately with the synced local fallback so
 * the search box is always responsive.
 */
export function useLocations(mode: LocationMode): { locations: City[]; isLoading: boolean } {
  const [locations, setLocations] = useState<City[]>(
    () => locationCache.get(mode) ?? FALLBACK_MAP[mode],
  );
  const [isLoading, setIsLoading] = useState<boolean>(() => !locationCache.has(mode));

  useEffect(() => {
    let active = true;
    const cached = locationCache.get(mode);
    if (cached) {
      setLocations(cached);
      setIsLoading(false);
      return;
    }

    setLocations(FALLBACK_MAP[mode]);
    setIsLoading(true);
    fetchLocationsFromBackend(mode).then((data) => {
      if (!active) return;
      setLocations(data);
      setIsLoading(false);
    });

    return () => {
      active = false;
    };
  }, [mode]);

  return { locations, isLoading };
}
