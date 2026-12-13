"use client";

import { useState } from "react";
import Link from "next/link";
import { BusIcon, ChevronLeftIcon } from "@/components/icons/BilitikoIcons";

const POPULAR_BUS_SEO_ROUTES = [
  { label: "بلیط اتوبوس تهران مشهد", origin: "تهران", destination: "مشهد" },
  { label: "بلیط اتوبوس تهران اصفهان", origin: "تهران", destination: "اصفهان" },
  { label: "بلیط اتوبوس تهران شیراز", origin: "تهران", destination: "شیراز" },
  { label: "بلیط اتوبوس تهران رشت", origin: "تهران", destination: "رشت" },
  { label: "بلیط اتوبوس تهران تبریز", origin: "تهران", destination: "تبریز" },
  { label: "بلیط اتوبوس تهران اهواز", origin: "تهران", destination: "اهواز" },
  { label: "بلیط اتوبوس تهران یزد", origin: "تهران", destination: "یزد" },
  { label: "بلیط اتوبوس تهران قم", origin: "تهران", destination: "قم" },
  { label: "بلیط اتوبوس اصفهان شیراز", origin: "اصفهان", destination: "شیراز" },
  { label: "بلیط اتوبوس مشهد تهران", origin: "مشهد", destination: "تهران" },
];

