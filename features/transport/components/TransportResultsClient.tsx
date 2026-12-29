'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useState, useMemo, useCallback, useEffect } from 'react';
import PageLayout from '@/components/layout/PageLayout';
import SearchSummary from '@/components/flights/SearchSummary';
import TransportCard from '@/components/transport/TransportCard';
import MobileTransportCard from '@/components/transport/MobileTransportCard';
import TransportToolbar from '@/components/transport/TransportToolbar';
import TransportFiltersSidebar from '@/components/transport/TransportFiltersSidebar';
import TransportResultsHeader from '@/components/transport/TransportResultsHeader';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { getPriceBounds, getUniqueCompanies } from '@/lib/transport-utils';
import { getDefaultDepartureDate } from '@/lib/search-utils';
import { useTransportSearch, useTransportDatePrices } from '@/hooks/queries';

const TRANSPORT_COPY = {
  train: {
    mobileTitle: 'نتایج قطار',
    fetchErrorFallback: 'خطا در دریافت قطارها',
    emptyTitle: 'قطاری یافت نشد',
    searchPath: '/train',
    resultsPath: '/train/results',
  },
  bus: {
    mobileTitle: 'نتایج اتوبوس',
    fetchErrorFallback: 'خطا در دریافت اتوبوس‌ها',
    emptyTitle: 'اتوبوسی یافت نشد',
    searchPath: '/bus',
    resultsPath: '/bus/results',
  },
} as const;

interface TransportResultsClientProps {
  type: 'bus' | 'train';
}

