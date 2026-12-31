import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import {
  ArrowLeftIcon,
  BusIcon,
  TrainIcon,
} from "@/components/icons/BilitikoIcons";
import RouteFaqAccordion from "@/components/flights/RouteFaqAccordion";
import ExpandableSeoContent from "@/components/seo/ExpandableSeoContent";
import { toPersianNum } from "@/lib/utils";
import {
  getTransportSeoPillLinks,
  type TransportRouteInfo,
} from "@/lib/seo/transport-routes";

interface RelatedLink {
  slug: string;
  label: string;
}

interface TransportRouteSeoContentProps {
  route: TransportRouteInfo;
  relatedFromOrigin: RelatedLink[];
  relatedToDest: RelatedLink[];
}

export default function TransportRouteSeoContent({
  route,
  relatedFromOrigin,
  relatedToDest,
}: TransportRouteSeoContentProps) {
  const { mode, origin, destination, distanceKm, durationLabel, companies } =
    route;
  const isBus = mode === "bus";
  const Icon = isBus ? BusIcon : TrainIcon;
  const modeLabel = isBus ? "اتوبوس" : "قطار";
  const stationTitle = isBus ? "پایانه" : "ایستگاه راه‌آهن";
  const originStation = isBus
    ? origin.busTerminal
    : (origin.trainStation ?? `ایستگاه راه‌آهن ${origin.name}`);
  const destStation = isBus
    ? destination.busTerminal
    : (destination.trainStation ?? `ایستگاه راه‌آهن ${destination.name}`);
  const distanceFa = toPersianNum(distanceKm.toLocaleString("en-US"));
  const seoPillLinks = getTransportSeoPillLinks(mode, route.slug);

  return (
    <div className="space-y-8 px-4 lg:px-0">
      {/* Route Quick Facts */}
      <section
        aria-labelledby="transport-facts-heading"
        className="bg-white border border-neutral-gray2 rounded-2xl p-5 lg:p-6 shadow-[0_2px_12px_rgba(15,23,42,0.03)]"
      >
        <h2
          id="transport-facts-heading"
          className="text-base lg:text-lg font-bold text-neutral-gray9 mb-4"
        >
          اطلاعات مسیر {modeLabel} {origin.name} به {destination.name}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
          <div className="rounded-xl bg-primary-tint1/70 border border-primary-tint5/50 p-4">
            <span className="text-xs text-neutral-gray6 block mb-1">
              {stationTitle} مبدا
            </span>
            <p className="text-sm font-bold text-neutral-gray9 leading-snug">
              {originStation}
            </p>
            <span className="inline-block mt-1 text-xs text-neutral-gray6">
              استان {origin.province}
            </span>
          </div>

          <div className="rounded-xl bg-primary-tint1/70 border border-primary-tint5/50 p-4">
            <span className="text-xs text-neutral-gray6 block mb-1">
              {stationTitle} مقصد
            </span>
            <p className="text-sm font-bold text-neutral-gray9 leading-snug">
              {destStation}
            </p>
            <span className="inline-block mt-1 text-xs text-neutral-gray6">
              استان {destination.province}
            </span>
          </div>

          <div className="rounded-xl bg-neutral-gray1 border border-neutral-gray2 p-4">
            <span className="text-xs text-neutral-gray6 block mb-1">
              مدت زمان تقریبی سفر
            </span>
            <p className="text-sm font-bold text-neutral-gray9">
              {durationLabel}
            </p>
            <span className="inline-block mt-1 text-xs text-neutral-gray6">
              مسافت تقریبی: {distanceFa} کیلومتر
            </span>
          </div>

          <div className="rounded-xl bg-neutral-gray1 border border-neutral-gray2 p-4">
            <span className="text-xs text-neutral-gray6 block mb-1">
              بهترین فصل سفر به {destination.name}
            </span>
            <p className="text-sm font-bold text-neutral-gray9">
              {destination.bestSeasons}
            </p>
            <span className="inline-block mt-1 text-xs text-neutral-gray6">
              {isBus ? "سرویس VIP و معمولی" : "قطارهای ۳ تا ۵ ستاره"}
            </span>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-neutral-gray2 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-neutral-gray7 ml-1">
            {isBus ? "شرکت‌های اتوبوسرانی فعال:" : "شرکت‌ها و قطارهای معتبر:"}
          </span>
          {companies.map((company) => (
            <span
              key={company}
              className="px-2.5 py-1 rounded-lg bg-neutral-gray1 border border-neutral-gray2 text-xs text-neutral-gray7"
            >
              {company}
            </span>
          ))}
        </div>
      </section>

      {/* Rich Editorial SEO Guide */}
      <section
        aria-labelledby="transport-guide-heading"
        className="bg-white border border-neutral-gray2 rounded-2xl p-6 lg:p-8 shadow-[0_2px_12px_rgba(15,23,42,0.03)]"
      >
        <ExpandableSeoContent>
          <div>
            <h2
              id="transport-guide-heading"
              className="text-lg lg:text-xl font-bold text-neutral-gray9 mb-2.5"
            >
              خرید اینترنتی بلیط {modeLabel} {origin.name} به {destination.name}{" "}
              با مقایسه لحظه‌ای
            </h2>
            <p>
              سفر با {modeLabel} در مسیر{" "}
              <strong>
                {origin.name} به {destination.name}
              </strong>{" "}
              یکی از پرترددترین و مقرون‌به‌صرفه‌ترین مسیرهای زمینی کشور است. در
              سامانه هوشمند <strong>بیلیتیکو</strong> می‌توانید تمامی سرویس‌های{" "}
              {isBus
                ? "اتوبوس VIP ۲۵ نفره تخت‌شو، مانیتوردار و معمولی"
                : "قطارهای ۵ ستاره فدک، رجا، نورالرضا و قطارهای ۴ و ۶ تخته اقتصادی"}{" "}
              را به‌صورت زنده بررسی کرده، قیمت و ساعت حرکت شرکت‌های مختلف را
              مقایسه نمایید و بهترین بلیط را با اطمینان کامل رزرو کنید.
            </p>
          </div>

          <div>
            <h3 className="text-base lg:text-lg font-bold text-neutral-gray9 mb-2">
              مسافت، مدت زمان سفر و اطلاعات {stationTitle} مبدا و مقصد
            </h3>
            <p>
              فاصله زمینی{" "}
              <strong>
                {origin.name} تا {destination.name}
              </strong>{" "}
              حدود <strong>{distanceFa} کیلومتر</strong> است و مدت زمان سفر با{" "}
              {modeLabel} به‌طور میانگین حدود <strong>{durationLabel}</strong>{" "}
              برآورد می‌شود. حرکت سرویس‌ها از <strong>{originStation}</strong>{" "}
              انجام شده و مقصد نهایی <strong>{destStation}</strong> است. توصیه
              می‌شود حداقل ۳۰ تا ۴۵ دقیقه پیش از ساعت حرکت با همراه داشتن کارت
              ملی هوشمند در {stationTitle} حضور داشته باشید.
            </p>
          </div>

          <div>
            <h3 className="text-base lg:text-lg font-bold text-neutral-gray9 mb-2">
              راهنمای رزرو ارزان‌ترین بلیط {modeLabel} {origin.name} به{" "}
              {destination.name}
            </h3>
            <p>
              برای یافتن مناسب‌ترین قیمت بلیط {modeLabel} {origin.name} به{" "}
              {destination.name}، علاوه بر فیلتر «ارزان‌ترین» در بالای صفحه،
              می‌توانید نوار تقویم قیمتی روزانه را بررسی کنید تا نرخ روزهای قبل
              و بعد را مقایسه نمایید. همچنین در صورت برنامه‌ریزی برای بازگشت،
              صفحه{" "}
              <Link
                href={`/${mode}/${route.reverseSlug}`}
                className="text-primary-blue font-semibold hover:underline"
              >
                بلیط {modeLabel} {destination.name} به {origin.name}
              </Link>{" "}
              برای مشاهده سرویس‌های برگشت در دسترس شماست.
            </p>
          </div>

          <div>
            <h3 className="text-base lg:text-lg font-bold text-neutral-gray9 mb-2">
              درباره سفر به {destination.name} و اقامت در شهر مقصد
            </h3>
            <p>
              {destination.name} از مقاصد محبوب استان {destination.province} است
              و بهترین فصل سفر به آن <strong>{destination.bestSeasons}</strong>{" "}
              محسوب می‌شود. از جمله دیدنی‌ها و شاخصه‌های این شهر می‌توان به{" "}
              {destination.highlights} اشاره کرد. در بیلیتیکو همچنین می‌توانید
              برای تکمیل سفر خود از بخش{" "}
              <Link
                href="/hotel"
                className="text-primary-blue font-semibold hover:underline"
              >
                رزرو آنلاین هتل
              </Link>{" "}
              یا مقایسه قیمت{" "}
              <Link
                href={isBus ? "/train" : "/bus"}
                className="text-primary-blue font-semibold hover:underline"
              >
                {isBus ? "بلیط قطار" : "بلیط اتوبوس"}
              </Link>{" "}
              و{" "}
              <Link
                href="/flights"
                className="text-primary-blue font-semibold hover:underline"
              >
                بلیط هواپیما
              </Link>{" "}
              استفاده کنید.
            </p>
          </div>
        </ExpandableSeoContent>
      </section>

      {/* Reverse Route & Related Routes Internal Linking */}
      <section
        aria-label={`مسیرهای مرتبط بلیط ${modeLabel}`}
        className="bg-white border border-neutral-gray2 rounded-2xl p-6 lg:p-8 shadow-[0_2px_12px_rgba(15,23,42,0.03)] space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-primary-tint1/70 border border-primary-tint5/70">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white text-primary-blue flex items-center justify-center border border-primary-tint5/60 shrink-0">
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-neutral-gray6">
                قصد خرید بلیط برگشت را دارید؟
              </p>
              <p className="text-sm lg:text-base font-bold text-neutral-gray9">
                بلیط {modeLabel} {destination.name} به {origin.name}
              </p>
            </div>
          </div>
          <Link
            href={`/${mode}/${route.reverseSlug}`}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary-blue text-white text-xs lg:text-sm font-semibold hover:bg-primary-shade1 transition-colors shrink-0"
          >
            <span>مشاهده سرویس‌های برگشت</span>
            <ArrowLeftIcon className="w-4 h-4" />
          </Link>
        </div>

        {relatedFromOrigin.length > 0 && (
          <div>
            <h3 className="text-sm lg:text-base font-bold text-neutral-gray9 mb-3">
              سایر مسیرهای پرتردد {modeLabel} از مبدا {origin.name}
            </h3>
            <div className="flex flex-wrap gap-2">
              {relatedFromOrigin.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${mode}/${item.slug}`}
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
              سایر مسیرهای پرتردد {modeLabel} به مقصد {destination.name}
            </h3>
            <div className="flex flex-wrap gap-2">
              {relatedToDest.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${mode}/${item.slug}`}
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
      <section aria-labelledby="transport-faq-heading">
        <h2
          id="transport-faq-heading"
          className="text-lg lg:text-xl font-bold text-neutral-gray9 mb-4"
        >
          سوالات متداول {modeLabel} {origin.name} به {destination.name}
        </h2>
        <RouteFaqAccordion items={route.faqs} />
      </section>

      {/* Bottom SEO Pill Tag Cloud */}
      <nav
        aria-label={`مسیرهای پرتکرار بلیط ${modeLabel}`}
        className="pt-2 pb-4"
      >
        <div className="flex flex-wrap items-center gap-2">
          {seoPillLinks.map((item) => (
            <Link
              key={`${item.href}-${item.label}`}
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