export default function BusSeoSection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      aria-labelledby="bus-seo-heading"
      className="container mx-auto px-4 mb-14 max-w-[1224px]"
    >
      <div className="bg-white border border-neutral-gray2 rounded-2xl p-6 lg:p-8 shadow-[0_2px_12px_rgba(15,23,42,0.03)]">
        <nav
          aria-label="مسیرهای پرجستجوی بلیط اتوبوس"
          className="pb-6 mb-6 border-b border-neutral-gray2"
        >
          <div className="flex items-center gap-2 mb-3.5">
            <BusIcon className="w-4 h-4 text-primary-blue" />
            <h2 className="text-sm lg:text-base font-bold text-neutral-gray9">
              مسیرهای پرجستجوی بلیط اتوبوس بین‌شهری
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {POPULAR_BUS_SEO_ROUTES.map((route) => (
              <Link
                key={`${route.origin}-${route.destination}`}
                href={`/bus/results?origin=${encodeURIComponent(route.origin)}&destination=${encodeURIComponent(route.destination)}&passengers=1&tripType=oneway`}
                className="px-3.5 py-1.5 rounded-xl bg-neutral-gray1 border border-neutral-gray2 text-xs lg:text-sm text-neutral-gray7 hover:text-primary-blue hover:border-primary-blue/50 hover:bg-primary-tint1/50 transition-colors"
              >
                {route.label}
              </Link>
            ))}
          </div>
        </nav>

        <div className="relative">
          <article
            className={`space-y-5 text-right text-sm lg:text-[15px] leading-8 text-neutral-gray7 transition-all duration-300 ${
              expanded ? "max-h-none" : "max-h-[250px] overflow-hidden"
            }`}
          >
            <div>
              <h2
                id="bus-seo-heading"
                className="text-lg lg:text-xl font-bold text-neutral-gray9 mb-2.5"
              >
                خرید آنلاین بلیط اتوبوس بین‌شهری با مقایسه زنده قیمت در بیلیتیکو
              </h2>
              <p>
                <strong>خرید بلیط اتوبوس</strong> یکی از اقتصادی‌ترین و در دسترس‌ترین
                روش‌ها برای سفرهای بین‌شهری در سراسر ایران است. در{" "}
                <strong>بیلیتیکو</strong> می‌توانید تمامی سرویس‌های فعال روز را به‌صورت
                لحظه‌ای جستجو کنید، قیمت تعاونی‌های مختلف را با یکدیگر مقایسه نمایید و
                با مشاهده ساعت حرکت، پایانه مبدا و مقصد و ظرفیت باقی‌مانده، بهترین{" "}
                <strong>بلیط اتوبوس ارزان</strong> یا <strong>اتوبوس VIP تخت‌شو</strong>{" "}
                را در چند ثانیه انتخاب کنید.
              </p>
            </div>

            <div>
              <h3 className="text-base lg:text-lg font-bold text-neutral-gray9 mb-2">
                مقایسه اتوبوس‌های VIP تخت‌شو، مانیتوردار و شرکت‌های معتبر
              </h3>
              <p>
                در نتایج جستجوی بلیط اتوبوس بیلیتیکو، سرویس‌های تمامی شرکت‌ها و
                تعاونی‌های معتبر اتوبوسرانی از جمله <strong>رویال سفر ایرانیان</strong>،{" "}
                <strong>همسفر</strong>، <strong>سیروسفر</strong>،{" "}
                <strong>ایران‌پیما</strong>، <strong>گیتی‌پیما</strong>،{" "}
                <strong>میهن‌نور</strong> و <strong>عدل</strong> به‌صورت زنده نمایش داده
                می‌شوند. اتوبوس‌های VIP ۲۵ نفره با چیدمان صندلی ۱+۲، فضای پای گسترده،
                صندلی‌های تخت‌شو، سیستم تهویه مطبوع و پذیرایی، گزینه‌ای ایده‌آل برای
                مسیرهای طولانی مانند{" "}
                <Link
                  href={`/bus/results?origin=${encodeURIComponent("تهران")}&destination=${encodeURIComponent("مشهد")}&passengers=1&tripType=oneway`}
                  className="text-primary-blue font-medium hover:underline"
                >
                  اتوبوس تهران به مشهد
                </Link>{" "}
                و{" "}
                <Link
                  href={`/bus/results?origin=${encodeURIComponent("تهران")}&destination=${encodeURIComponent("شیراز")}&passengers=1&tripType=oneway`}
                  className="text-primary-blue font-medium hover:underline"
                >
                  اتوبوس تهران به شیراز
                </Link>{" "}
                محسوب می‌شوند.
              </p>
            </div>

            <div>
              <h3 className="text-base lg:text-lg font-bold text-neutral-gray9 mb-2">
                پرترددترین مسیرها و پایانه‌های مسافربری ایران
              </h3>
              <p>
                مسافران تهران می‌توانند از پایانه‌های آزادی (غرب)، بیهقی (آرژانتین)،
                جنوب و شرق به مقاصد پرطرفدار مانند{" "}
                <Link
                  href={`/bus/results?origin=${encodeURIComponent("تهران")}&destination=${encodeURIComponent("اصفهان")}&passengers=1&tripType=oneway`}
                  className="text-primary-blue font-medium hover:underline"
                >
                  اصفهان
                </Link>
                ،{" "}
                <Link
                  href={`/bus/results?origin=${encodeURIComponent("تهران")}&destination=${encodeURIComponent("رشت")}&passengers=1&tripType=oneway`}
                  className="text-primary-blue font-medium hover:underline"
                >
                  رشت
                </Link>
                ،{" "}
                <Link
                  href={`/bus/results?origin=${encodeURIComponent("تهران")}&destination=${encodeURIComponent("تبریز")}&passengers=1&tripType=oneway`}
                  className="text-primary-blue font-medium hover:underline"
                >
                  تبریز
                </Link>
                ، اهواز، یزد، قم، بندرعباس، کرمان و همدان سفر کنند. با استفاده از تقویم
                قیمتی روزانه و فیلتر شرکت‌های اتوبوسرانی در صفحه نتایج، همیشه ارزان‌ترین
                سرویس موجود را پیدا خواهید کرد.
              </p>
            </div>

            <div>
              <h3 className="text-base lg:text-lg font-bold text-neutral-gray9 mb-2">
                برنامه‌ریزی کامل سفر در بیلیتیکو
              </h3>
              <p>
                اگر قصد دارید سفر خود را با گزینه‌های دیگر مقایسه کنید، می‌توانید در
                بیلیتیکو{" "}
                <Link href="/" className="text-primary-blue font-medium hover:underline">
                  بلیط هواپیما
                </Link>{" "}
                یا{" "}
                <Link
                  href="/train"
                  className="text-primary-blue font-medium hover:underline"
                >
                  بلیط قطار
                </Link>{" "}
                را نیز بررسی کرده و هم‌زمان برای اقامت در شهر مقصد از بخش{" "}
                <Link
                  href="/hotel"
                  className="text-primary-blue font-medium hover:underline"
                >
                  رزرو آنلاین هتل
                </Link>{" "}
                استفاده نمایید. برای اطلاع از قوانین و مقررات، صفحه{" "}
                <Link
                  href="/terms"
                  className="text-primary-blue font-medium hover:underline"
                >
                  قوانین و مقررات
                </Link>{" "}
                را مطالعه کنید.
              </p>
            </div>
          </article>

          {!expanded && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white via-white/90 to-transparent" />
          )}
        </div>

        <div className="mt-4 pt-2 flex justify-center sm:justify-start">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-blue hover:text-primary-shade1 transition-colors"
          >
            <span>{expanded ? "بستن متن" : "مشاهده بیشتر"}</span>
            <ChevronLeftIcon
              className={`w-4 h-4 transition-transform duration-200 ${
                expanded ? "rotate-90" : "-rotate-90"
              }`}
            />
          </button>
        </div>
      </div>
    </section>
  );
}
