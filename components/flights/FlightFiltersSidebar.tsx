'use client';

import FlightFiltersContent, { type FlightFiltersContentProps } from '@/components/flights/FlightFiltersContent';

type FlightFiltersSidebarProps = FlightFiltersContentProps;

export default function FlightFiltersSidebar(props: FlightFiltersSidebarProps) {
  return (
    <aside className="hidden lg:block w-[20%] shrink-0">
      <div className="sticky top-4 max-h-[calc(100vh-2rem)] overflow-y-auto overscroll-contain pl-1 pb-2 filter-scrollbar">
        <FlightFiltersContent {...props} />
      </div>
    </aside>
  );
}
