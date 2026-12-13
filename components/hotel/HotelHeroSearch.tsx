"use client";

import { useState } from "react";
import Hero from "@/components/layout/Hero";
import MobileHotelSearchBox from "@/components/hotel/MobileHotelSearchBox";
import HotelSearchBox from "@/components/hotel/HotelSearchBox";
import { BANNER_IMAGES } from "@/lib/constants";

export default function HotelHeroSearch() {
  const [stayType, setStayType] = useState<"all" | "villa">("all");
  const isVilla = stayType === "villa";

  return (
    <>
      <Hero
        title={
          isVilla
            ? "اجاره ویلا و بوم‌گردی"
            : "رزرو هتل و اقامتگاه"
        }
        subtitle={
          isVilla
            ? "ویلاهای شمال، کلبه جنگلی و اقامتگاه سنتی"
            : "مقایسه بهترین نرخ هتل‌های سراسر ایران"
        }
        backgroundImage={
          isVilla ? BANNER_IMAGES.hotelVilla : BANNER_IMAGES.hotelCity
        }
        height="h-[190px] lg:h-[360px]"
        variant="illustrated"
      />
      <MobileHotelSearchBox onStayTypeChange={setStayType} />
      <div className="hidden lg:block">
        <HotelSearchBox onStayTypeChange={setStayType} />
      </div>
    </>
  );
}
