import Link from 'next/link';
import { HotelIcon } from '@/components/icons/BilitikoIcons';
import { toPersianNum } from '@/lib/utils';
import { formatHotelDateFa } from '../utils/hotel-results.utils';

interface HotelSearchSummaryProps {
  cityName: string;
  filteredCount: number;
  checkIn: string | null;
  nights: number;
  guests: number;
}

export default function HotelSearchSummary({
  cityName,
  filteredCount,
  checkIn,
  nights,
  guests,
}: HotelSearchSummaryProps) {
  return (
    <div className="bg-white border border-neutral-gray2 rounded-xl search-box-shadow p-4 lg:p-6 mb-4 lg:mb-6">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary-tint1 border border-primary-tint5/80 text-primary-blue flex items-center justify-center shrink-0">
            <HotelIcon className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg lg:text-2xl font-bold text-neutral-gray8">
              نتایج زنده هتل‌ها و اقامتگاه‌های {cityName}
            </h1>
            <p className="text-xs text-neutral-gray6 mt-0.5">
              {toPersianNum(filteredCount)} اقامتگاه فعال یافت شد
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
            {cityName}
          </span>
        </div>
        <div className="bg-primary-tint1 rounded-xl p-3 lg:p-4 text-right">
          <span className="text-neutral-gray6 text-xs block mb-1">تاریخ ورود</span>
          <span className="font-bold text-neutral-gray8 text-sm lg:text-base">
            {formatHotelDateFa(checkIn)}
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
  );
}
