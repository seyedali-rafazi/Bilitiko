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
        ? "بلیط رفت و برگشت اتوبوس"
        : "خرید بلیط اتوبوس"
      : isRoundtrip
        ? "بلیط رفت و برگشت قطار"
        : "خرید بلیط قطار";

  const subtitle =
    mode === "bus"
      ? "مقایسه بلیط VIP و معمولی تعاونی‌های کشور"
      : "مقایسه قطارهای فدک، رجا و نورالرضا";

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
