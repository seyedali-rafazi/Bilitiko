'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ExternalLink, MapPin, Star, Users, SlidersHorizontal, RotateCcw } from 'lucide-react';
import { format as formatJalali } from 'date-fns-jalali';
import PageLayout from '@/components/layout/PageLayout';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import ProviderBadge from '@/components/shared/ProviderBadge';
import { HotelIcon } from '@/components/icons/BilitikoIcons';
import { HOTEL_CITIES } from '@/lib/constants';
import { toPersianNum } from '@/lib/utils';
import type { CrawledStay } from '@/lib/crawler/providers';

type SortOption = 'cheapest' | 'expensive' | 'rating' | 'reviews';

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
  const [error, setError] = useState('');
  const [sort, setSort] = useState<SortOption>('cheapest');
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [minRating, setMinRating] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(Infinity);

  const cityInfo = useMemo(
    () => HOTEL_CITIES.find((c) => c.code === cityParam) ?? HOTEL_CITIES[0],
    [cityParam],
  );
  const nights = useMemo(() => calcNights(checkIn, checkOut), [checkIn, checkOut]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');
    setSelectedTypes([]);
    setMinRating(0);

    const qs = new URLSearchParams({
      city: cityParam,
      limit: '24',
      guests: String(guests),
    });
    if (checkIn) qs.set('checkIn', checkIn);
    if (checkOut) qs.set('checkOut', checkOut);

    fetch(`/api/crawl/stays?${qs.toString()}`, { cache: 'no-store' })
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
        return (await res.json()) as CrawledStay[];
      })
      .then((data) => {
        if (cancelled) return;
        setStays(data);
        if (data.length > 0) {
          setMaxPrice(Math.max(...data.map((s) => s.pricePerNight)));
        } else {
          setMaxPrice(Infinity);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'خطا در دریافت اطلاعات');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [cityParam, checkIn, checkOut, guests]);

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

  const toggleType = (label: string) => {
    setSelectedTypes((prev) =>
      prev.includes(label) ? prev.filter((t) => t !== label) : [...prev, label],
    );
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

    if (minRating > 0) {
      list = list.filter((s) => s.rating >= minRating);
    }

    if (maxPrice < Infinity) {
      list = list.filter((s) => s.pricePerNight <= maxPrice);
    }

    if (sort === 'cheapest') list.sort((a, b) => a.pricePerNight - b.pricePerNight);
    if (sort === 'expensive') list.sort((a, b) => b.pricePerNight - a.pricePerNight);
    if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);
    if (sort === 'reviews') list.sort((a, b) => b.reviewsCount - a.reviewsCount);

    return list;
  }, [stays, stayTypeParam, selectedTypes, minRating, maxPrice, sort]);

  const switchCity = (nextCity: string) => {
    const qs = new URLSearchParams(searchParams.toString());
    qs.set('city', nextCity);
    router.push(`/hotel/results?${qs.toString()}`);
  };

  const resetFilters = () => {
    setSelectedTypes([]);
    setMinRating(0);
    setMaxPrice(priceBounds.max || Infinity);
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
        <div className="bg-white border border-neutral-gray2 rounded-xl search-box-shadow p-4 lg:p-6 mb-6">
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
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide">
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

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar Filters */}
          <aside className="lg:w-72 shrink-0">
            <div className="bg-white border border-neutral-gray2 rounded-xl p-5 space-y-6 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto lg:overscroll-contain filter-scrollbar">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-gray2">
                <div className="flex items-center gap-2 font-bold text-neutral-gray8 text-sm">
                  <SlidersHorizontal className="w-4 h-4 text-primary-blue" />
                  <span>فیلترها</span>
                </div>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 text-xs text-primary-blue hover:underline"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>بازنشانی</span>
                </button>
              </div>

              {/* Price Filter */}
              {priceBounds.max > priceBounds.min && (
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold text-neutral-gray8 mb-2">
                    <span>حداکثر قیمت هر شب</span>
                    <span className="text-primary-blue">
                      {Math.min(maxPrice, priceBounds.max).toLocaleString('fa-IR')} تومان
                    </span>
                  </div>
                  <input
                    type="range"
                    min={priceBounds.min}
                    max={priceBounds.max}
                    step={100000}
                    value={Math.min(maxPrice, priceBounds.max)}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full accent-primary-blue cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-neutral-gray6 mt-1">
                    <span>{priceBounds.min.toLocaleString('fa-IR')}</span>
                    <span>{priceBounds.max.toLocaleString('fa-IR')}</span>
                  </div>
                </div>
              )}

              {/* Stay Types */}
              {availableTypes.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold text-neutral-gray8 mb-3">
                    نوع اقامتگاه
                  </h3>
                  <div className="space-y-2">
                    {availableTypes.map(({ label, count }) => (
                      <label
                        key={label}
                        className="flex items-center justify-between text-sm text-neutral-gray7 cursor-pointer"
                      >
                        <span className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={selectedTypes.includes(label)}
                            onChange={() => toggleType(label)}
                            className="rounded border-neutral-gray3 text-primary-blue focus:ring-primary-blue"
                          />
                          <span>{label}</span>
                        </span>
                        <span className="text-xs text-neutral-gray5">
                          ({toPersianNum(count)})
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Minimum Rating */}
              <div>
                <h3 className="text-xs font-semibold text-neutral-gray8 mb-3">
                  حداقل امتیاز مهمانان
                </h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    { value: 0, label: 'همه' },
                    { value: 3.5, label: '۳.۵+' },
                    { value: 4, label: '۴+' },
                    { value: 4.5, label: '۴.۵+' },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setMinRating(opt.value)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                        minRating === opt.value
                          ? 'bg-primary-blue text-white border-primary-blue'
                          : 'bg-white text-neutral-gray7 border-neutral-gray2 hover:border-primary-blue'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Main Results Area */}
          <div className="flex-1 min-w-0">
            {/* Sort Bar */}
            <div className="bg-white border border-neutral-gray2 rounded-xl p-3 mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-semibold text-neutral-gray6 ml-1">
                  مرتب‌سازی:
                </span>
                {(
                  [
                    { id: 'cheapest', label: 'ارزان‌ترین' },
                    { id: 'expensive', label: 'گران‌ترین' },
                    { id: 'rating', label: 'بالاترین امتیاز' },
                    { id: 'reviews', label: 'محبوب‌ترین' },
                  ] as { id: SortOption; label: string }[]
                ).map((item) => (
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
              <ProviderBadge name="جاباما" slug="jabama" />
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
