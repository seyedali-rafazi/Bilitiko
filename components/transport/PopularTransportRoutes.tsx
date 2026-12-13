"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeftIcon, BusIcon, TrainIcon } from "@/components/icons/BilitikoIcons";
import { buildTripSearchUrl, getDefaultDepartureDate } from "@/lib/search-utils";

const ORIGIN_TABS = ["تهران", "مشهد", "اصفهان", "شیراز"] as const;

interface PopularRouteItem {
  from: string;
  to: string;
  image: string;
  subtitle: string;
  badge?: string;
}

const CITY_META: Record<string, { image: string; subtitle: string; badge?: string }> = {
  تهران: { image: "/destinations/tehran.jpg", subtitle: "پایتخت و قلب تجاری ایران", badge: "پرتردد" },
  مشهد: { image: "/destinations/mashhad.jpg", subtitle: "سفر زیارتی و سیاحتی", badge: "پرطرفدارترین" },
  اصفهان: { image: "/destinations/isfahan.jpg", subtitle: "معماری اصیل و نصف جهان", badge: "پرتردد" },
  شیراز: { image: "/destinations/shiraz.jpg", subtitle: "شهر باغ‌ها و تاریخ" },
  تبریز: { image: "/destinations/tehran.jpg", subtitle: "نگین آذربایجان" },
  یزد: { image: "/destinations/shiraz.jpg", subtitle: "شهر بادگیرها و کویر" },
  رشت: { image: "/destinations/isfahan.jpg", subtitle: "شهر باران و طبیعت گیلان" },
  بندرعباس: { image: "/destinations/kish.jpg", subtitle: "دروازه خلیج فارس" },
};

const BUS_ROUTES_BY_ORIGIN: Record<(typeof ORIGIN_TABS)[number], string[]> = {
  تهران: ["مشهد", "اصفهان", "شیراز", "رشت"],
  مشهد: ["تهران", "اصفهان", "شیراز", "تبریز"],
  اصفهان: ["تهران", "مشهد", "شیراز", "یزد"],
  شیراز: ["تهران", "اصفهان", "مشهد", "بندرعباس"],
};

const TRAIN_ROUTES_BY_ORIGIN: Record<(typeof ORIGIN_TABS)[number], string[]> = {
  تهران: ["مشهد", "شیراز", "اصفهان", "تبریز"],
  مشهد: ["تهران", "اصفهان", "شیراز", "تبریز"],
  اصفهان: ["تهران", "مشهد", "بندرعباس", "یزد"],
  شیراز: ["تهران", "مشهد", "اصفهان", "یزد"],
};

interface PopularTransportRoutesProps {
  mode: "bus" | "train";
}

export default function PopularTransportRoutes({
  mode,
}: PopularTransportRoutesProps) {
  const router = useRouter();
  const [activeCity, setActiveCity] = useState<(typeof ORIGIN_TABS)[number]>("تهران");

  const Icon = mode === "bus" ? BusIcon : TrainIcon;
  const resultsPath = mode === "bus" ? "/bus/results" : "/train/results";
  const label = mode === "bus" ? "اتوبوس" : "قطار";
  const routesMap = mode === "bus" ? BUS_ROUTES_BY_ORIGIN : TRAIN_ROUTES_BY_ORIGIN;

  const displayRoutes: PopularRouteItem[] = routesMap[activeCity].map((dest) => {
    const meta = CITY_META[dest] ?? {
      image: "/destinations/tehran.jpg",
      subtitle: `سفر با ${label}`,
    };
    return {
      from: activeCity,
      to: dest,
      image: meta.image,
      subtitle: meta.subtitle,
      badge: meta.badge,
    };
  });

  const openRoute = (from: string, to: string) => {
    router.push(
      buildTripSearchUrl(
        resultsPath,
        {
          origin: from,
          destination: to,
          departureDate: getDefaultDepartureDate(),
          passengers: 1,
        },
        "oneway"
      )
    );
  };

  return (
    <section className="container mx-auto px-4 mb-14 max-w-[1224px]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 lg:mb-8">
        <div>
          <h2 className="text-xl lg:text-2xl font-bold text-neutral-gray9 tracking-tight">
            پرطرفدارترین مسیرهای {label}
          </h2>
          <p className="text-xs lg:text-sm text-neutral-gray6 mt-1">
            مسیر مورد نظرتان را انتخاب کنید و سرویس‌های زنده {label} را مشاهده کنید
          </p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-neutral-gray1 border border-neutral-gray2 self-start sm:self-auto">
          {ORIGIN_TABS.map((city) => {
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
        {displayRoutes.map((route) => (
          <button
            key={`${route.from}-${route.to}`}
            type="button"
            onClick={() => openRoute(route.from, route.to)}
            style={{ minHeight: 256 }}
            className="group relative flex flex-col justify-between h-64 w-full rounded-2xl overflow-hidden text-right bg-slate-900 shadow-sm hover:shadow-xl transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-blue focus-visible:ring-offset-2"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={route.image}
              alt={`بلیط ${label} ${route.from} به ${route.to}`}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-slate-950/15 transition-opacity duration-300 group-hover:from-slate-950/95" />

            <div className="relative z-10 w-full p-4 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-[11px] font-medium text-white">
                <Icon className="w-3.5 h-3.5" />
                <span>{route.badge || `سرویس زنده ${label}`}</span>
              </span>
            </div>

            <div className="relative z-10 w-full p-4 flex flex-col gap-2.5">
              <div>
                <div className="text-xs text-white/80 mb-0.5">
                  {label} {route.from} به
                </div>
                <h3 className="text-xl font-bold text-white leading-tight">
                  {route.to}
                </h3>
                <p className="text-xs text-white/75 mt-1 line-clamp-1">
                  {route.subtitle}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2.5 border-t border-white/15 text-xs font-medium text-white/90 group-hover:text-white">
                <span>مشاهده {label}‌ها</span>
                <span className="w-7 h-7 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center transition-all duration-300 group-hover:bg-primary-blue group-hover:-translate-x-0.5">
                  <ArrowLeftIcon className="w-3.5 h-3.5 text-white" />
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
