"use client";

import { useRouter } from "next/navigation";
import { ArrowLeftIcon, HotelIcon } from "@/components/icons/BilitikoIcons";

const POPULAR_HOTEL_CITIES = [
  {
    key: "mashhad",
    name: "هتل‌های مشهد",
    subtitle: "نزدیک حرم مطهر و خیابان امام رضا",
    image: "/destinations/mashhad.jpg",
    badge: "پرطرفدارترین",
  },
  {
    key: "kish",
    name: "هتل‌های کیش",
    subtitle: "هتل‌های ۵ ستاره و ساحلی خلیج فارس",
    image: "/destinations/kish.jpg",
    badge: "ساحلی",
  },
  {
    key: "tehran",
    name: "هتل‌های تهران",
    subtitle: "هتل‌های تجاری، لوکس و اقتصادی",
    image: "/destinations/tehran.jpg",
    badge: "پرتردد",
  },
  {
    key: "shiraz",
    name: "هتل‌های شیراز",
    subtitle: "هتل‌های سنتی و اقامتگاه‌های دلنشین",
    image: "/destinations/shiraz.jpg",
    badge: "تاریخی",
  },
  {
    key: "isfahan",
    name: "هتل‌های اصفهان",
    subtitle: "نزدیک میدان نقش جهان و زاینده‌رود",
    image: "/destinations/isfahan.jpg",
    badge: "محبوب",
  },
  {
    key: "rasht",
    name: "هتل و ویلای رشت",
    subtitle: "اقامت در طبیعت سرسبز گیلان",
    image: "/destinations/isfahan.jpg",
    badge: "شمال ایران",
  },
  {
    key: "qeshm",
    name: "هتل‌های قشم",
    subtitle: "هتل‌ها و بوم‌گردی‌های جزیره عجایب هفتگانه",
    image: "/destinations/kish.jpg",
    badge: "جنوب ایران",
  },
  {
    key: "ramsar",
    name: "ویلا و هتل رامسر",
    subtitle: "عروس شهرهای ایران با ویو دریا و جنگل",
    image: "/destinations/tehran.jpg",
    badge: "ویلا و کلبه",
  },
];

export default function PopularHotelCities() {
  const router = useRouter();

  const openCity = (cityKey: string) => {
    router.push(`/hotel/results?city=${cityKey}&guests=2`);
  };

  return (
    <section className="container mx-auto px-4 mb-14 max-w-[1224px]">
      <div className="mb-6 lg:mb-8">
        <h2 className="text-xl lg:text-2xl font-bold text-neutral-gray9 tracking-tight">
          پرطرفدارترین شهرها برای رزرو هتل
        </h2>
        <p className="text-xs lg:text-sm text-neutral-gray6 mt-1">
          شهر مورد نظرتان را انتخاب کنید تا هتل‌ها و اقامتگاه‌های زنده با بهترین قیمت نمایش داده شود
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {POPULAR_HOTEL_CITIES.map((city) => (
          <button
            key={city.key}
            type="button"
            onClick={() => openCity(city.key)}
            style={{ minHeight: 248 }}
            className="group relative flex flex-col justify-between h-62 w-full rounded-2xl overflow-hidden text-right bg-slate-900 shadow-sm hover:shadow-xl transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-blue focus-visible:ring-offset-2"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={city.image}
              alt={city.name}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-slate-950/15 transition-opacity duration-300 group-hover:from-slate-950/95" />

            <div className="relative z-10 w-full p-4 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-[11px] font-medium text-white">
                <HotelIcon className="w-3.5 h-3.5" />
                <span>{city.badge}</span>
              </span>
            </div>

            <div className="relative z-10 w-full p-4 flex flex-col gap-2.5">
              <div>
                <h3 className="text-xl font-bold text-white leading-tight">
                  {city.name}
                </h3>
                <p className="text-xs text-white/75 mt-1 line-clamp-1">
                  {city.subtitle}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2.5 border-t border-white/15 text-xs font-medium text-white/90 group-hover:text-white">
                <span>مشاهده هتل‌ها</span>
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
