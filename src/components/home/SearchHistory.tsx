'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  HistoryIcon,
  PlaneIcon,
} from '@/components/icons/BilitikoIcons';
import { SEARCH_HISTORY } from '@/lib/constants';
import {
  buildFlightSearchUrl,
  getDefaultDepartureDate,
  loadSearchHistory,
  parseRouteHistory,
  saveSearchHistory,
} from '@/lib/search-utils';

export default function SearchHistory() {
  const router = useRouter();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [items, setItems] = useState<string[]>(SEARCH_HISTORY);
  const [hasOverflow, setHasOverflow] = useState(false);

  useEffect(() => {
    const stored = loadSearchHistory();
    setItems(stored.length > 0 ? stored : SEARCH_HISTORY);
  }, []);

  const checkOverflow = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setHasOverflow(el.scrollWidth > el.clientWidth + 4);
  }, []);

  useEffect(() => {
    checkOverflow();
    window.addEventListener('resize', checkOverflow);
    return () => window.removeEventListener('resize', checkOverflow);
  }, [items, checkOverflow]);

  const persist = useCallback((next: string[]) => {
    setItems(next);
    saveSearchHistory(next);
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = direction === 'left' ? -240 : 240;
    el.scrollBy({ left: amount, behavior: 'smooth' });
  };

  const clearAll = () => persist([]);

  const removeItem = (index: number) => {
    persist(items.filter((_, i) => i !== index));
  };

  const openRoute = (item: string) => {
    const route = parseRouteHistory(item);
    if (!route) return;
    const today = getDefaultDepartureDate();
    router.push(
      buildFlightSearchUrl({
        origin: route.origin,
        destination: route.destination,
        departureDate: today,
        passengers: 1,
        flightClass: 'economy',
      })
    );
  };

  if (items.length === 0) return null;

  return (
    <section className="container mx-auto px-4 mb-10 max-w-[1224px]">
      <div className="flex items-center justify-between gap-4 mb-4">
        {/* Right side in RTL: Title & Icon */}
        <div className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-lg bg-primary-tint1 border border-primary-tint5/70 text-primary-blue flex items-center justify-center shrink-0">
            <HistoryIcon className="w-4 h-4" />
          </span>
          <h2 className="text-base lg:text-lg font-bold text-neutral-gray9">
            تاریخچه جستجو
          </h2>
        </div>

        {/* Left side in RTL: Actions & optional scroll controls */}
        <div className="flex items-center gap-2">
          {hasOverflow && (
            <div className="hidden sm:flex items-center gap-1.5 ml-2">
              <button
                type="button"
                onClick={() => scroll('right')}
                aria-label="اسکرول به راست"
                className="w-8 h-8 rounded-lg bg-white border border-neutral-gray2 flex items-center justify-center text-neutral-gray7 hover:border-primary-blue hover:text-primary-blue transition-colors"
              >
                <ChevronRightIcon className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scroll('left')}
                aria-label="اسکرول به چپ"
                className="w-8 h-8 rounded-lg bg-white border border-neutral-gray2 flex items-center justify-center text-neutral-gray7 hover:border-primary-blue hover:text-primary-blue transition-colors"
              >
                <ChevronLeftIcon className="w-4 h-4" />
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={clearAll}
            className="text-xs lg:text-sm font-medium text-neutral-gray6 hover:text-status-error transition-colors px-2 py-1 rounded-lg hover:bg-neutral-gray1"
          >
            پاک کردن همه
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex items-center gap-2.5 overflow-x-auto scrollbar-hide pb-1"
      >
        {items.map((item, index) => (
          <div
            key={`${item}-${index}`}
            className="group flex items-center gap-2.5 pr-3.5 pl-2 py-2 bg-white border border-neutral-gray2 rounded-xl whitespace-nowrap shrink-0 shadow-[0_1px_2px_rgba(15,23,42,0.03)] hover:border-primary-blue/60 hover:bg-primary-tint1/40 transition-all"
          >
            <button
              type="button"
              onClick={() => openRoute(item)}
              className="flex items-center gap-2 text-sm text-neutral-gray8 group-hover:text-primary-blue font-medium transition-colors"
            >
              <PlaneIcon className="w-3.5 h-3.5 text-primary-blue/80 rotate-180" />
              <span>{item}</span>
            </button>
            <button
              type="button"
              onClick={() => removeItem(index)}
              aria-label="حذف"
              className="w-6 h-6 rounded-lg flex items-center justify-center text-neutral-gray5 hover:text-status-error hover:bg-status-error/10 transition-colors"
            >
              <CloseIcon className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
