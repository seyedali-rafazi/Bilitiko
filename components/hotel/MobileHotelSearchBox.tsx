'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { HotelIcon } from '@/components/icons/BilitikoIcons';
import Button from '@/components/ui/Button';
import PersianDatePicker from '@/components/ui/PersianDatePicker';
import AirportSelect from '@/components/ui/AirportSelect';
import { HOTEL_CITIES } from '@/lib/constants';
import { getDefaultDepartureDate } from '@/lib/search-utils';
import { toPersianNum } from '@/lib/utils';

function getTomorrowIso(): string {
  return new Date(Date.now() + 86400000).toISOString().split('T')[0];
}

interface MobileHotelSearchBoxProps {
  onStayTypeChange?: (stayType: 'all' | 'villa') => void;
}

export default function MobileHotelSearchBox({
  onStayTypeChange,
}: MobileHotelSearchBoxProps = {}) {
  const router = useRouter();
  const [stayType, setStayType] = useState<'all' | 'villa'>('all');
  const [city, setCity] = useState('mashhad');
  const [checkIn, setCheckIn] = useState(getDefaultDepartureDate());
  const [checkOut, setCheckOut] = useState(getTomorrowIso());
  const [guests, setGuests] = useState(2);
  const [error, setError] = useState<string | undefined>();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!city) {
      setError('شهر مقصد را انتخاب کنید');
      return;
    }
    const qs = new URLSearchParams({
      city,
      checkIn,
      checkOut,
      guests: String(guests),
      stayType,
    });
    router.push(`/hotel/results?${qs.toString()}`);
  };

  return (
    <div className="px-4 -mt-6 relative z-10 mb-6 lg:hidden">
      <div className="bg-white rounded-xl border border-neutral-gray2 search-box-shadow p-4">
        <div className="flex gap-2 mb-4 overflow-x-auto">
          {[
            { id: 'all' as const, label: 'هتل و اقامتگاه' },
            { id: 'villa' as const, label: 'ویلا و بوم‌گردی' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setStayType(tab.id);
                onStayTypeChange?.(tab.id);
              }}
              className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium ${
                stayType === tab.id
                  ? 'bg-primary-blue text-white'
                  : 'bg-neutral-gray1 text-neutral-gray7'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-3">
          <AirportSelect
            value={city}
            onChange={(code) => {
              setCity(code);
              setError(undefined);
            }}
            airports={HOTEL_CITIES}
            placeholder="انتخاب شهر مقصد"
            searchPlaceholder="جستجوی شهر"
            emptyText="شهری یافت نشد"
            showCode={false}
            iconType="hotel"
            error={error}
          />

          <div className="grid grid-cols-2 gap-3">
            <PersianDatePicker
              value={checkIn}
              onChange={setCheckIn}
              placeholder="تاریخ ورود"
              required
              disablePastDates
            />
            <PersianDatePicker
              value={checkOut}
              onChange={setCheckOut}
              placeholder="تاریخ خروج"
              minDate={checkIn}
              required
            />
          </div>

          <select
            value={guests}
            onChange={(e) => setGuests(parseInt(e.target.value))}
            className="w-full h-12 px-3 border border-neutral-gray3 rounded-lg text-sm input-focus"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <option key={n} value={n}>
                {toPersianNum(n)} نفر
              </option>
            ))}
          </select>

          <Button type="submit" fullWidth className="gap-2">
            <span>جستجوی هتل</span>
            <HotelIcon className="w-4 h-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}
