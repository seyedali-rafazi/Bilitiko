'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import PageLayout from '@/components/layout/PageLayout';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import ProviderBadge from '@/components/shared/ProviderBadge';
import HotelToolbar, { HOTEL_SORT_OPTIONS } from '@/components/hotel/HotelToolbar';
import HotelFiltersSidebar from '@/components/hotel/HotelFiltersSidebar';
import { toPersianNum } from '@/lib/utils';
import type { CrawledStay } from '@/lib/crawler/providers';
import { useHotelResults } from '../hooks/useHotelResults';
import HotelSearchSummary from './HotelSearchSummary';
import HotelCitySwitcher from './HotelCitySwitcher';
import HotelCard from './HotelCard';

export default function HotelResultsClient() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const cityParam = searchParams.get('city') || 'mashhad';
  const checkIn = searchParams.get('checkIn');
  const checkOut = searchParams.get('checkOut');
  const guests = Number(searchParams.get('guests') || '2') || 2;
  const stayTypeParam = searchParams.get('stayType') || 'all';

  const {
    stays,
    filteredStays,
    cityInfo,
    nights,
    loading,
    loadingMore,
    hasMore,
    error,
    loadMoreRef,
    loadNextPage,
    sort,
    setSort,
    availableProviders,
    activeFilterCount,
    resetFilters,
    filterProps,
  } = useHotelResults({
    cityParam,
    checkIn,
    checkOut,
    guests,
    stayTypeParam,
  });

  const switchCity = (nextCity: string) => {
    const qs = new URLSearchParams(searchParams.toString());
    qs.set('city', nextCity);
    router.push(`/hotel/results?${qs.toString()}`);
  };

  if (loading) {
    return (
      <PageLayout showFooter={false} mobileTitle={`هتل‌های ${cityInfo.name}`}>
        <LoadingSpinner message={`در حال جستجوی زنده هتل‌های ${cityInfo.name}`} />
      </PageLayout>
    );
  }

  return (
    <PageLayout showFooter={false} mobileTitle={`هتل‌های ${cityInfo.name}`}>
      <div className="container mx-auto px-4 py-4 lg:py-8 max-w-[1224px]">
        <HotelSearchSummary
          cityName={cityInfo.name}
          filteredCount={filteredStays.length}
          checkIn={checkIn}
          nights={nights}
          guests={guests}
        />

        <HotelCitySwitcher
          activeCityCode={cityInfo.code}
          onSelectCity={switchCity}
        />

        <HotelToolbar
          sort={sort}
          onSortChange={setSort}
          activeFilterCount={activeFilterCount}
          {...filterProps}
        />

        <div className="flex gap-6">
          <HotelFiltersSidebar {...filterProps} />

          <div className="flex-1 min-w-0">
            {/* Desktop Sort Bar */}
            <div className="hidden lg:flex bg-white border border-neutral-gray2 rounded-xl p-3 mb-5 flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-semibold text-neutral-gray6 ml-1">
                  مرتب‌سازی:
                </span>
                {HOTEL_SORT_OPTIONS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSort(item.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs lg:text-sm font-medium transition-colors ${
                      sort === item.id
                        ? 'bg-primary-tint1 text-primary-blue font-bold'
                        : 'text-neutral-gray7 hover:bg-neutral-gray1'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-1.5">
                {availableProviders.map((p) => (
                  <ProviderBadge
                    key={p.slug}
                    name={p.name}
                    slug={p.slug as CrawledStay['providerSlug']}
                  />
                ))}
              </div>
            </div>

            {error ? (
              <div className="bg-white border border-neutral-gray2 rounded-xl p-12 text-center">
                <div className="text-5xl mb-4">⚠️</div>
                <p className="text-lg font-bold text-neutral-gray8 mb-2">
                  خطا در دریافت اطلاعات
                </p>
                <p className="text-sm text-neutral-gray6 mb-6">{error}</p>
                <button
                  type="button"
                  onClick={() => router.push('/hotel')}
                  className="bg-primary-blue text-white px-6 py-3 rounded-lg text-sm font-medium"
                >
                  جستجوی مجدد
                </button>
              </div>
            ) : filteredStays.length === 0 ? (
              <div className="bg-white border border-neutral-gray2 rounded-xl p-12 text-center">
                <p className="text-lg font-bold text-neutral-gray8 mb-2">
                  هتل یا اقامتگاهی یافت نشد
                </p>
                <p className="text-sm text-neutral-gray6 mb-6">
                  لطفاً فیلترها یا شهر مقصد را تغییر دهید
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="bg-primary-blue text-white px-6 py-3 rounded-lg text-sm font-medium"
                >
                  حذف فیلترها
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {filteredStays.map((stay) => (
                    <HotelCard key={stay.id} stay={stay} nights={nights} />
                  ))}
                </div>

                {/* Infinite Scroll Sentinel & Status */}
                <div
                  ref={loadMoreRef}
                  className="py-8 flex flex-col items-center justify-center gap-3"
                >
                  {loadingMore ? (
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-neutral-gray2 text-xs font-medium text-neutral-gray7 shadow-sm">
                      <Loader2 className="w-4 h-4 animate-spin text-primary-blue" />
                      <span>در حال بارگذاری اقامتگاه‌های بیشتر…</span>
                    </div>
                  ) : hasMore ? (
                    <button
                      type="button"
                      onClick={() => void loadNextPage()}
                      className="px-5 py-2.5 rounded-xl bg-white border border-neutral-gray3 hover:border-primary-blue text-xs font-semibold text-neutral-gray7 hover:text-primary-blue transition-colors"
                    >
                      مشاهده اقامتگاه‌های بیشتر
                    </button>
                  ) : (
                    <p className="text-xs text-neutral-gray5">
                      همه {toPersianNum(stays.length)} اقامتگاه موجود نمایش داده شد
                    </p>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
