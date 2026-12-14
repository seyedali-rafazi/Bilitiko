'use client';

import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ExternalLink, Loader2, MapPin, Star, Users } from 'lucide-react';
import { format as formatJalali } from 'date-fns-jalali';
import PageLayout from '@/components/layout/PageLayout';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import ProviderBadge from '@/components/shared/ProviderBadge';
import HotelToolbar, {
  HOTEL_SORT_OPTIONS,
  type HotelSortOption,
} from '@/components/hotel/HotelToolbar';
import HotelFiltersSidebar from '@/components/hotel/HotelFiltersSidebar';
import { HotelIcon } from '@/components/icons/BilitikoIcons';
import { HOTEL_CITIES } from '@/lib/constants';
import { toPersianNum } from '@/lib/utils';
import type { CrawledStay } from '@/lib/crawler/providers';

interface PaginatedStaysResponse {
  items: CrawledStay[];
  page: number;
  hasMore: boolean;
}

const PAGE_LIMIT = 20;

function sortStays(items: CrawledStay[], sortOption: HotelSortOption): CrawledStay[] {
  const list = [...items];
  if (sortOption === 'cheapest') list.sort((a, b) => a.pricePerNight - b.pricePerNight);
  if (sortOption === 'expensive') list.sort((a, b) => b.pricePerNight - a.pricePerNight);
  if (sortOption === 'rating') list.sort((a, b) => b.rating - a.rating);
  if (sortOption === 'reviews') list.sort((a, b) => b.reviewsCount - a.reviewsCount);
  return list;
}

function calcNights(checkIn: string | null, checkOut: string | null): number {
  if (!checkIn || !checkOut) return 1;
  const start = new Date(checkIn).getTime();
  const end = new Date(checkOut).getTime();
  if (Number.isNaN(start) || Number.isNaN(end) || end <= start) return 1;
  return Math.max(1, Math.round((end - start) / 86400000));
}

function formatDateFa(iso: string | null): string {
  if (!iso) return '—';
  const dt = new Date(iso);
  if (Number.isNaN(dt.getTime())) return '—';
  return toPersianNum(formatJalali(dt, 'yyyy/MM/dd'));
}

function HotelResultsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const cityParam = searchParams.get('city') || 'mashhad';
  const checkIn = searchParams.get('checkIn');
  const checkOut = searchParams.get('checkOut');
  const guests = Number(searchParams.get('guests') || '2') || 2;
  const stayTypeParam = searchParams.get('stayType') || 'all';

  const [stays, setStays] = useState<CrawledStay[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);
  const [error, setError] = useState('');

  const [sort, setSort] = useState<HotelSortOption>('cheapest');
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedProviders, setSelectedProviders] = useState<string[]>([]);
  const [minRating, setMinRating] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(Infinity);
  const [priceManuallySet, setPriceManuallySet] = useState(false);

  const loadMoreRef = useRef<HTMLDivElement | null>(null);
  const fetchingPageRef = useRef<number | null>(null);
  const sortRef = useRef<HotelSortOption>(sort);

  const handleSortChange = useCallback((nextSort: HotelSortOption) => {
    setSort(nextSort);
    sortRef.current = nextSort;
    setStays((prev) => sortStays(prev, nextSort));
  }, []);

  const cityInfo = useMemo(
    () => HOTEL_CITIES.find((c) => c.code === cityParam) ?? HOTEL_CITIES[0],
    [cityParam],
  );
  const nights = useMemo(() => calcNights(checkIn, checkOut), [checkIn, checkOut]);

  const buildQueryString = useCallback(
    (targetPage: number) => {
      const qs = new URLSearchParams({
        city: cityParam,
        limit: String(PAGE_LIMIT),
        page: String(targetPage),
        guests: String(guests),
        paginated: '1',
      });
      if (checkIn) qs.set('checkIn', checkIn);
      if (checkOut) qs.set('checkOut', checkOut);
      return qs.toString();
    },
    [cityParam, checkIn, checkOut, guests],
  );

  // Initial page load when search params change
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setLoadingMore(false);
    setError('');
    setStays([]);
    setPage(1);
    setHasMore(true);
    setSelectedTypes([]);
    setSelectedProviders([]);
    setMinRating(0);
    setMaxPrice(Infinity);
    setPriceManuallySet(false);
    fetchingPageRef.current = 1;

    fetch(`/api/crawl/stays?${buildQueryString(1)}`, { cache: 'no-store' })
      .then(async (res) => {
        if (!res.ok) {
          let msg = 'خطا در دریافت اطلاعات زنده هتل‌ها';
          try {
            const err = await res.json();
            if (err.detail) msg = err.detail;
          } catch {
            // ignore
          }
          throw new Error(msg);
        }
        return (await res.json()) as PaginatedStaysResponse;
      })
      .then((data) => {
        if (cancelled) return;
        const items = Array.isArray(data?.items) ? data.items : [];
        setStays(sortStays(items, sortRef.current));
        setPage(1);
        setHasMore(Boolean(data?.hasMore));
        if (items.length > 0) {
          setMaxPrice(Math.max(...items.map((s) => s.pricePerNight)));
        } else {
          setMaxPrice(Infinity);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'خطا در دریافت اطلاعات');
          setHasMore(false);
        }
      })
      .finally(() => {
        fetchingPageRef.current = null;
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [buildQueryString]);

  const loadNextPage = useCallback(async () => {
    const nextPage = page + 1;
    if (loading || loadingMore || !hasMore || fetchingPageRef.current === nextPage) {
      return;
    }

    fetchingPageRef.current = nextPage;
    setLoadingMore(true);

    try {
      const res = await fetch(`/api/crawl/stays?${buildQueryString(nextPage)}`, {
        cache: 'no-store',
      });
      if (!res.ok) {
        setHasMore(false);
        return;
      }
      const data = (await res.json()) as PaginatedStaysResponse;
      const incoming = Array.isArray(data?.items) ? data.items : [];

      if (incoming.length === 0) {
        setHasMore(false);
        return;
      }

      setStays((prev) => {
        const existingIds = new Set(prev.map((s) => s.id));
        const fresh = incoming.filter((s) => !existingIds.has(s.id));
        if (fresh.length === 0) {
          setHasMore(false);
          return prev;
        }
        // Sort only the newly fetched batch and append to the bottom so
        // previously viewed items stay in place and new items appear right below.
        const sortedFresh = sortStays(fresh, sortRef.current);
        const merged = [...prev, ...sortedFresh];
        if (!priceManuallySet) {
          setMaxPrice(Math.max(...merged.map((s) => s.pricePerNight)));
        }
        return merged;
      });
      setPage(nextPage);
      setHasMore(Boolean(data?.hasMore));
    } catch {
      // Keep existing results; allow retry on next scroll or button click
    } finally {
      fetchingPageRef.current = null;
      setLoadingMore(false);
    }
  }, [page, loading, loadingMore, hasMore, buildQueryString, priceManuallySet]);

  // Infinite scroll IntersectionObserver
  useEffect(() => {
    const sentinel = loadMoreRef.current;
    if (!sentinel || !hasMore || loading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          void loadNextPage();
        }
      },
      { rootMargin: '260px 0px' },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMore, loading, loadNextPage]);

  const priceBounds = useMemo(() => {
    if (stays.length === 0) return { min: 0, max: 0 };
    const prices = stays.map((s) => s.pricePerNight);
    return { min: Math.min(...prices), max: Math.max(...prices) };
  }, [stays]);

  const availableTypes = useMemo(() => {
    const map = new Map<string, number>();
    for (const s of stays) {
      const label = s.typeLabel || 'اقامتگاه';
      map.set(label, (map.get(label) ?? 0) + 1);
    }
    return Array.from(map.entries()).map(([label, count]) => ({ label, count }));
  }, [stays]);

  const availableProviders = useMemo(() => {
    const map = new Map<string, { slug: string; name: string; count: number }>();
    for (const s of stays) {
      const existing = map.get(s.providerSlug);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(s.providerSlug, {
          slug: s.providerSlug,
          name: s.providerName,
          count: 1,
        });
      }
    }
    return Array.from(map.values());
  }, [stays]);

  const toggleType = (label: string) => {
    setSelectedTypes((prev) =>
      prev.includes(label) ? prev.filter((t) => t !== label) : [...prev, label],
    );
  };

  const toggleProvider = (slug: string) => {
    setSelectedProviders((prev) =>
      prev.includes(slug) ? prev.filter((p) => p !== slug) : [...prev, slug],
    );
  };

  const handleMaxPriceChange = (value: number) => {
    setMaxPrice(value);
    setPriceManuallySet(value < priceBounds.max);
  };

  const filteredStays = useMemo(() => {
    let list = [...stays];

    if (stayTypeParam === 'villa' && selectedTypes.length === 0) {
      const villaOnly = list.filter((s) =>
        ['villa', 'cottage', 'ecotourism'].includes(s.type.toLowerCase()),
      );
      if (villaOnly.length > 0) list = villaOnly;
    }

    if (selectedTypes.length > 0) {
      list = list.filter((s) => selectedTypes.includes(s.typeLabel || 'اقامتگاه'));
    }

    if (selectedProviders.length > 0) {
      list = list.filter((s) => selectedProviders.includes(s.providerSlug));
    }

    if (minRating > 0) {
      list = list.filter((s) => s.rating >= minRating);
    }

    if (maxPrice < Infinity) {
      list = list.filter((s) => s.pricePerNight <= maxPrice);
    }

    return list;
  }, [stays, stayTypeParam, selectedTypes, selectedProviders, minRating, maxPrice]);

  const switchCity = (nextCity: string) => {
    const qs = new URLSearchParams(searchParams.toString());
    qs.set('city', nextCity);
    router.push(`/hotel/results?${qs.toString()}`);
  };

  const resetFilters = () => {
    setSelectedTypes([]);
    setSelectedProviders([]);
    setMinRating(0);
    setMaxPrice(priceBounds.max || Infinity);
    setPriceManuallySet(false);
  };

  const activeFilterCount =
    selectedTypes.length +
    selectedProviders.length +
    (minRating > 0 ? 1 : 0) +
    (priceManuallySet ? 1 : 0);

  const filterProps = {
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
        {/* Search Summary */}
        <div className="bg-white border border-neutral-gray2 rounded-xl search-box-shadow p-4 lg:p-6 mb-4 lg:mb-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary-tint1 border border-primary-tint5/80 text-primary-blue flex items-center justify-center shrink-0">
                <HotelIcon className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-lg lg:text-2xl font-bold text-neutral-gray8">
                  نتایج زنده هتل‌ها و اقامتگاه‌های {cityInfo.name}
                </h1>
                <p className="text-xs text-neutral-gray6 mt-0.5">
                  {toPersianNum(filteredStays.length)} اقامتگاه فعال یافت شد
                </p>
              </div>
            </div>

            <Link
              href="/hotel"
              className="px-4 py-2 rounded-lg border border-primary-blue text-primary-blue hover:bg-primary-tint1 text-xs lg:text-sm font-medium transition-colors"
            >
              تغییر جستجو
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
            <div className="bg-primary-tint1 rounded-xl p-3 lg:p-4 text-right">
              <span className="text-neutral-gray6 text-xs block mb-1">شهر مقصد</span>
              <span className="font-bold text-neutral-gray8 text-sm lg:text-base">
                {cityInfo.name}
              </span>
            </div>
            <div className="bg-primary-tint1 rounded-xl p-3 lg:p-4 text-right">
              <span className="text-neutral-gray6 text-xs block mb-1">تاریخ ورود</span>
              <span className="font-bold text-neutral-gray8 text-sm lg:text-base">
                {formatDateFa(checkIn)}
              </span>
            </div>
            <div className="bg-primary-tint1 rounded-xl p-3 lg:p-4 text-right">
              <span className="text-neutral-gray6 text-xs block mb-1">مدت اقامت</span>
              <span className="font-bold text-neutral-gray8 text-sm lg:text-base">
                {toPersianNum(nights)} شب
              </span>
            </div>
            <div className="bg-primary-tint1 rounded-xl p-3 lg:p-4 text-right">
              <span className="text-neutral-gray6 text-xs block mb-1">تعداد نفرات</span>
              <span className="font-bold text-neutral-gray8 text-sm lg:text-base">
                {toPersianNum(guests)} نفر
              </span>
            </div>
          </div>
        </div>

        {/* Quick City Switcher */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-2 lg:mb-6 scrollbar-hide">
          {HOTEL_CITIES.slice(0, 10).map((c) => (
            <button
              key={c.code}
              type="button"
              onClick={() => switchCity(c.code)}
              className={`shrink-0 px-3.5 py-1.5 rounded-xl text-xs lg:text-sm font-medium transition-colors ${
                c.code === cityInfo.code
                  ? 'bg-primary-blue text-white shadow-sm'
                  : 'bg-white border border-neutral-gray2 text-neutral-gray7 hover:border-primary-blue'
              }`}
            >
              هتل‌های {c.name}
            </button>
          ))}
        </div>

        {/* Mobile Toolbar with Bottom Sheets (matches Flights/Train/Bus pages) */}
        <HotelToolbar
          sort={sort}
          onSortChange={handleSortChange}
          activeFilterCount={activeFilterCount}
          {...filterProps}
        />

        <div className="flex gap-6">
          {/* Desktop Sidebar Filters */}
          <HotelFiltersSidebar {...filterProps} />

          {/* Main Results Area */}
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
                    onClick={() => handleSortChange(item.id)}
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
                    <article
                      key={stay.id}
                      className="bg-white border border-neutral-gray2 rounded-2xl overflow-hidden hover:shadow-lg transition-all flex flex-col"
                    >
                      <div className="relative h-48 bg-neutral-gray1 overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={stay.image}
                          alt={stay.name}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                        <div className="absolute top-3 right-3 flex items-center gap-2">
                          <ProviderBadge
                            name={stay.providerName}
                            slug={stay.providerSlug}
                            className="bg-white/95 backdrop-blur-sm"
                          />
                          {stay.typeLabel && (
                            <span className="px-2.5 py-1 rounded-md bg-slate-900/70 backdrop-blur-sm text-white text-[11px] font-medium">
                              {stay.typeLabel}
                            </span>
                          )}
                        </div>
                        {stay.rating > 0 && (
                          <div className="absolute bottom-3 left-3 bg-black/75 text-white text-xs px-2.5 py-1 rounded-lg flex items-center gap-1">
                            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                            <span>{stay.rating.toLocaleString('fa-IR')}</span>
                            {stay.reviewsCount > 0 && (
                              <span className="text-white/75 text-[11px]">
                                ({stay.reviewsCount.toLocaleString('fa-IR')} نظر)
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="p-4 flex flex-col flex-1">
                        <h2 className="font-bold text-neutral-gray9 text-base line-clamp-1 mb-2">
                          {stay.name}
                        </h2>

                        <div className="flex items-center justify-between text-xs text-neutral-gray6 mb-4">
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-primary-blue" />
                            {stay.city}
                            {stay.province ? `، ${stay.province}` : ''}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Users className="w-3.5 h-3.5 text-status-success" />
                            ظرفیت {toPersianNum(stay.capacity)} نفر
                          </span>
                        </div>

                        <div className="mt-auto pt-3 border-t border-neutral-gray2 flex items-center justify-between gap-3">
                          <div>
                            <p className="text-[11px] text-neutral-gray6">هر شب از</p>
                            <p className="text-lg font-bold text-primary-blue">
                              {stay.pricePerNight.toLocaleString('fa-IR')}{' '}
                              <span className="text-xs font-normal text-neutral-gray6">
                                تومان
                              </span>
                            </p>
                            {nights > 1 && (
                              <p className="text-[11px] text-neutral-gray5">
                                جمع {toPersianNum(nights)} شب:{' '}
                                {(stay.pricePerNight * nights).toLocaleString('fa-IR')} تومان
                              </p>
                            )}
                          </div>

                          <a
                            href={stay.bookingUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 bg-primary-blue hover:bg-primary-shade1 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors shrink-0"
                          >
                            <span>مشاهده و رزرو</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                {/* Infinite Scroll Sentinel & Status */}
                <div ref={loadMoreRef} className="py-8 flex flex-col items-center justify-center gap-3">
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

export default function HotelResultsPage() {
  return (
    <Suspense fallback={<LoadingSpinner message="در حال جستجوی هتل‌ها" />}>
      <HotelResultsContent />
    </Suspense>
  );
}
