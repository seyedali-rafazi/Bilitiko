"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  BusIcon,
  SwapIcon,
  SearchIcon,
  TrainIcon,
  type BilitikoIcon,
} from "@/components/icons/BilitikoIcons";
import Tabs from "@/components/ui/Tabs";
import Button from "@/components/ui/Button";
import PersianDatePicker from "@/components/ui/PersianDatePicker";
import AirportSelect from "@/components/ui/AirportSelect";
import { BUS_CITIES, TRAIN_CITIES } from "@/lib/constants";
import {
  addSearchHistory,
  buildTripSearchUrl,
  getDefaultDepartureDate,
  validateFlightSearch,
  type FlightSearchErrors,
} from "@/lib/search-utils";
import { toPersianNum } from "@/lib/utils";
import type { SearchData, TripType } from "@/lib/types";

type TransportMode = "bus" | "train";

const MODE_CONFIG: Record<
  TransportMode,
  {
    icon: BilitikoIcon;
    label: string;
    path: "/bus/results" | "/train/results";
    emptyText: string;
    badge: string;
  }
> = {
  bus: {
    icon: BusIcon,
    label: "جستجوی اتوبوس",
    path: "/bus/results",
    emptyText: "شهری یافت نشد",
    badge: "اتوبوس VIP و معمولی",
  },
  train: {
    icon: TrainIcon,
    label: "جستجوی قطار",
    path: "/train/results",
    emptyText: "ایستگاهی یافت نشد",
    badge: "قطار ۵ ستاره، فدک و رجا",
  },
};

interface TripSearchBoxProps {
  mode: TransportMode;
  onTripTypeChange?: (tripType: TripType) => void;
}

export default function TripSearchBox({
  mode,
  onTripTypeChange,
}: TripSearchBoxProps) {
  const router = useRouter();
  const config = MODE_CONFIG[mode];
  const Icon = config.icon;
  const activeCities = mode === "bus" ? BUS_CITIES : TRAIN_CITIES;

  const tripTabs = [
    {
      id: "roundtrip",
      label: "رفت و برگشت",
      icon: <Icon className="w-4 h-4" />,
    },
    {
      id: "oneway",
      label: "رفت",
      icon: <Icon className="w-4 h-4" />,
    },
  ];

  const [tripType, setTripType] = useState<TripType>("oneway");
  const [errors, setErrors] = useState<FlightSearchErrors>({});
  const [searchData, setSearchData] = useState<SearchData>({
    origin: "",
    destination: "",
    departureDate: getDefaultDepartureDate(),
    returnDate: "",
    passengers: 1,
    flightClass: "economy",
  });

  const updateField = <K extends keyof SearchData>(
    key: K,
    value: SearchData[K]
  ) => {
    setSearchData((prev) => ({ ...prev, [key]: value }));
    if (key === "origin" || key === "destination" || key === "departureDate") {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const swapCities = () => {
    setSearchData((s) => ({
      ...s,
      origin: s.destination,
      destination: s.origin,
    }));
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
    <div className="container mx-auto px-4 -mt-10 lg:-mt-16 relative z-20 mb-12">
      <div className="bg-white rounded-xl border border-neutral-gray2 search-box-shadow p-5 lg:p-6 max-w-[1226px] mx-auto">
        <div className="flex items-center justify-between gap-4 mb-5 pb-4 border-b border-neutral-gray2 flex-wrap">
          <Tabs
            tabs={tripTabs}
            activeTab={tripType}
            onChange={(id) => {
              const next = id as TripType;
              setTripType(next);
              onTripTypeChange?.(next);
            }}
          />
          <span className="text-xs font-medium text-primary-blue bg-primary-tint1 border border-primary-tint5/70 px-3 py-1.5 rounded-lg">
            {config.badge} — جستجوی زنده
          </span>
        </div>

        <form onSubmit={handleSearch} noValidate className="space-y-5">
          <div
            className={`grid grid-cols-1 md:grid-cols-2 ${
              tripType === "roundtrip" ? "lg:grid-cols-5" : "lg:grid-cols-4"
            } gap-4`}
          >
            <div className="lg:col-span-1">
              <AirportSelect
                label="مبدا"
                value={searchData.origin}
                onChange={(code) => updateField("origin", code)}
                airports={activeCities}
                placeholder="انتخاب شهر"
                searchPlaceholder="جستجوی شهر مبدا"
                emptyText={config.emptyText}
                showCode={false}
                iconType={mode}
                error={errors.origin}
              />
            </div>

            <div className="lg:col-span-1 relative">
              <AirportSelect
                label="مقصد"
                value={searchData.destination}
                onChange={(code) => updateField("destination", code)}
                airports={activeCities}
                placeholder="انتخاب شهر"
                searchPlaceholder="جستجوی شهر مقصد"
                emptyText={config.emptyText}
                showCode={false}
                iconType={mode}
                error={errors.destination}
              />
              <button
                type="button"
                onClick={swapCities}
                aria-label="جابجایی مبدا و مقصد"
                className="absolute -right-6 top-[calc(50%+10px)] -translate-y-1/2 w-8 h-8 bg-primary-tint1 border border-primary-blue rounded-full flex items-center justify-center hover:bg-primary-tint5 transition-colors z-10 hidden lg:flex"
              >
                <SwapIcon className="text-primary-blue w-3.5 h-3.5" />
              </button>
            </div>

            <div>
              <PersianDatePicker
                label="تاریخ رفت"
                value={searchData.departureDate}
                onChange={(value) => updateField("departureDate", value)}
                required
                disablePastDates
              />
              {errors.departureDate && (
                <p className="text-xs text-status-error mt-1">
                  {errors.departureDate}
                </p>
              )}
            </div>

            {tripType === "roundtrip" && (
              <div>
                <PersianDatePicker
                  label="تاریخ برگشت"
                  value={searchData.returnDate}
                  onChange={(value) => updateField("returnDate", value)}
                  minDate={searchData.departureDate}
                />
              </div>
            )}

            <div>
              <label className="field-label">مسافران</label>
              <select
                value={searchData.passengers}
                onChange={(e) =>
                  updateField("passengers", parseInt(e.target.value))
                }
                className="search-field appearance-none cursor-pointer"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                  <option key={num} value={num}>
                    {toPersianNum(num)} نفر
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex justify-end">
            <Button type="submit" size="lg" className="min-w-[180px] gap-2">
              <SearchIcon className="w-4 h-4" />
              <span>{config.label}</span>
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
