"use client";

import { useState } from "react";
import Hero from "@/components/layout/Hero";
import MobileTripSearchBox from "@/components/search/MobileTripSearchBox";
import TripSearchBox from "@/components/search/TripSearchBox";
import { BANNER_IMAGES } from "@/lib/constants";
import type { TripType } from "@/lib/types";

interface TransportHeroSearchProps {
  mode: "bus" | "train";
}

export default function TransportHeroSearch({
  mode,
}: TransportHeroSearchProps) {
  const [tripType, setTripType] = useState<TripType>("oneway");
  const isRoundtrip = tripType === "roundtrip";

  const backgroundImage =
    mode === "bus"
      ? isRoundtrip
        ? BANNER_IMAGES.busRoundtrip
        : BANNER_IMAGES.busOneway
      : isRoundtrip
        ? BANNER_IMAGES.trainRoundtrip
        : BANNER_IMAGES.trainOneway;

  const title =
    mode === "bus"
      ? isRoundtrip
        ? "رزرو بلیط رفت و برگشت اتوبوس VIP در بیلیتیکو"
        : "راحتی و سرعت در خرید بلیط اتوبوس با بیلیتیکو"
      : isRoundtrip
        ? "رزرو بلیط رفت و برگشت قطارهای ۵ ستاره در بیلیتیکو"
        : "راحتی و اطمینان در خرید بلیط قطار با بیلیتیکو";

  const subtitle =
    mode === "bus"
      ? "مقایسه زنده بلیط اتوبوس VIP و معمولی تمامی تعاونی‌های کشور"
      : "مقایسه زنده بلیط قطارهای ۵ ستاره فدک، رجا، نورالرضا و شرکت‌های ریلی";

  return (
    <>
      <Hero
        title={title}
        subtitle={subtitle}
        backgroundImage={backgroundImage}
        height="h-[190px] lg:h-[360px]"
        variant="illustrated"
      />
      <MobileTripSearchBox mode={mode} onTripTypeChange={setTripType} />
      <div className="hidden lg:block">
        <TripSearchBox mode={mode} onTripTypeChange={setTripType} />
      </div>
    </>
  );
}
