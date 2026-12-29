'use client';

import HotelFiltersContent, {
  type HotelFiltersContentProps,
} from '@/components/hotel/HotelFiltersContent';

type HotelFiltersSidebarProps = HotelFiltersContentProps;

export default function HotelFiltersSidebar(props: HotelFiltersSidebarProps) {
  return (
    <aside className="hidden lg:block w-72 shrink-0">
      <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto overscroll-contain pl-1 pb-2 filter-scrollbar">
        <HotelFiltersContent {...props} />
      </div>
    </aside>
  );
}
