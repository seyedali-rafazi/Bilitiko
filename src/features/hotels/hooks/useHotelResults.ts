'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';
import { staysApi } from '@/lib/api';
import { HOTEL_CITIES } from '@/lib/constants';
import type { HotelSortOption } from '@/components/hotel/HotelToolbar';
import type { CrawledStay } from '@/lib/crawler/providers';
import {
  calcNights,
  filterStays,
  getAvailableStayProviders,
  getAvailableStayTypes,
  getStayPriceBounds,
  sortStays,
} from '../utils/hotel-results.utils';

const PAGE_LIMIT = 20;

export const hotelQueryKeys = {
  search: (params: {
    city: string;
    checkIn: string | null;
    checkOut: string | null;
    guests: number;
  }) => ['hotels', 'stays', params] as const,
};

export interface UseHotelResultsParams {
  cityParam: string;
  checkIn: string | null;
  checkOut: string | null;
  guests: number;
  stayTypeParam: string;
}

export function useHotelResults({
  cityParam,
  checkIn,
  checkOut,
  guests,
  stayTypeParam,
}: UseHotelResultsParams) {
  const [sort, setSort] = useState<HotelSortOption>('cheapest');
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedProviders, setSelectedProviders] = useState<string[]>([]);
  const [minRating, setMinRating] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(Infinity);
  const [priceManuallySet, setPriceManuallySet] = useState(false);

  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  // Reset filters when search criteria change
  useEffect(() => {
    setSelectedTypes([]);
    setSelectedProviders([]);
    setMinRating(0);
    setMaxPrice(Infinity);
    setPriceManuallySet(false);
  }, [cityParam, checkIn, checkOut, guests]);

  const {
    data,
    isLoading,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    error,
  } = useInfiniteQuery({
    queryKey: hotelQueryKeys.search({
      city: cityParam,
      checkIn,
      checkOut,
      guests,
    }),
    initialPageParam: 1,
    queryFn: ({ pageParam, signal }) =>
      staysApi.searchPaginated(
        {
          city: cityParam,
          page: pageParam,
          limit: PAGE_LIMIT,
          guests,
          checkIn,
          checkOut,
        },
        signal,
      ),
    getNextPageParam: (lastPage) =>
      lastPage.hasMore && lastPage.items.length > 0
        ? lastPage.page + 1
        : undefined,
    staleTime: 2 * 60 * 1000,
    retry: 1,
  });

  // Deduplicate and sort each page according to current sort option
  const stays = useMemo(() => {
    if (!data?.pages) return [];
    const seenIds = new Set<string>();
    const merged: CrawledStay[] = [];
    for (const page of data.pages) {
      const fresh: CrawledStay[] = [];
      for (const item of page.items) {
        if (seenIds.has(item.id)) continue;
        seenIds.add(item.id);
        fresh.push(item);
      }
      merged.push(...sortStays(fresh, sort));
    }
    return merged;
  }, [data, sort]);

  const priceBounds = useMemo(() => getStayPriceBounds(stays), [stays]);

  // Keep maxPrice synced with loaded pages unless the user dragged the slider
  useEffect(() => {
    if (!priceManuallySet) {
      setMaxPrice(priceBounds.max > 0 ? priceBounds.max : Infinity);
    }
  }, [priceBounds.max, priceManuallySet]);

  // Infinite scroll IntersectionObserver
  useEffect(() => {
    const sentinel = loadMoreRef.current;
    if (!sentinel || !hasNextPage || isLoading || isFetchingNextPage) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          void fetchNextPage();
        }
      },
      { rootMargin: '260px 0px' },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasNextPage, isLoading, isFetchingNextPage, fetchNextPage]);

  const cityInfo = useMemo(
    () => HOTEL_CITIES.find((c) => c.code === cityParam) ?? HOTEL_CITIES[0],
    [cityParam],
  );
  const nights = useMemo(() => calcNights(checkIn, checkOut), [checkIn, checkOut]);

  const availableTypes = useMemo(() => getAvailableStayTypes(stays), [stays]);
  const availableProviders = useMemo(
    () => getAvailableStayProviders(stays),
    [stays],
  );

  const filteredStays = useMemo(
    () =>
      filterStays(stays, {
        stayTypeParam,
        selectedTypes,
        selectedProviders,
        minRating,
        maxPrice,
      }),
    [stays, stayTypeParam, selectedTypes, selectedProviders, minRating, maxPrice],
  );

  const toggleType = useCallback((label: string) => {
    setSelectedTypes((prev) =>
      prev.includes(label) ? prev.filter((t) => t !== label) : [...prev, label],
    );
  }, []);

  const toggleProvider = useCallback((slug: string) => {
    setSelectedProviders((prev) =>
      prev.includes(slug) ? prev.filter((p) => p !== slug) : [...prev, slug],
    );
  }, []);

  const handleMaxPriceChange = useCallback(
    (value: number) => {
      setMaxPrice(value);
      setPriceManuallySet(value < priceBounds.max);
    },
    [priceBounds.max],
  );

  const resetFilters = useCallback(() => {
    setSelectedTypes([]);
    setSelectedProviders([]);
    setMinRating(0);
    setMaxPrice(priceBounds.max || Infinity);
    setPriceManuallySet(false);
  }, [priceBounds.max]);

  const activeFilterCount =
    selectedTypes.length +
    selectedProviders.length +
    (minRating > 0 ? 1 : 0) +
    (priceManuallySet ? 1 : 0);

  const errorMessage = error
    ? error instanceof Error
      ? error.message
      : 'خطا در دریافت اطلاعات'
    : '';

  return {
    stays,
    filteredStays,
    cityInfo,
    nights,
    loading: isLoading,
    loadingMore: isFetchingNextPage,
    hasMore: Boolean(hasNextPage),
    error: errorMessage,
    loadMoreRef,
    loadNextPage: fetchNextPage,
    sort,
    setSort,
    availableTypes,
    availableProviders,
    activeFilterCount,
    resetFilters,
    filterProps: {
      totalCount: stays.length,
      filteredCount: filteredStays.length,
      priceBounds,
      maxPrice,
      onMaxPriceChange: handleMaxPriceChange,
      availableTypes,
      selectedTypes,
      onToggleType: toggleType,
      availableProviders,
      selectedProviders,
      onToggleProvider: toggleProvider,
      minRating,
      onMinRatingChange: setMinRating,
      onResetFilters: resetFilters,
      hasActiveFilters: activeFilterCount > 0,
    },
  };
}
