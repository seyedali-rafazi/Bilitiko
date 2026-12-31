import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { ArrowLeftIcon, PlaneIcon } from "@/components/icons/BilitikoIcons";
import RouteFaqAccordion from "@/components/flights/RouteFaqAccordion";
import ExpandableSeoContent from "@/components/seo/ExpandableSeoContent";
import { toPersianNum } from "@/lib/utils";
import {
  getSeoPillCloudLinks,
  type FlightRouteInfo,
} from "@/lib/seo/flight-routes";

interface RelatedRouteLink {
  slug: string;
  label: string;
  originCode: string;
  destCode: string;
}

interface FlightRouteSeoContentProps {
  route: FlightRouteInfo;
  relatedFromOrigin: RelatedRouteLink[];
  relatedToDest: RelatedRouteLink[];
}

export default function FlightRouteSeoContent({
  route,
  relatedFromOrigin,
  relatedToDest,
}: FlightRouteSeoContentProps) {
  const { origin, destination, distanceKm, durationLabel, airlines, isInternational } =
    route;
  const distanceFa = toPersianNum(distanceKm.toLocaleString("en-US"));
  const seoPillLinks = getSeoPillCloudLinks(route.slug, isInternational);

  return (
    <div className="space-y-8 px-4 lg:px-0">
      {/* Route Quick Facts Grid */}
      <section
        aria-labelledby="route-facts-heading"
        className="bg-white border border-neutral-gray2 rounded-2xl p-5 lg:p-6 shadow-[0_2px_12px_rgba(15,23,42,0.03)]"
      >
        <h2
          id="route-facts-heading"
          className="text-base lg:text-lg font-bold text-neutral-gray9 mb-4"
        >
          اطلاعات پرواز {origin.cityName} به {destination.cityName}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
          <div className="rounded-xl bg-primary-tint1/70 border border-primary-tint5/50 p-4">
            <span className="text-xs text-neutral-gray6 block mb-1">
              فرودگاه مبدا
            </span>
            <p className="text-sm font-bold text-neutral-gray9 leading-snug">
              {origin.airportName}
            </p>
            <span
              dir="ltr"
              className="inline-block mt-1 text-xs font-semibold text-primary-blue"
            >
              IATA: {origin.code}
            </span>
          </div>

          <div className="rounded-xl bg-primary-tint1/70 border border-primary-tint5/50 p-4">
            <span className="text-xs text-neutral-gray6 block mb-1">
              فرودگاه مقصد
            </span>
            <p className="text-sm font-bold text-neutral-gray9 leading-snug">
              {destination.airportName}
            </p>
            <span
              dir="ltr"
              className="inline-block mt-1 text-xs font-semibold text-primary-blue"
            >
              IATA: {destination.code}
            </span>
          </div>

          <div className="rounded-xl bg-neutral-gray1 border border-neutral-gray2 p-4">
            <span className="text-xs text-neutral-gray6 block mb-1">
              مدت زمان تقریبی پرواز
            </span>
            <p className="text-sm font-bold text-neutral-gray9">
              {durationLabel}
            </p>
            <span className="inline-block mt-1 text-xs text-neutral-gray6">
              فاصله هوایی: {distanceFa} کیلومتر
            </span>
          </div>

          <div className="rounded-xl bg-neutral-gray1 border border-neutral-gray2 p-4">
            <span className="text-xs text-neutral-gray6 block mb-1">
              نوع پرواز و بهترین فصل سفر
            </span>
            <p className="text-sm font-bold text-neutral-gray9">
              {isInternational ? "پرواز خارجی" : "پرواز داخلی"}
            </p>
            <span className="inline-block mt-1 text-xs text-neutral-gray6">
              بهترین زمان: {destination.bestSeasons}
            </span>
          </div>
        </div>

        {/* Active Airlines Pills */}
        <div className="mt-4 pt-4 border-t border-neutral-gray2 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-neutral-gray7 ml-1">
            ایرلاین‌های فعال این مسیر:
          </span>
          {airlines.map((airline) => (
            <span
              key={airline}
              className="px-2.5 py-1 rounded-lg bg-neutral-gray1 border border-neutral-gray2 text-xs text-neutral-gray7"
            >
              {airline}
            </span>
          ))}
        </div>
      </section>

      {/* Rich Editorial SEO Guide */}
      <section
        aria-labelledby="route-guide-heading"
        className="bg-white border border-neutral-gray2 rounded-2xl p-6 lg:p-8 shadow-[0_2px_12px_rgba(15,23,42,0.03)]"
      >
        <ExpandableSeoContent>
          <div>
            <h2
              id="route-guide-heading"
              className="text-lg lg:text-xl font-bold text-neutral-gray9 mb-2.5"
            >
              خرید بلیط هواپیما {origin.cityName} به {destination.cityName} با
              مقایسه لحظه‌ای قیمت‌ها
            </h2>
            <p>
              مسیر هوایی <strong>{origin.cityName} به {destination.cityName}</strong>{" "}
              یکی از مسیرهای پرتردد{" "}
              {isInternational ? "بین‌المللی" : "داخلی"} برای سفرهای{" "}
              {destination.travelVibe} است. در سامانه هوشمند{" "}
              <strong>بیلیتیکو</strong> می‌توانید تمامی پروازهای سیستمی و
              چارتری {origin.cityName} به {destination.cityName} را به‌صورت
              لحظه‌ای از ارائه‌دهندگان معتبر بررسی کرده، قیمت‌ها را در تقویم
              روزانه مقایسه کنید و ارزان‌ترین بلیط را با اطمینان کامل رزرو
              نمایید.
            </p>
          </div>

          <div>
            <h3 className="text-base lg:text-lg font-bold text-neutral-gray9 mb-2">
              مدت زمان پرواز و اطلاعات فرودگاهی مسیر {origin.code} به{" "}
              {destination.code}
            </h3>
            <p>
              پروازهای مستقیم این مسیر از{" "}
              <strong>{origin.airportName}</strong> با کد یاتا{" "}
              <span dir="ltr" className="font-semibold">
                {origin.code}
              </span>{" "}
              انجام شده و پس از طی مسافت هوایی حدود{" "}
              <strong>{distanceFa} کیلومتر</strong> (معادل حدود{" "}
              <strong>{durationLabel}</strong>) در{" "}
              <strong>{destination.airportName}</strong> با کد یاتا{" "}
              <span dir="ltr" className="font-semibold">
                {destination.code}
              </span>{" "}
              فرود می‌آیند. توصیه می‌شود برای{" "}
              {isInternational
                ? "پروازهای خارجی حداقل ۳ ساعت"
                : "پروازهای داخلی حداقل ۱.۵ تا ۲ ساعت"}{" "}
              پیش از ساعت پرواز در فرودگاه حضور داشته باشید.
            </p>
          </div>

          <div>
            <h3 className="text-base lg:text-lg font-bold text-neutral-gray9 mb-2">
              راهنمای خرید ارزان‌ترین بلیط چارتر و سیستمی {origin.cityName} به{" "}
              {destination.cityName}
            </h3>
            <p>
              قیمت بلیط هواپیما {origin.cityName} به {destination.cityName} به
              عواملی مانند تاریخ سفر، روز هفته، کلاس پروازی (اکونومی یا بیزینس)،
              ایرلاین و نوع بلیط (سیستمی یا چارتری) بستگی دارد. برای پیدا کردن
              مناسب‌ترین نرخ، پیشنهاد می‌کنیم علاوه بر فیلتر «ارزان‌ترین» در
              بالای صفحه، نوار تقویم قیمتی را بررسی کنید تا اختلاف قیمت روزهای
              اطراف تاریخ مدنظر خود را ببینید. همچنین در صورت قطعی بودن زمان
              بازگشت، می‌توانید صفحه{" "}
              <Link
                href={`/flights/${route.reverseSlug}`}
                className="text-primary-blue font-semibold hover:underline"
              >
                بلیط هواپیما {destination.cityName} به {origin.cityName}
              </Link>{" "}
              را برای برنامه‌ریزی پرواز برگشت مشاهده نمایید.
            </p>
          </div>

          <div>
            <h3 className="text-base lg:text-lg font-bold text-neutral-gray9 mb-2">
              درباره سفر به {destination.cityName}
            </h3>
            <p>
              {destination.cityName} مقصدی محبوب برای سفرهای{" "}
              {destination.travelVibe} محسوب می‌شود و بهترین زمان سفر به آن{" "}
              <strong>{destination.bestSeasons}</strong> است. از جمله شاخص‌ترین
              جاذبه‌ها و ویژگی‌های این مقصد می‌توان به{" "}
              {destination.highlights} اشاره کرد. برای تکمیل برنامه‌ریزی سفر خود
              می‌توانید از بخش{" "}
              <Link
                href="/hotel"
                className="text-primary-blue font-semibold hover:underline"
              >
                رزرو آنلاین هتل
              </Link>{" "}
              در بیلیتیکو نیز استفاده کنید.
            </p>
          </div>
        </ExpandableSeoContent>
      </section>

      {/* Reverse Route & Related Routes Internal Linking */}
      <section
        aria-label="مسیرهای مرتبط بلیط هواپیما"
        className="bg-white border border-neutral-gray2 rounded-2xl p-6 lg:p-8 shadow-[0_2px_12px_rgba(15,23,42,0.03)] space-y-6"
      >
        {/* Reverse Route Callout */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-primary-tint1/70 border border-primary-tint5/70">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white text-primary-blue flex items-center justify-center border border-primary-tint5/60 shrink-0">
              <PlaneIcon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-neutral-gray6">
                قصد خرید بلیط برگشت را دارید؟
              </p>
              <p className="text-sm lg:text-base font-bold text-neutral-gray9">
                بلیط هواپیما {destination.cityName} به {origin.cityName}
              </p>
            </div>
          </div>
          <Link
            href={`/flights/${route.reverseSlug}`}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary-blue text-white text-xs lg:text-sm font-semibold hover:bg-primary-shade1 transition-colors shrink-0"
          >
            <span>مشاهده پروازهای برگشت</span>
            <ArrowLeftIcon className="w-4 h-4" />
          </Link>
        </div>

        {relatedFromOrigin.length > 0 && (
          <div>
            <h3 className="text-sm lg:text-base font-bold text-neutral-gray9 mb-3">
              سایر پروازهای پرتردد از مبدا {origin.cityName}
            </h3>
            <div className="flex flex-wrap gap-2">
              {relatedFromOrigin.map((item) => (
                <Link
                  key={item.slug}
                  href={`/flights/${item.slug}`}
                  className="px-3.5 py-1.5 rounded-xl bg-neutral-gray1 border border-neutral-gray2 text-xs lg:text-sm text-neutral-gray7 hover:text-primary-blue hover:border-primary-blue/50 hover:bg-primary-tint1/50 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}

        {relatedToDest.length > 0 && (
          <div className="pt-5 border-t border-neutral-gray2">
            <h3 className="text-sm lg:text-base font-bold text-neutral-gray9 mb-3">
              سایر پروازهای پرتردد به مقصد {destination.cityName}
            </h3>
            <div className="flex flex-wrap gap-2">
              {relatedToDest.map((item) => (
                <Link
                  key={item.slug}
                  href={`/flights/${item.slug}`}
                  className="px-3.5 py-1.5 rounded-xl bg-neutral-gray1 border border-neutral-gray2 text-xs lg:text-sm text-neutral-gray7 hover:text-primary-blue hover:border-primary-blue/50 hover:bg-primary-tint1/50 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Route-specific FAQ Accordion (matching high-CTR SEO layout) */}
      <section aria-labelledby="route-faq-heading">
        <h2
          id="route-faq-heading"
          className="text-lg lg:text-xl font-bold text-neutral-gray9 mb-4"
        >
          سوالات متداول پرواز {origin.cityName} به {destination.cityName}
        </h2>
        <RouteFaqAccordion items={route.faqs} />
      </section>

      {/* Bottom SEO Pill Tag Cloud */}
      <nav
        aria-label="مسیرهای پرتکرار بلیط هواپیما"
        className="pt-2 pb-4"
      >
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
