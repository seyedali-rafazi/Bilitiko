"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import ProviderBadge from "@/components/shared/ProviderBadge";
import HotelToolbar, {
  HOTEL_SORT_OPTIONS,
} from "@/components/hotel/HotelToolbar";
import HotelFiltersSidebar from "@/components/hotel/HotelFiltersSidebar";
import HotelCitySwitcher from "@/features/hotels/components/HotelCitySwitcher";
import HotelCard from "@/features/hotels/components/HotelCard";
import { useHotelResults } from "@/features/hotels/hooks/useHotelResults";
import { getHotelCitySeoPath } from "@/lib/seo/hotel-cities";
import { toPersianNum } from "@/lib/utils";
import type { CrawledStay } from "@/lib/crawler/providers";

interface HotelCityClientProps {
  apiCode: string;
  cityName: string;
}

function HotelCityResults({ apiCode, cityName }: HotelCityClientProps) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const checkIn = searchParams.get("checkIn");
  const checkOut = searchParams.get("checkOut");
  const guests = Number(searchParams.get("guests") || "2") || 2;
  const stayTypeParam = searchParams.get("stayType") || "all";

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
    cityParam: apiCode,
    checkIn,
    checkOut,
    guests,
    stayTypeParam,
  });

  const switchCity = (nextCityCode: string) => {
    router.push(getHotelCitySeoPath(nextCityCode));
  };

  return (
    <section aria-label={`لیست زنده هتل‌های ${cityName}`} className="mb-10">
      <div className="px-4 lg:px-0">
        <HotelCitySwitcher
          activeCityCode={cityInfo.code}
          onSelectCity={switchCity}
        />
      </div>

      <div className="px-4 lg:px-0">
        <HotelToolbar
          sort={sort}
          onSortChange={setSort}
          activeFilterCount={activeFilterCount}
          {...filterProps}
        />
      </div>

      <div className="flex gap-6 px-4 lg:px-0">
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
                      ? "bg-primary-tint1 text-primary-blue font-bold"
                      : "text-neutral-gray7 hover:bg-neutral-gray1"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1.5">
              {!loading && filteredStays.length > 0 && (
                <span className="text-xs font-medium text-primary-blue bg-primary-tint1 px-2.5 py-1 rounded-full ml-1">
                  {toPersianNum(filteredStays.length)} اقامتگاه
                </span>
              )}
              {availableProviders.map((p) => (
                <ProviderBadge
                  key={p.slug}
                  name={p.name}
                  slug={p.slug as CrawledStay["providerSlug"]}
                />
              ))}
            </div>
          </div>

          {loading ? (
            <div className="bg-white border border-neutral-gray2 rounded-xl py-16">
              <LoadingSpinner
                message={`در حال جستجوی زنده هتل‌ها و اقامتگاه‌های ${cityName}…`}
              />
            </div>
          ) : error ? (
            <div className="bg-white border border-neutral-gray2 rounded-xl p-10 text-center">
              <div className="text-4xl mb-3">⚠️</div>
              <p className="text-base lg:text-lg font-bold text-neutral-gray8 mb-2">
                خطا در دریافت اطلاعات
              </p>
              <p className="text-sm text-neutral-gray6 mb-5">{error}</p>
              <button
                type="button"
                onClick={() => router.push("/hotel")}
                className="bg-primary-blue text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-primary-shade1 transition-colors"
              >
                جستجوی مجدد
              </button>
            </div>
          ) : filteredStays.length === 0 ? (
            <div className="bg-white border border-neutral-gray2 rounded-xl p-10 text-center">
              <p className="text-base lg:text-lg font-bold text-neutral-gray8 mb-2">
                هتل یا اقامتگاهی با این فیلتر یافت نشد
              </p>
              <p className="text-sm text-neutral-gray6 mb-5">
                می‌توانید فیلترها را حذف کنید تا همه اقامتگاه‌های {cityName}{" "}
                نمایش داده شود.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="bg-primary-blue text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-primary-shade1 transition-colors"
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
                    همه {toPersianNum(stays.length)} اقامتگاه موجود نمایش داده
                    شد
                  </p>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export default function HotelCityClient(props: HotelCityClientProps) {
  return (
    <Suspense
      fallback={
        <div className="bg-white border border-neutral-gray2 rounded-xl py-16 mb-10 mx-4 lg:mx-0">
          <LoadingSpinner
            message={`در حال بارگذاری هتل‌های ${props.cityName}…`}
          />
        </div>
      }
    >
      <HotelCityResults {...props} />
    </Suspense>
  );
}
