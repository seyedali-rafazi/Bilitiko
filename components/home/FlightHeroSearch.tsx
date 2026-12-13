"use client";

import { useState } from "react";
import Hero from "@/components/layout/Hero";
import MobileSearchBox from "@/components/mobile/MobileSearchBox";
import FlightSearchBox from "@/components/home/FlightSearchBox";
import { BANNER_IMAGES } from "@/lib/constants";

export default function FlightHeroSearch() {
  const [flightType, setFlightType] = useState<string>("system");
  const isInternational = flightType === "international";

  return (
    <>
      <Hero
        title={
          isInternational
            ? "خرید بلیط هواپیما خارجی به سراسر جهان با بیلیتیکو"
            : "راحتی و سرعت در رزرو بلیط هواپیما با بیلیتیکو"
        }
        subtitle={
          isInternational
            ? "مقایسه زنده پروازهای بین‌المللی به استانبول، دبی، اروپا و آسیا"
            : "مقایسه لحظه‌ای پروازهای داخلی تمامی ایرلاین‌های معتبر ایران"
        }
        backgroundImage={
          isInternational
            ? BANNER_IMAGES.flightInternational
            : BANNER_IMAGES.flightDomestic
        }
        height="h-[190px] lg:h-[360px]"
        variant="illustrated"
      />
      <MobileSearchBox onFlightTypeChange={setFlightType} />
      <div className="hidden lg:block">
        <FlightSearchBox onFlightTypeChange={setFlightType} />
      </div>
    </>
  );
}