export default function TransportResultsClient({
  type,
}: TransportResultsClientProps) {
  const copy = TRANSPORT_COPY[type];
  const searchParams = useSearchParams();
  const router = useRouter();
  const [sort, setSort] = useState('cheapest');
  const [selectedCompanies, setSelectedCompanies] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, Infinity]);
  const [activeDate, setActiveDate] = useState<string | null>(null);

  const origin = searchParams.get('origin');
  const destination = searchParams.get('destination');
  const departureDate =
    searchParams.get('departureDate') || getDefaultDepartureDate();
  const passengers = searchParams.get('passengers');
  const tripType = searchParams.get('tripType');
  const noResults = searchParams.get('empty') === '1';

  const displayDate = activeDate ?? departureDate;
  const passengerCount = Number(passengers || '1') || 1;

  useEffect(() => {
    setActiveDate(departureDate);
  }, [departureDate]);

  const {
    data: allTrips = [],
    isLoading: loading,
    error,
  } = useTransportSearch({
    transport_type: type,
    origin,
    destination,
    departureDate: displayDate,
    passengers: passengerCount,
  });

  const dateStrip = useTransportDatePrices({
    transport_type: type,
    origin,
    destination,
    centerDate: displayDate,
    passengers: passengerCount,
    enabled: !loading,
  });

  const fetchError = error
    ? error instanceof Error
      ? error.message
      : copy.fetchErrorFallback
    : '';

  const { min: minPrice, max: maxPrice } = useMemo(
    () => getPriceBounds(allTrips),
    [allTrips],
  );

  const companies = useMemo(() => getUniqueCompanies(allTrips), [allTrips]);

  useEffect(() => {
    if (allTrips.length > 0) setPriceRange([minPrice, maxPrice]);
  }, [minPrice, maxPrice, allTrips.length]);

  const toggleCompany = useCallback((company: string) => {
    setSelectedCompanies((prev) =>
      prev.includes(company)
        ? prev.filter((c) => c !== company)
        : [...prev, company],
    );
  }, []);

  const trips = useMemo(() => {
    let list = [...allTrips];

    if (selectedCompanies.length > 0) {
      list = list.filter((t) => selectedCompanies.includes(t.company));
    }
    if (priceRange[0] > 0 || priceRange[1] < Infinity) {
      list = list.filter(
        (t) => t.price >= priceRange[0] && t.price <= priceRange[1],
      );
    }

    if (sort === 'cheapest') list.sort((a, b) => a.price - b.price);
    if (sort === 'earliest')
      list.sort((a, b) => a.departureTime.localeCompare(b.departureTime));
    if (sort === 'latest')
      list.sort((a, b) => b.departureTime.localeCompare(a.departureTime));
    return list;
  }, [sort, selectedCompanies, priceRange, allTrips]);

  const handleSelectTrip = useCallback(
    (tripId: number) => {
      const trip = allTrips.find((t) => t._id === tripId);
      if (trip?.bookingUrl) {
        window.open(trip.bookingUrl, '_blank', 'noopener,noreferrer');
      }
    },
    [allTrips],
  );

  const handleDateSelect = useCallback(
    (date: string) => {
      setActiveDate(date);
      const params = new URLSearchParams(window.location.search);
      params.set('departureDate', date);
      window.history.replaceState(
        null,
        '',
        `${copy.resultsPath}?${params.toString()}`,
      );
    },
    [copy.resultsPath],
  );

  if (loading) {
    return (
      <PageLayout showFooter={false} mobileTitle={copy.mobileTitle}>
        <LoadingSpinner message="در حال جستجو" />
      </PageLayout>
    );
  }

  return (
    <PageLayout showFooter={false} mobileTitle={copy.mobileTitle}>
      <div className="container mx-auto px-0 lg:px-4 py-4 lg:py-8 max-w-[1224px]">
        <div className="px-4 lg:px-0">
          <SearchSummary
            origin={origin}
            destination={destination}
            departureDate={displayDate}
            passengers={passengers}
            flightClass={tripType}
            mode={type}
          />
        </div>

        <TransportToolbar
          sort={sort}
          onSortChange={setSort}
          trips={allTrips}
          filteredCount={trips.length}
          selectedCompanies={selectedCompanies}
          priceRange={priceRange}
          departureDate={displayDate}
          onCompanyToggle={toggleCompany}
          onPriceRangeChange={setPriceRange}
          dateStrip={dateStrip}
          onDateSelect={handleDateSelect}
          type={type}
          companies={companies}
        />

        <div className="flex gap-4 lg:gap-6 px-4 lg:px-0">
          <TransportFiltersSidebar
            trips={allTrips}
            filteredCount={trips.length}
            selectedCompanies={selectedCompanies}
            priceRange={priceRange}
            departureDate={displayDate}
            onCompanyToggle={toggleCompany}
            onPriceRangeChange={setPriceRange}
            type={type}
            companies={companies}
          />

          <div className="flex-1 lg:w-[80%] min-w-0 min-h-[70vh] [overflow-anchor:none]">
            <TransportResultsHeader
              sort={sort}
              onSortChange={setSort}
              dateStrip={dateStrip}
              onDateSelect={handleDateSelect}
            />

            {fetchError ? (
              <div className="bg-white border border-neutral-gray2 rounded-xl p-12 text-center">
                <div className="text-5xl mb-4">⚠️</div>
                <p className="text-lg font-bold text-neutral-gray8 mb-2">
                  خطا در دریافت اطلاعات
                </p>
                <p className="text-sm text-neutral-gray6 mb-6">{fetchError}</p>
                <button
                  type="button"
                  onClick={() => router.push(copy.searchPath)}
                  className="bg-primary-blue text-white px-6 py-3 rounded-lg text-sm font-medium"
                >
                  جستجوی مجدد
                </button>
              </div>
            ) : noResults || trips.length === 0 ? (
              <div className="bg-white border border-neutral-gray2 rounded-xl p-12 text-center">
                <p className="text-lg font-bold text-neutral-gray8 mb-2">
                  {copy.emptyTitle}
                </p>
                <p className="text-sm text-neutral-gray6 mb-6">
                  لطفاً فیلترها یا تاریخ را تغییر دهید
                </p>
                <button
                  type="button"
                  onClick={() => router.push(copy.searchPath)}
                  className="bg-primary-blue text-white px-6 py-3 rounded-lg text-sm font-medium"
                >
                  جستجوی مجدد
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {trips.map((trip, index) => (
                  <div key={`${trip.providerSlug ?? 'p'}-${trip._id}-${index}`}>
                    <div className="hidden lg:block">
                      <TransportCard
                        trip={trip}
                        index={index}
                        onSelect={handleSelectTrip}
                        type={type}
                      />
                    </div>
                    <MobileTransportCard
                      trip={trip}
                      onSelect={handleSelectTrip}
                      type={type}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
