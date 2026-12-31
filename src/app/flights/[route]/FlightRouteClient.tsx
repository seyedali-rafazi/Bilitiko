"use client";

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import FlightCard from "@/components/flights/FlightCard";
import MobileFlightCard from "@/components/flights/MobileFlightCard";
import FlightToolbar from "@/components/flights/FlightToolbar";
import FlightFiltersSidebar from "@/components/flights/FlightFiltersSidebar";
import FlightResultsHeader from "@/components/flights/FlightResultsHeader";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { getPriceBounds } from "@/lib/flight-utils";
import { getDefaultDepartureDate } from "@/lib/search-utils";
import { useFlightDatePrices, useFlightSearch } from "@/hooks/queries";
import { toPersianNum } from "@/lib/utils";
import { format as formatJalali } from "date-fns-jalali";

interface FlightRouteClientProps {
  slug: string;
  originCode: string;
  destinationCode: string;
  originName: string;
  destinationName: string;
}

function FlightRouteResults({
  slug,
  originCode,
  destinationCode,
  originName,
  destinationName,
}: FlightRouteClientProps) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const urlDate = searchParams.get("departureDate");
  const passengersParam = searchParams.get("passengers");
  const flightClass = searchParams.get("flightClass") || "economy";
  const passengerCount = Number(passengersParam || "1") || 1;

  const [activeDate, setActiveDate] = useState<string>(() => urlDate || "");
  const [sort, setSort] = useState("cheapest");
  const [selectedAirlines, setSelectedAirlines] = useState<string[]>([]);
  const [selectedStops, setSelectedStops] = useState<number[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, Infinity]);

  useEffect(() => {
    setActiveDate(urlDate || getDefaultDepartureDate());
  }, [urlDate]);

  const {
    data: allFlights = [],
    isLoading,
    error,
  } = useFlightSearch({
    origin: originCode,
    destination: destinationCode,
    departureDate: activeDate || null,
    flightClass,
    passengers: passengerCount,
  });

  const dateStrip = useFlightDatePrices({
    origin: originCode,
    destination: destinationCode,
    centerDate: activeDate || null,
    flightClass,
    passengers: passengerCount,
    enabled: Boolean(activeDate) && !isLoading,
  });

  const fetchError = error
    ? error instanceof Error
      ? error.message
      : "خطا در دریافت پروازها"
    : "";

  const { min: minPrice, max: maxPrice } = useMemo(
    () => getPriceBounds(allFlights),
    [allFlights],
  );

  useEffect(() => {
    if (allFlights.length > 0) setPriceRange([minPrice, maxPrice]);
  }, [minPrice, maxPrice, allFlights.length]);

  const toggleAirline = useCallback((airline: string) => {
    setSelectedAirlines((prev) =>
      prev.includes(airline)
        ? prev.filter((a) => a !== airline)
        : [...prev, airline],
    );
  }, []);

  const toggleStops = useCallback((stops: number) => {
    setSelectedStops((prev) =>
      prev.includes(stops) ? prev.filter((s) => s !== stops) : [...prev, stops],
    );
  }, []);

  const flights = useMemo(() => {
    let list = [...allFlights];

    if (selectedAirlines.length > 0) {
      list = list.filter((f) => selectedAirlines.includes(f.airline));
    }
    if (selectedStops.length > 0) {
      list = list.filter((f) => selectedStops.includes(f.stops));
    }
    if (priceRange[0] > 0 || priceRange[1] < Infinity) {
      list = list.filter(
        (f) => f.price >= priceRange[0] && f.price <= priceRange[1],
      );
    }

    if (sort === "cheapest") list.sort((a, b) => a.price - b.price);
    if (sort === "earliest")
      list.sort((a, b) => a.departureTime.localeCompare(b.departureTime));
    if (sort === "latest")
      list.sort((a, b) => b.departureTime.localeCompare(a.departureTime));
    return list;
  }, [sort, selectedAirlines, selectedStops, priceRange, allFlights]);

  const handleSelectFlight = (flightId: number) => {
    const flight = allFlights.find((f) => f._id === flightId);
    if (flight?.bookingUrl) {
      window.open(flight.bookingUrl, "_blank", "noopener,noreferrer");
    }
  };

  const handleDateSelect = useCallback(
    (date: string) => {
      setActiveDate(date);
      const params = new URLSearchParams(window.location.search);
      params.set("departureDate", date);
      window.history.replaceState(
        null,
        "",
        `/flights/${slug}?${params.toString()}`,
      );
    },
    [slug],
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
      aria-label={`نتایج زنده پرواز ${originName} به ${destinationName}`}
      className="mb-10"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 lg:px-0 mb-3">
        <div className="text-xs lg:text-sm text-neutral-gray6">
          {formattedJalaliDate ? (
            <span>
              نمایش پروازهای{" "}
              <strong className="text-neutral-gray9">
                {originName} به {destinationName}
              </strong>{" "}
              برای تاریخ{" "}
              <strong className="text-neutral-gray9">
                {formattedJalaliDate}
              </strong>
            </span>
          ) : (
            <span>در حال آماده‌سازی جستجوی زنده پروازها…</span>
          )}
        </div>
        {!isLoading && flights.length > 0 && (
          <span className="text-xs font-medium text-primary-blue bg-primary-tint1 px-3 py-1 rounded-full">
            {toPersianNum(flights.length)} پرواز موجود
          </span>
        )}
      </div>

      <FlightToolbar
        sort={sort}
        onSortChange={setSort}
        flights={allFlights}
        filteredCount={flights.length}
        selectedAirlines={selectedAirlines}
        selectedStops={selectedStops}
        priceRange={priceRange}
        departureDate={activeDate || null}
        onAirlineToggle={toggleAirline}
        onStopsToggle={toggleStops}
        onPriceRangeChange={setPriceRange}
        dateStrip={dateStrip}
        onDateSelect={handleDateSelect}
      />

      <div className="flex gap-4 lg:gap-6 px-4 lg:px-0">
        <FlightFiltersSidebar
          flights={allFlights}
          filteredCount={flights.length}
          selectedAirlines={selectedAirlines}
          selectedStops={selectedStops}
          priceRange={priceRange}
          departureDate={activeDate || null}
          onAirlineToggle={toggleAirline}
          onStopsToggle={toggleStops}
          onPriceRangeChange={setPriceRange}
        />

        <div className="flex-1 lg:w-[80%] min-w-0 min-h-[380px] [overflow-anchor:none]">
          <FlightResultsHeader
            sort={sort}
            onSortChange={setSort}
            dateStrip={dateStrip}
            onDateSelect={handleDateSelect}
          />

          {!activeDate || isLoading ? (
            <div className="bg-white border border-neutral-gray2 rounded-xl py-16">
              <LoadingSpinner
                message={`در حال جستجوی زنده پروازهای ${originName} به ${destinationName}…`}
              />
            </div>
          ) : fetchError ? (
            <div className="bg-white border border-neutral-gray2 rounded-xl p-10 text-center">
              <div className="text-4xl mb-3">⚠️</div>
              <p className="text-base lg:text-lg font-bold text-neutral-gray8 mb-2">
                خطا در دریافت پروازها
              </p>
              <p className="text-sm text-neutral-gray6 mb-5">{fetchError}</p>
              <button
                type="button"
                onClick={() => router.push("/")}
                className="bg-primary-blue text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-primary-shade1 transition-colors"
              >
                جستجوی تاریخ یا مسیر دیگر
              </button>
            </div>
          ) : flights.length === 0 ? (
            <div className="bg-white border border-neutral-gray2 rounded-xl p-10 text-center">
              <p className="text-base lg:text-lg font-bold text-neutral-gray8 mb-2">
                برای این تاریخ پروازی یافت نشد
              </p>
              <p className="text-sm text-neutral-gray6 mb-5">
                می‌توانید از نوار تقویم قیمتی در بالا روزهای دیگر را انتخاب کنید
                یا فیلترها را تغییر دهید.
              </p>
              <button
                type="button"
                onClick={() => router.push("/")}
                className="bg-primary-blue text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-primary-shade1 transition-colors"
              >
                جستجوی جدید
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {flights.map((flight, index) => (
                <div
                  key={`${flight.providerSlug ?? "p"}-${flight._id}-${index}`}
                >
                  <div className="hidden lg:block">
                    <FlightCard
                      flight={flight}
                      index={index}
                      onSelect={handleSelectFlight}
                    />
                  </div>
                  <MobileFlightCard
                    flight={flight}
                    onSelect={handleSelectFlight}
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

export default function FlightRouteClient(props: FlightRouteClientProps) {
  return (
    <Suspense
      fallback={
        <div className="bg-white border border-neutral-gray2 rounded-xl py-16 mb-10">
          <LoadingSpinner
            message={`در حال بارگذاری پروازهای ${props.originName} به ${props.destinationName}…`}
          />
        </div>
      }
    >
      <FlightRouteResults {...props} />
    </Suspense>
  );
}
