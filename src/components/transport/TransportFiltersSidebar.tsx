'use client';

import TransportFiltersContent, { type TransportFiltersContentProps } from '@/components/transport/TransportFiltersContent';

type TransportFiltersSidebarProps = TransportFiltersContentProps;

export default function TransportFiltersSidebar(props: TransportFiltersSidebarProps) {
  return (
    <aside className="hidden lg:block w-[20%] shrink-0">
      <div className="sticky top-4 max-h-[calc(100vh-2rem)] overflow-y-auto overscroll-contain pl-1 pb-2 filter-scrollbar">
        <TransportFiltersContent {...props} />
      </div>
    </aside>
  );
}

