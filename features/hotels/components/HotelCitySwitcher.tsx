'use client';

import { HOTEL_CITIES } from '@/lib/constants';

interface HotelCitySwitcherProps {
  activeCityCode: string;
  onSelectCity: (cityCode: string) => void;
}

export default function HotelCitySwitcher({
  activeCityCode,
  onSelectCity,
}: HotelCitySwitcherProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-2 lg:mb-6 scrollbar-hide">
      {HOTEL_CITIES.slice(0, 10).map((c) => (
        <button
          key={c.code}
          type="button"
          onClick={() => onSelectCity(c.code)}
          className={`shrink-0 px-3.5 py-1.5 rounded-xl text-xs lg:text-sm font-medium transition-colors ${
            c.code === activeCityCode
              ? 'bg-primary-blue text-white shadow-sm'
              : 'bg-white border border-neutral-gray2 text-neutral-gray7 hover:border-primary-blue'
          }`}
        >
          هتل‌های {c.name}
        </button>
      ))}
    </div>
  );
}
