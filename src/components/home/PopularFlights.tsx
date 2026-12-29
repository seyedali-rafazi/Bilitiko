"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeftIcon, PlaneIcon } from "@/components/icons/BilitikoIcons";
import { POPULAR_FLIGHTS } from "@/lib/constants";
import { buildFlightSearchUrl, getDefaultDepartureDate } from "@/lib/search-utils";

const CITIES = ["تهران", "مشهد", "اصفهان", "کیش"] as const;

const DESTINATION_IMAGES: Record<string, string> = {
  THR: "/destinations/tehran.jpg",
  MHD: "/destinations/mashhad.jpg",
  KIH: "/destinations/kish.jpg",
  SYZ: "/destinations/shiraz.jpg",
  IFN: "/destinations/isfahan.jpg",
  DXB: "/dubai.webp",
  IST: "/turkey.webp",
};

const DESTINATION_META: Record<
  string,
  { subtitle: string; badge?: string }
> = {
  THR: { subtitle: "پایتخت و قلب تجاری ایران", badge: "پرتردد" },
  MHD: { subtitle: "سفر زیارتی و سیاحتی", badge: "پرطرفدارترین" },
  KIH: { subtitle: "سواحل فیروزه‌ای خلیج فارس", badge: "پرطرفدارترین" },
  SYZ: { subtitle: "شهر باغ‌ها و تاریخ" },
  IFN: { subtitle: "معماری اصیل و نصف جهان" },
};

export default function PopularFlights() {
  const router = useRouter();
  const [activeCity, setActiveCity] = useState<(typeof CITIES)[number]>("تهران");

  const displayFlights = POPULAR_FLIGHTS.filter((f) => f.from === activeCity);

  const openFlight = (fromCode: string, toCode: string) => {
    const today = getDefaultDepartureDate();
    router.push(
      buildFlightSearchUrl({
        origin: fromCode,
        destination: toCode,
        departureDate: today,
        passengers: 1,
        flightClass: "economy",
      })
    );
  };

  return (
    <section className="container mx-auto px-4 mb-14 max-w-[1224px]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 lg:mb-8">
        <div>
          <h2 className="text-xl lg:text-2xl font-bold text-neutral-gray9 tracking-tight">
            پرطرفدارترین پروازهای داخلی
          </h2>
          <p className="text-xs lg:text-sm text-neutral-gray6 mt-1">
            مسیر مورد نظرتان را انتخاب کنید و پروازهای موجود را مشاهده کنید
          </p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-neutral-gray1 border border-neutral-gray2 self-start sm:self-auto">
          {CITIES.map((city) => {
            const isActive = activeCity === city;
            return (
              <button
                key={city}
                type="button"
                onClick={() => setActiveCity(city)}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-blue/40 ${
                  isActive
                    ? "bg-white text-primary-blue font-bold shadow-sm border border-primary-tint5/60"
                    : "text-neutral-gray7 hover:text-neutral-gray9 border border-transparent"
                }`}
              >
                {city}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {displayFlights.map((flight) => {
          const imageSrc =
            DESTINATION_IMAGES[flight.toCode] || flight.image;
          const meta = DESTINATION_META[flight.toCode];

          return (
            <button
              key={`${flight.fromCode}-${flight.toCode}`}
              type="button"
              onClick={() => openFlight(flight.fromCode, flight.toCode)}
              style={{ minHeight: 256 }}
              className="group relative flex flex-col justify-between h-64 w-full rounded-2xl overflow-hidden text-right bg-slate-900 shadow-sm hover:shadow-xl transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-blue focus-visible:ring-offset-2"
            >
              {/* Full-bleed destination photography */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imageSrc}
                alt={`پرواز ${flight.from} به ${flight.to}`}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Editorial gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-slate-950/15 transition-opacity duration-300 group-hover:from-slate-950/95" />

              {/* Top route pills (normal flow so card height never collapses) */}
              <div className="relative z-10 w-full p-4 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-[11px] font-medium text-white">
                  <PlaneIcon className="w-3.5 h-3.5 rotate-180" />
                  <span>{meta?.badge || "پرواز مستقیم"}</span>
                </span>
                <span
                  dir="ltr"
                  className="px-2.5 py-1 rounded-full bg-black/35 backdrop-blur-md border border-white/15 text-[11px] font-semibold tracking-wider text-white/95"
                >
                  {flight.fromCode} → {flight.toCode}
                </span>
              </div>

              {/* Bottom destination info & CTA */}
              <div className="relative z-10 w-full p-4 flex flex-col gap-2.5">
                <div>
                  <div className="text-xs text-white/80 mb-0.5">
                    پرواز {flight.from} به
                  </div>
                  <h3 className="text-xl font-bold text-white leading-tight">
                    {flight.to}
                  </h3>
                  {meta?.subtitle && (
                    <p className="text-xs text-white/75 mt-1 line-clamp-1">
                      {meta.subtitle}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between pt-2.5 border-t border-white/15 text-xs font-medium text-white/90 group-hover:text-white">
                  <span>مشاهده پروازها</span>
                  <span className="w-7 h-7 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center transition-all duration-300 group-hover:bg-primary-blue group-hover:-translate-x-0.5">
                    <ArrowLeftIcon className="w-3.5 h-3.5 text-white" />
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
