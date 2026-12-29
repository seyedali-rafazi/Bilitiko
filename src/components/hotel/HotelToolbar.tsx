'use client';

import { useState } from 'react';
import { FilterIcon, SortIcon } from '@/components/icons/BilitikoIcons';
import BottomSheet from '@/components/mobile/BottomSheet';
import HotelFiltersContent, {
  type HotelFiltersContentProps,
} from '@/components/hotel/HotelFiltersContent';
import { Button } from '@/components/ui/shadcn/button';
import { cn, toPersianNum } from '@/lib/utils';

export type HotelSortOption = 'cheapest' | 'expensive' | 'rating' | 'reviews';

export const HOTEL_SORT_OPTIONS: { id: HotelSortOption; label: string }[] = [
  { id: 'cheapest', label: 'ارزان‌ترین' },
  { id: 'expensive', label: 'گران‌ترین' },
  { id: 'rating', label: 'بالاترین امتیاز' },
  { id: 'reviews', label: 'محبوب‌ترین' },
];

interface HotelToolbarProps extends HotelFiltersContentProps {
  sort: HotelSortOption;
  onSortChange: (sort: HotelSortOption) => void;
  activeFilterCount: number;
}

export default function HotelToolbar({
  sort,
  onSortChange,
  activeFilterCount,
  ...filterProps
}: HotelToolbarProps) {
  const [sortOpen, setSortOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);

  return (
    <>
      <div className="flex items-center gap-2 py-3 overflow-x-auto lg:hidden">
        <button
          type="button"
          onClick={() => setSortOpen(true)}
          className="shrink-0 flex items-center gap-2 px-3 py-2 bg-white border border-neutral-gray3 rounded-lg text-sm"
        >
          <SortIcon className="text-primary-blue w-4 h-4" />
          <span>مرتب‌سازی</span>
        </button>
        <button
          type="button"
          onClick={() => setFilterOpen(true)}
          className="shrink-0 flex items-center gap-2 px-3 py-2 bg-white border border-neutral-gray3 rounded-lg text-sm"
        >
          <FilterIcon className="text-primary-blue w-4 h-4" />
          <span>فیلتر</span>
          {activeFilterCount > 0 && (
            <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-primary-blue text-white text-[11px] font-bold">
              {toPersianNum(activeFilterCount)}
            </span>
          )}
        </button>
      </div>

      <BottomSheet
        open={sortOpen}
        onClose={() => setSortOpen(false)}
        title="مرتب‌سازی"
      >
        <div className="space-y-2">
          {HOTEL_SORT_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => {
                onSortChange(opt.id);
                setSortOpen(false);
              }}
              className={cn(
                'w-full text-right px-4 py-3 rounded-lg text-sm transition-colors',
                sort === opt.id
                  ? 'bg-primary-tint1 text-primary-blue font-bold'
                  : 'text-neutral-gray8',
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </BottomSheet>

      <BottomSheet
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        title="فیلتر هتل‌ها و اقامتگاه‌ها"
      >
        <HotelFiltersContent {...filterProps} compact />
        <Button
          onClick={() => setFilterOpen(false)}
          className="w-full mt-4 sticky bottom-0"
        >
          اعمال فیلتر ({toPersianNum(filterProps.filteredCount)} نتیجه)
        </Button>
      </BottomSheet>
    </>
  );
}
