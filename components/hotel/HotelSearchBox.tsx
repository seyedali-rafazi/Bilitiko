"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { HotelIcon, SearchIcon } from "@/components/icons/BilitikoIcons";
import Tabs from "@/components/ui/Tabs";
import Button from "@/components/ui/Button";
import PersianDatePicker from "@/components/ui/PersianDatePicker";
import AirportSelect from "@/components/ui/AirportSelect";
import { HOTEL_CITIES } from "@/lib/constants";
import { getDefaultDepartureDate } from "@/lib/search-utils";
import { toPersianNum } from "@/lib/utils";

function getTomorrowIso(): string {
  const d = new Date(Date.now() + 86400000);
  return d.toISOString().split("T")[0];
}

const stayTabs = [
  {
    id: "all",
    label: "هتل و اقامتگاه",
    icon: <HotelIcon className="w-4 h-4" />,
  },
  {
    id: "villa",
    label: "ویلا و بوم‌گردی",
    icon: <HotelIcon className="w-4 h-4" />,
  },
];

interface HotelSearchBoxProps {
  onStayTypeChange?: (stayType: "all" | "villa") => void;
}

export default function HotelSearchBox({
  onStayTypeChange,
}: HotelSearchBoxProps = {}) {
  const router = useRouter();
  const [stayType, setStayType] = useState<"all" | "villa">("all");
  const [city, setCity] = useState("mashhad");
  const [checkIn, setCheckIn] = useState(getDefaultDepartureDate());
  const [checkOut, setCheckOut] = useState(getTomorrowIso());
  const [guests, setGuests] = useState(2);
  const [error, setError] = useState<string | undefined>();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!city) {
      setError("شهر مقصد را انتخاب کنید");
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
    <div className="container mx-auto px-4 -mt-10 lg:-mt-16 relative z-20 mb-12">
      <div className="bg-white rounded-xl border border-neutral-gray2 search-box-shadow p-5 lg:p-6 max-w-[1226px] mx-auto">
        <div className="flex items-center justify-between gap-4 mb-5 pb-4 border-b border-neutral-gray2 flex-wrap">
          <Tabs
            tabs={stayTabs}
            activeTab={stayType}
            onChange={(id) => {
              const next = id as "all" | "villa";
              setStayType(next);
              onStayTypeChange?.(next);
            }}
          />
          <span className="text-xs font-medium text-primary-blue bg-primary-tint1 border border-primary-tint5/70 px-3 py-1.5 rounded-lg">
            مقایسه زنده هتل، ویلا و اقامتگاه
          </span>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="lg:col-span-1">
              <AirportSelect
                label="مقصد یا شهر"
                value={city}
                onChange={(code) => {
                  setCity(code);
                  setError(undefined);
                }}
                airports={HOTEL_CITIES}
                placeholder="انتخاب شهر مقصد"
                searchPlaceholder="جستجوی شهر (مشهد، کیش، تهران...)"
                emptyText="شهری یافت نشد"
                showCode={false}
                iconType="hotel"
                error={error}
              />
            </div>

            <div>
              <PersianDatePicker
                label="تاریخ ورود"
                value={checkIn}
                onChange={(value) => {
                  setCheckIn(value);
                  if (checkOut && value >= checkOut) {
                    const next = new Date(new Date(value).getTime() + 86400000)
                      .toISOString()
                      .split("T")[0];
                    setCheckOut(next);
                  }
                }}
                required
                disablePastDates
              />
            </div>

            <div>
              <PersianDatePicker
                label="تاریخ خروج"
                value={checkOut}
                onChange={setCheckOut}
                minDate={checkIn}
                required
              />
            </div>

            <div>
              <label className="field-label">تعداد نفرات</label>
              <select
                value={guests}
                onChange={(e) => setGuests(parseInt(e.target.value))}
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
              <span>جستجوی هتل</span>
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
