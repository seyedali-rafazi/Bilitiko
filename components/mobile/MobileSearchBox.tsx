'use client';

import { useState } from 'react';
import { PlaneIcon, SwapIcon } from '@/components/icons/BilitikoIcons';
import Button from '@/components/ui/Button';
import PersianDatePicker from '@/components/ui/PersianDatePicker';
import AirportSelect from '@/components/ui/AirportSelect';
import {
  DOMESTIC_AIRPORTS,
  INTERNATIONAL_AIRPORTS,
  FLIGHT_TYPE_OPTIONS,
} from '@/lib/constants';
import { useFlightSearch } from '@/hooks/useFlightSearch';
import type { SearchData, TripType } from '@/lib/types';

const tripTypes: { id: TripType; label: string }[] = [
  { id: 'oneway', label: 'رفت' },
  { id: 'roundtrip', label: 'رفت و برگشت' },
];

interface MobileSearchBoxProps {
  onFlightTypeChange?: (flightType: string) => void;
}

export default function MobileSearchBox({
  onFlightTypeChange,
}: MobileSearchBoxProps = {}) {
  const [tripType, setTripType] = useState<TripType>('roundtrip');
  const [flightType, setFlightType] = useState<string>('system');
  const { searchData, errors, swapCities, updateField, submitSearch } = useFlightSearch();

  const activeAirports =
    flightType === 'international' ? INTERNATIONAL_AIRPORTS : DOMESTIC_AIRPORTS;

  const handleFlightTypeChange = (nextType: string) => {
    setFlightType(nextType);
    onFlightTypeChange?.(nextType);
    const nextList =
      nextType === 'international' ? INTERNATIONAL_AIRPORTS : DOMESTIC_AIRPORTS;
    if (searchData.origin && !nextList.some((a) => a.code === searchData.origin)) {
      updateField('origin', '');
    }
    if (
      searchData.destination &&
      !nextList.some((a) => a.code === searchData.destination)
    ) {
      updateField('destination', '');
    }
  };

  return (
    <div className="px-4 -mt-6 relative z-10 mb-6 lg:hidden">
      <div className="bg-white rounded-xl border border-neutral-gray2 search-box-shadow p-4">
        <div className="flex gap-2 mb-4 overflow-x-auto">
          {tripTypes.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTripType(t.id)}
              className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium ${
                tripType === t.id
                  ? 'bg-primary-blue text-white'
                  : 'bg-neutral-gray1 text-neutral-gray7'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex gap-2 mb-4">
          {FLIGHT_TYPE_OPTIONS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => handleFlightTypeChange(t.id)}
              className={`flex-1 py-2 rounded-lg text-xs border ${
                flightType === t.id
                  ? 'bg-primary-tint1 border-primary-blue text-primary-blue font-bold'
                  : 'border-neutral-gray3 text-neutral-gray6'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <form onSubmit={submitSearch} noValidate className="space-y-3">
          <div className="relative">
            <AirportSelect
              value={searchData.origin}
              onChange={(code) => updateField('origin', code)}
              airports={activeAirports}
              placeholder="مبدا"
              searchPlaceholder="جستجوی مبدا"
              error={errors.origin}
            />
          </div>

          <div className="flex justify-center -my-1 relative z-10">
            <button
              type="button"
              onClick={swapCities}
              aria-label="جابجایی مبدا و مقصد"
              className="w-9 h-9 bg-primary-tint1 border border-primary-blue rounded-full flex items-center justify-center"
            >
              <SwapIcon className="text-primary-blue w-4 h-4 rotate-90" />
            </button>
          </div>

          <div>
            <AirportSelect
              value={searchData.destination}
              onChange={(code) => updateField('destination', code)}
              airports={activeAirports}
              placeholder="مقصد"
              searchPlaceholder="جستجوی مقصد"
              error={errors.destination}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className={tripType !== 'roundtrip' ? 'col-span-2' : ''}>
              <PersianDatePicker
                value={searchData.departureDate}
                onChange={(value) => updateField('departureDate', value)}
                placeholder="تاریخ رفت"
                required
              />
              {errors.departureDate && <p className="text-xs text-status-error mt-1">{errors.departureDate}</p>}
            </div>
            {tripType === 'roundtrip' && (
              <PersianDatePicker
                value={searchData.returnDate}
                onChange={(value) => updateField('returnDate', value)}
                placeholder="تاریخ برگشت"
                minDate={searchData.departureDate}
              />
            )}
            <select
              value={searchData.passengers}
              onChange={(e) => updateField('passengers', parseInt(e.target.value))}
              className="h-12 px-3 border border-neutral-gray3 rounded-lg text-sm input-focus"
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>{n} مسافر</option>
              ))}
            </select>
            <select
              value={searchData.flightClass}
              onChange={(e) => updateField('flightClass', e.target.value as SearchData['flightClass'])}
              className="h-12 px-3 border border-neutral-gray3 rounded-lg text-sm input-focus"
            >
              <option value="economy">اقتصادی</option>
              <option value="business">بیزینس</option>
              <option value="first">فرست</option>
            </select>
          </div>

          <Button type="submit" fullWidth>
            <span>جستجوی پرواز</span>
            <PlaneIcon className="w-4 h-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}
