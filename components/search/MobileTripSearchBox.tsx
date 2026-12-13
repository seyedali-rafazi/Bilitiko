'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { BusIcon, SwapIcon, TrainIcon, type BilitikoIcon } from '@/components/icons/BilitikoIcons';
import Button from '@/components/ui/Button';
import PersianDatePicker from '@/components/ui/PersianDatePicker';
import AirportSelect from '@/components/ui/AirportSelect';
import { BUS_CITIES, TRAIN_CITIES } from '@/lib/constants';
import {
  addSearchHistory,
  buildTripSearchUrl,
  getDefaultDepartureDate,
  validateFlightSearch,
  type FlightSearchErrors,
} from '@/lib/search-utils';
import { toPersianNum } from '@/lib/utils';
import type { SearchData, TripType } from '@/lib/types';

type TransportMode = 'bus' | 'train';

const MODE_CONFIG: Record<
  TransportMode,
  { icon: BilitikoIcon; label: string; path: '/bus/results' | '/train/results'; emptyText: string }
> = {
  bus: { icon: BusIcon, label: 'جستجوی اتوبوس', path: '/bus/results', emptyText: 'شهری یافت نشد' },
  train: { icon: TrainIcon, label: 'جستجوی قطار', path: '/train/results', emptyText: 'ایستگاهی یافت نشد' },
};

const tripTypes: { id: TripType; label: string }[] = [
  { id: 'oneway', label: 'رفت' },
  { id: 'roundtrip', label: 'رفت و برگشت' },
];

interface MobileTripSearchBoxProps {
  mode: TransportMode;
  onTripTypeChange?: (tripType: TripType) => void;
}

export default function MobileTripSearchBox({
  mode,
  onTripTypeChange,
}: MobileTripSearchBoxProps) {
  const router = useRouter();
  const config = MODE_CONFIG[mode];
  const Icon = config.icon;
  const activeCities = mode === 'bus' ? BUS_CITIES : TRAIN_CITIES;

  const [tripType, setTripType] = useState<TripType>('oneway');
  const [errors, setErrors] = useState<FlightSearchErrors>({});
  const [searchData, setSearchData] = useState<SearchData>({
    origin: '',
    destination: '',
    departureDate: getDefaultDepartureDate(),
    returnDate: '',
    passengers: 1,
    flightClass: 'economy',
  });

  const updateField = <K extends keyof SearchData>(key: K, value: SearchData[K]) => {
    setSearchData((prev) => ({ ...prev, [key]: value }));
    if (key === 'origin' || key === 'destination' || key === 'departureDate') {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const swapCities = () => {
    setSearchData((s) => ({ ...s, origin: s.destination, destination: s.origin }));
    setErrors((prev) => ({ ...prev, origin: undefined, destination: undefined }));
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateFlightSearch(searchData);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    if (searchData.origin && searchData.destination) {
      addSearchHistory(`${searchData.origin} به ${searchData.destination}`);
    }
    router.push(buildTripSearchUrl(config.path, searchData, tripType));
  };

  return (
    <div className="px-4 -mt-6 relative z-10 mb-6 lg:hidden">
      <div className="bg-white rounded-xl border border-neutral-gray2 search-box-shadow p-4">
        <div className="flex gap-2 mb-4 overflow-x-auto">
          {tripTypes.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setTripType(t.id);
                onTripTypeChange?.(t.id);
              }}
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

        <form onSubmit={handleSearch} noValidate className="space-y-3">
          <AirportSelect
            value={searchData.origin}
            onChange={(code) => updateField('origin', code)}
            airports={activeCities}
            placeholder="مبدا"
            searchPlaceholder="جستجوی شهر مبدا"
            emptyText={config.emptyText}
            showCode={false}
            iconType={mode}
            error={errors.origin}
          />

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

          <AirportSelect
            value={searchData.destination}
            onChange={(code) => updateField('destination', code)}
            airports={activeCities}
            placeholder="مقصد"
            searchPlaceholder="جستجوی شهر مقصد"
            emptyText={config.emptyText}
            showCode={false}
            iconType={mode}
            error={errors.destination}
          />

          <div className="grid grid-cols-2 gap-3">
            <div className={tripType !== 'roundtrip' ? 'col-span-1' : ''}>
              <PersianDatePicker
                value={searchData.departureDate}
                onChange={(value) => updateField('departureDate', value)}
                placeholder="تاریخ رفت"
                required
                disablePastDates
              />
              {errors.departureDate && (
                <p className="text-xs text-status-error mt-1">{errors.departureDate}</p>
              )}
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
                <option key={n} value={n}>
                  {toPersianNum(n)} مسافر
                </option>
              ))}
            </select>
          </div>

          <Button type="submit" fullWidth className="gap-2">
            <span>{config.label}</span>
            <Icon className="w-4 h-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}
