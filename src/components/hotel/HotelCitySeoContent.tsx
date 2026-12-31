import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import {
  BusIcon,
  HotelIcon,
  PlaneIcon,
  TrainIcon,
} from "@/components/icons/BilitikoIcons";
import RouteFaqAccordion from "@/components/flights/RouteFaqAccordion";
import ExpandableSeoContent from "@/components/seo/ExpandableSeoContent";
import {
  HOTEL_CITIES_SEO,
  getHotelSeoPillLinks,
  type HotelCityInfo,
} from "@/lib/seo/hotel-cities";

interface HotelCitySeoContentProps {
  city: HotelCityInfo;
}

export default function HotelCitySeoContent({
  city,
}: HotelCitySeoContentProps) {
  const otherCities = HOTEL_CITIES_SEO.filter((c) => c.slug !== city.slug);
  const seoPillLinks = getHotelSeoPillLinks(city.slug);

  const hasTransportLinks = Boolean(
    city.flightRouteFromTehran ||
      city.busRouteFromTehran ||
      city.trainRouteFromTehran,
  );

  return (
    <div className="space-y-8 px-4 lg:px-0">
      {/* City Accommodation Facts */}
      <section
        aria-labelledby="hotel-city-facts-heading"
        className="bg-white border border-neutral-gray2 rounded-2xl p-5 lg:p-6 shadow-[0_2px_12px_rgba(15,23,42,0.03)]"
      >
        <h2
          id="hotel-city-facts-heading"
          className="text-base lg:text-lg font-bold text-neutral-gray9 mb-4"
        >
          راهنمای اقامت و رزرو هتل در {city.name}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
          <div className="rounded-xl bg-primary-tint1/70 border border-primary-tint5/50 p-4">
            <span className="text-xs text-neutral-gray6 block mb-1">
              استان و موقعیت
            </span>
            <p className="text-sm font-bold text-neutral-gray9">
              {city.name}، استان {city.province}
            </p>
            <span className="inline-block mt-1 text-xs text-neutral-gray6">
              مقایسه زنده قیمت و امتیاز
            </span>
          </div>

          <div className="rounded-xl bg-primary-tint1/70 border border-primary-tint5/50 p-4">
            <span className="text-xs text-neutral-gray6 block mb-1">
              بهترین فصل سفر
            </span>
            <p className="text-sm font-bold text-neutral-gray9">
              {city.bestSeasons}
            </p>
            <span className="inline-block mt-1 text-xs text-neutral-gray6">
              اقامتگاه‌های متنوع در تمام سال
            </span>
          </div>

          <div className="rounded-xl bg-neutral-gray1 border border-neutral-gray2 p-4">
            <span className="text-xs text-neutral-gray6 block mb-1">
              ساعت تحویل و تخلیه اتاق
            </span>
            <p className="text-sm font-bold text-neutral-gray9">
              ورود ۱۴:۰۰ — خروج ۱۲:۰۰
            </p>
            <span className="inline-block mt-1 text-xs text-neutral-gray6">
              مطابق عرف هتل‌های ایران
            </span>
          </div>

          <div className="rounded-xl bg-neutral-gray1 border border-neutral-gray2 p-4">
            <span className="text-xs text-neutral-gray6 block mb-1">
              انواع اقامتگاه
            </span>
            <p className="text-sm font-bold text-neutral-gray9 leading-snug">
              {city.stayTypes.slice(0, 2).join("، ")}
            </p>
            <span className="inline-block mt-1 text-xs text-neutral-gray6">
              {city.stayTypes.slice(2).join(" و ")}
            </span>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-neutral-gray2 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-neutral-gray7 ml-1">
            محبوب‌ترین مناطق اقامت در {city.name}:
          </span>
          {city.popularAreas.map((area) => (
            <span
              key={area}
              className="px-2.5 py-1 rounded-lg bg-neutral-gray1 border border-neutral-gray2 text-xs text-neutral-gray7"
            >
              {area}
            </span>
          ))}
        </div>
      </section>

      {/* Rich Editorial SEO Guide */}
      <section
        aria-labelledby="hotel-city-guide-heading"
        className="bg-white border border-neutral-gray2 rounded-2xl p-6 lg:p-8 shadow-[0_2px_12px_rgba(15,23,42,0.03)]"
      >
        <ExpandableSeoContent>
          <div>
            <h2
              id="hotel-city-guide-heading"
              className="text-lg lg:text-xl font-bold text-neutral-gray9 mb-2.5"
            >
              رزرو آنلاین هتل {city.name} با مقایسه زنده قیمت در بیلیتیکو
            </h2>
            <p>
              اگر قصد سفر به <strong>{city.name}</strong> را دارید، انتخاب یک
              اقامتگاه باکیفیت و متناسب با بودجه، نقش مهمی در لذت‌بخش شدن سفر
              شما دارد. در سامانه هوشمند <strong>بیلیتیکو</strong> می‌توانید
              تمامی <strong>{city.stayTypes.join("، ")}</strong> شهر{" "}
              {city.name} را به‌صورت لحظه‌ای بررسی کرده، امتیاز مهمانان قبلی را
              ببینید و ارزان‌ترین یا باکیفیت‌ترین گزینه را به‌سادگی انتخاب
              نمایید.
            </p>
          </div>

          <div>
            <h3 className="text-base lg:text-lg font-bold text-neutral-gray9 mb-2">
              بهترین مناطق و محله‌ها برای رزرو هتل در {city.name}
            </h3>
            <p>
              بسته به هدف سفر خود، می‌توانید اقامتگاهتان را در مناطق محبوب{" "}
              {city.name} مانند{" "}
              <strong>{city.popularAreas.join("، ")}</strong> انتخاب کنید. دسترسی
              آسان به جاذبه‌های شاخصی همچون {city.highlights} باعث می‌شود زمان
              کمتری را در رفت‌وآمد شهری صرف کرده و بیشترین بهره را از سفر خود
              ببرید.
            </p>
          </div>

          <div>
            <h3 className="text-base lg:text-lg font-bold text-neutral-gray9 mb-2">
              نکات مهم برای رزرو هتل ارزان در {city.name}
            </h3>
            <p>
              نرخ هتل‌ها و اقامتگاه‌های {city.name} در ایام تعطیلات رسمی و فصل
              اوج سفر ({city.bestSeasons}) افزایش می‌یابد. برای رزرو با نرخ
              مناسب‌تر، توصیه می‌شود چند روز زودتر اقدام کنید، از فیلتر قیمت و
              نوع اقامتگاه در بالای صفحه استفاده نمایید و گزینه «ارزان‌ترین» را
              برای مقایسه سریع قیمت شبانه انتخاب کنید.
            </p>
          </div>
        </ExpandableSeoContent>
      </section>

      {/* Cross-vertical Travel Links + Other Cities */}
      <section
        aria-label={`خدمات سفر و رزرو هتل مرتبط با ${city.name}`}
        className="bg-white border border-neutral-gray2 rounded-2xl p-6 lg:p-8 shadow-[0_2px_12px_rgba(15,23,42,0.03)] space-y-6"
      >
        {hasTransportLinks && (
          <div>
            <h3 className="text-sm lg:text-base font-bold text-neutral-gray9 mb-3">
              خرید بلیط سفر به {city.name}
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {city.flightRouteFromTehran && (
                <Link
                  href={city.flightRouteFromTehran}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary-tint1/70 border border-primary-tint5/70 text-xs lg:text-sm font-semibold text-primary-blue hover:bg-primary-blue hover:text-white transition-colors"
                >
                  <PlaneIcon className="w-4 h-4 rotate-180" />
                  <span>بلیط هواپیما تهران به {city.name}</span>
                </Link>
              )}
              {city.trainRouteFromTehran && (
                <Link
                  href={city.trainRouteFromTehran}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary-tint1/70 border border-primary-tint5/70 text-xs lg:text-sm font-semibold text-primary-blue hover:bg-primary-blue hover:text-white transition-colors"
                >
                  <TrainIcon className="w-4 h-4" />
                  <span>بلیط قطار تهران به {city.name}</span>
                </Link>
              )}
              {city.busRouteFromTehran && (
                <Link
                  href={city.busRouteFromTehran}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary-tint1/70 border border-primary-tint5/70 text-xs lg:text-sm font-semibold text-primary-blue hover:bg-primary-blue hover:text-white transition-colors"
                >
                  <BusIcon className="w-4 h-4" />
                  <span>بلیط اتوبوس تهران به {city.name}</span>
                </Link>
              )}
            </div>
          </div>
        )}

        <div className={hasTransportLinks ? "pt-5 border-t border-neutral-gray2" : ""}>
          <div className="flex items-center gap-2 mb-3">
            <HotelIcon className="w-4 h-4 text-primary-blue" />
            <h3 className="text-sm lg:text-base font-bold text-neutral-gray9">
              رزرو هتل در سایر شهرهای پرطرفدار ایران
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {otherCities.map((other) => (
              <Link
                key={other.slug}
                href={`/hotel/${other.slug}`}
                className="px-3.5 py-1.5 rounded-xl bg-neutral-gray1 border border-neutral-gray2 text-xs lg:text-sm text-neutral-gray7 hover:text-primary-blue hover:border-primary-blue/50 hover:bg-primary-tint1/50 transition-colors"
              >
                رزرو هتل {other.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* City-specific FAQ Accordion (matching high-CTR SEO layout) */}
      <section aria-labelledby="hotel-city-faq-heading">
        <h2
          id="hotel-city-faq-heading"
          className="text-lg lg:text-xl font-bold text-neutral-gray9 mb-4"
        >
          سوالات متداول رزرو هتل {city.name}
        </h2>
        <RouteFaqAccordion items={city.faqs} />
      </section>

      {/* Bottom SEO Pill Tag Cloud */}
      <nav aria-label="شهرهای پرتکرار رزرو هتل" className="pt-2 pb-4">
        <div className="flex flex-wrap items-center gap-2">
          {seoPillLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-neutral-gray2 text-xs font-medium text-neutral-gray8 shadow-[0_1px_2px_rgba(15,23,42,0.03)] hover:border-primary-blue/50 hover:text-primary-blue hover:bg-primary-tint1/40 transition-colors"
            >
              <span>{item.label}</span>
              <ChevronLeft className="w-3.5 h-3.5 text-neutral-gray5" />
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
