"use client";

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import TransportCard from "@/components/transport/TransportCard";
import MobileTransportCard from "@/components/transport/MobileTransportCard";
import TransportToolbar from "@/components/transport/TransportToolbar";
import TransportFiltersSidebar from "@/components/transport/TransportFiltersSidebar";
import TransportResultsHeader from "@/components/transport/TransportResultsHeader";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { getPriceBounds, getUniqueCompanies } from "@/lib/transport-utils";
import { getDefaultDepartureDate } from "@/lib/search-utils";
import { useTransportDatePrices, useTransportSearch } from "@/hooks/queries";
import { toPersianNum } from "@/lib/utils";
import { format as formatJalali } from "date-fns-jalali";
import type { TransportMode } from "@/lib/seo/transport-routes";

interface TransportRouteClientProps {
  mode: TransportMode;
  slug: string;
  originName: string;
  destinationName: string;
}

function TransportRouteResults({
  mode,
  slug,
  originName,
  destinationName,
}: TransportRouteClientProps) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const urlDate = searchParams.get("departureDate");
  const passengersParam = searchParams.get("passengers");
  const passengerCount = Number(passengersParam || "1") || 1;

  const [activeDate, setActiveDate] = useState<string>(() => urlDate || "");
  const [sort, setSort] = useState("cheapest");
  const [selectedCompanies, setSelectedCompanies] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, Infinity]);

  useEffect(() => {
    setActiveDate(urlDate || getDefaultDepartureDate());
  }, [urlDate]);

  const modeLabel = mode === "bus" ? "اتوبوس" : "قطار";
  const modePlural = mode === "bus" ? "سرویس اتوبوس" : "قطار";
  const searchPath = mode === "bus" ? "/bus" : "/train";

  const {
    data: allTrips = [],
    isLoading,
    error,
  } = useTransportSearch({
    transport_type: mode,
    origin: originName,
    destination: destinationName,
    departureDate: activeDate || null,
    passengers: passengerCount,
  });

  const dateStrip = useTransportDatePrices({
    transport_type: mode,
    origin: originName,
    destination: destinationName,
    centerDate: activeDate || null,
    passengers: passengerCount,
    enabled: Boolean(activeDate) && !isLoading,
  });

  const fetchError = error
    ? error instanceof Error
      ? error.message
      : `خطا در دریافت لیست ${modeLabel}‌ها`
    : "";

  const { min: minPrice, max: maxPrice } = useMemo(
    () => getPriceBounds(allTrips),
    [allTrips],
  );

  const companies = useMemo(() => getUniqueCompanies(allTrips), [allTrips]);

  useEffect(() => {
    if (allTrips.length > 0) setPriceRange([minPrice, maxPrice]);
  }, [minPrice, maxPrice, allTrips.length]);

  const toggleCompany = useCallback((company: string) => {
    setSelectedCompanies((prev) =>
      prev.includes(company)
        ? prev.filter((c) => c !== company)
        : [...prev, company],
    );
  }, []);

  const trips = useMemo(() => {
    let list = [...allTrips];

    if (selectedCompanies.length > 0) {
      list = list.filter((t) => selectedCompanies.includes(t.company));
    }
    if (priceRange[0] > 0 || priceRange[1] < Infinity) {
      list = list.filter(
        (t) => t.price >= priceRange[0] && t.price <= priceRange[1],
      );
    }

    if (sort === "cheapest") list.sort((a, b) => a.price - b.price);
    if (sort === "earliest")
      list.sort((a, b) => a.departureTime.localeCompare(b.departureTime));
    if (sort === "latest")
      list.sort((a, b) => b.departureTime.localeCompare(a.departureTime));
    return list;
  }, [sort, selectedCompanies, priceRange, allTrips]);

  const handleSelectTrip = useCallback(
    (tripId: number) => {
      const trip = allTrips.find((t) => t._id === tripId);
      if (trip?.bookingUrl) {
        window.open(trip.bookingUrl, "_blank", "noopener,noreferrer");
      }
    },
    [allTrips],
  );

  const handleDateSelect = useCallback(
    (date: string) => {
      setActiveDate(date);
      const params = new URLSearchParams(window.location.search);
      params.set("departureDate", date);
      window.history.replaceState(
        null,
        "",
        `/${mode}/${slug}?${params.toString()}`,
      );
    },
    [mode, slug],
  );

  const formattedJalaliDate = useMemo(() => {
    if (!activeDate) return "";
    try {
      return toPersianNum(formatJalali(new Date(activeDate), "yyyy/MM/dd"));
    } catch {
      return activeDate;
    }
  }, [activeDate]);

  return (
    <section
      aria-label={`نتایج زنده ${modeLabel} ${originName} به ${destinationName}`}
      className="mb-10"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 lg:px-0 mb-3">
        <div className="text-xs lg:text-sm text-neutral-gray6">
          {formattedJalaliDate ? (
            <span>
              نمایش سرویس‌های {modeLabel}{" "}
              <strong className="text-neutral-gray9">
                {originName} به {destinationName}
              </strong>{" "}
              برای تاریخ{" "}
              <strong className="text-neutral-gray9">
                {formattedJalaliDate}
              </strong>
            </span>
          ) : (
            <span>در حال آماده‌سازی جستجوی زنده {modeLabel}…</span>
          )}
        </div>
        {!isLoading && trips.length > 0 && (
          <span className="text-xs font-medium text-primary-blue bg-primary-tint1 px-3 py-1 rounded-full">
            {toPersianNum(trips.length)} {modePlural} موجود
          </span>
        )}
      </div>

      <TransportToolbar
        sort={sort}
        onSortChange={setSort}
        trips={allTrips}
        filteredCount={trips.length}
        selectedCompanies={selectedCompanies}
        priceRange={priceRange}
        departureDate={activeDate || null}
        onCompanyToggle={toggleCompany}
        onPriceRangeChange={setPriceRange}
        dateStrip={dateStrip}
        onDateSelect={handleDateSelect}
        type={mode}
        companies={companies}
      />

      <div className="flex gap-4 lg:gap-6 px-4 lg:px-0">
        <TransportFiltersSidebar
          trips={allTrips}
          filteredCount={trips.length}
          selectedCompanies={selectedCompanies}
          priceRange={priceRange}
          departureDate={activeDate || null}
          onCompanyToggle={toggleCompany}
          onPriceRangeChange={setPriceRange}
          type={mode}
          companies={companies}
        />

        <div className="flex-1 lg:w-[80%] min-w-0 min-h-[360px] [overflow-anchor:none]">
          <TransportResultsHeader
            sort={sort}
            onSortChange={setSort}
            dateStrip={dateStrip}
            onDateSelect={handleDateSelect}
          />

          {!activeDate || isLoading ? (
            <div className="bg-white border border-neutral-gray2 rounded-xl py-16">
              <LoadingSpinner
                message={`در حال جستجوی زنده ${modeLabel} ${originName} به ${destinationName}…`}
              />
            </div>
          ) : fetchError ? (
            <div className="bg-white border border-neutral-gray2 rounded-xl p-10 text-center">
              <div className="text-4xl mb-3">⚠️</div>
              <p className="text-base lg:text-lg font-bold text-neutral-gray8 mb-2">
                خطا در دریافت اطلاعات
              </p>
              <p className="text-sm text-neutral-gray6 mb-5">{fetchError}</p>
              <button
                type="button"
                onClick={() => router.push(searchPath)}
                className="bg-primary-blue text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-primary-shade1 transition-colors"
              >
                جستجوی تاریخ یا مسیر دیگر
              </button>
            </div>
          ) : trips.length === 0 ? (
            <div className="bg-white border border-neutral-gray2 rounded-xl p-10 text-center">
              <p className="text-base lg:text-lg font-bold text-neutral-gray8 mb-2">
                برای این تاریخ {modeLabel} با ظرفیت خالی یافت نشد
              </p>
              <p className="text-sm text-neutral-gray6 mb-5">
                می‌توانید از نوار تقویم قیمتی در بالا روزهای دیگر را انتخاب کنید
                یا فیلترها را تغییر دهید.
              </p>
              <button
                type="button"
                onClick={() => router.push(searchPath)}
                className="bg-primary-blue text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-primary-shade1 transition-colors"
              >
                جستجوی جدید
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {trips.map((trip, index) => (
                <div
                  key={`${trip.providerSlug ?? "p"}-${trip._id}-${index}`}
                >
                  <div className="hidden lg:block">
                    <TransportCard
                      trip={trip}
                      index={index}
                      onSelect={handleSelectTrip}
                      type={mode}
                    />
                  </div>
                  <MobileTransportCard
                    trip={trip}
                    onSelect={handleSelectTrip}
                    type={mode}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default function TransportRouteClient(props: TransportRouteClientProps) {
  const modeLabel = props.mode === "bus" ? "اتوبوس" : "قطار";
  return (
    <Suspense
      fallback={
        <div className="bg-white border border-neutral-gray2 rounded-xl py-16 mb-10">
          <LoadingSpinner
            message={`در حال بارگذاری ${modeLabel} ${props.originName} به ${props.destinationName}…`}
          />
        </div>
      }
    >
      <TransportRouteResults {...props} />
    </Suspense>
  );
}
