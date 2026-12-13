"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeftIcon, HotelIcon } from "@/components/icons/BilitikoIcons";

const POPULAR_HOTEL_SEO_LINKS = [
  { label: "رزرو هتل مشهد", city: "mashhad" },
  { label: "رزرو هتل کیش", city: "kish" },
  { label: "رزرو هتل تهران", city: "tehran" },
  { label: "رزرو هتل شیراز", city: "shiraz" },
  { label: "رزرو هتل اصفهان", city: "isfahan" },
  { label: "رزرو هتل و ویلا رشت", city: "rasht" },
  { label: "رزرو هتل تبریز", city: "tabriz" },
  { label: "رزرو هتل قشم", city: "qeshm" },
  { label: "رزرو هتل سنتی یزد", city: "yazd" },
  { label: "اجاره ویلا و هتل رامسر", city: "ramsar" },
];

export default function HotelSeoSection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      aria-labelledby="hotel-seo-heading"
      className="container mx-auto px-4 mb-14 max-w-[1224px]"
    >
      <div className="bg-white border border-neutral-gray2 rounded-2xl p-6 lg:p-8 shadow-[0_2px_12px_rgba(15,23,42,0.03)]">
        <nav
          aria-label="شهرهای پرجستجوی رزرو هتل"
          className="pb-6 mb-6 border-b border-neutral-gray2"
        >
          <div className="flex items-center gap-2 mb-3.5">
            <HotelIcon className="w-4 h-4 text-primary-blue" />
            <h2 className="text-sm lg:text-base font-bold text-neutral-gray9">
              پرجستجوترین شهرها برای رزرو هتل و اقامتگاه
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {POPULAR_HOTEL_SEO_LINKS.map((item) => (
              <Link
                key={item.city}
                href={`/hotel/results?city=${item.city}&guests=2`}
                className="px-3.5 py-1.5 rounded-xl bg-neutral-gray1 border border-neutral-gray2 text-xs lg:text-sm text-neutral-gray7 hover:text-primary-blue hover:border-primary-blue/50 hover:bg-primary-tint1/50 transition-colors"
              >
                {item.label}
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
                id="hotel-seo-heading"
                className="text-lg lg:text-xl font-bold text-neutral-gray9 mb-2.5"
              >
                رزرو آنلاین هتل، ویلا و اقامتگاه با مقایسه زنده قیمت در بیلیتیکو
              </h2>
              <p>
                انتخاب یک اقامتگاه مناسب، مهم‌ترین بخش تجربه‌ای خوشایند در سفر است. در
                بخش <strong>رزرو هتل بیلیتیکو</strong> می‌توانید قیمت لحظه‌ای صدها{" "}
                <strong>هتل ۵ ستاره، هتل اقتصادی، هتل‌آپارتمان، ویلا و اقامتگاه بوم‌گردی</strong>{" "}
                در سراسر ایران را به‌صورت زنده مشاهده و مقایسه کنید. فیلترهای دقیق بر
                اساس بازه قیمتی، نوع اقامتگاه و امتیاز واقعی مسافران به شما کمک می‌کند
                در کوتاه‌ترین زمان بهترین گزینه را با مناسب‌ترین نرخ انتخاب نمایید.
              </p>
            </div>

            <div>
              <h3 className="text-base lg:text-lg font-bold text-neutral-gray9 mb-2">
                رزرو هتل در مشهد، کیش، تهران، شیراز و اصفهان
              </h3>
              <p>
                برای سفرهای زیارتی و خانوادگی، مجموعه‌ای متنوع از{" "}
                <Link
                  href="/hotel/results?city=mashhad&guests=2"
                  className="text-primary-blue font-medium hover:underline"
                >
                  هتل‌های مشهد نزدیک حرم مطهر
                </Link>{" "}
                از هتل‌های لوکس ۵ ستاره تا هتل‌آپارتمان‌های اقتصادی در دسترس است. اگر
                قصد سفر تفریحی به جنوب کشور را دارید، می‌توانید{" "}
                <Link
                  href="/hotel/results?city=kish&guests=2"
                  className="text-primary-blue font-medium hover:underline"
                >
                  هتل‌های ساحلی کیش
                </Link>{" "}
                و اقامتگاه‌های جزیره قشم را مقایسه کنید. همچنین برای سفرهای کاری و
                فرهنگی، بهترین{" "}
                <Link
                  href="/hotel/results?city=tehran&guests=2"
                  className="text-primary-blue font-medium hover:underline"
                >
                  هتل‌های تهران
                </Link>
                ،{" "}
                <Link
                  href="/hotel/results?city=shiraz&guests=2"
                  className="text-primary-blue font-medium hover:underline"
                >
                  هتل‌ها و بوتیک‌هتل‌های شیراز
                </Link>{" "}
                و{" "}
                <Link
                  href="/hotel/results?city=isfahan&guests=2"
                  className="text-primary-blue font-medium hover:underline"
                >
                  هتل‌های اصفهان
                </Link>{" "}
                به‌صورت آنلاین قابل بررسی هستند.
              </p>
            </div>

            <div>
              <h3 className="text-base lg:text-lg font-bold text-neutral-gray9 mb-2">
                اجاره ویلا و کلبه جنگلی در شمال و اقامتگاه بوم‌گردی
              </h3>
              <p>
                علاوه بر هتل‌های شهری، علاقه‌مندان به طبیعت‌گردی می‌توانند ویلاهای
                ساحلی، کلبه‌های جنگلی و سوئیت‌های مدرن شهرهای{" "}
                <Link
                  href="/hotel/results?city=ramsar&guests=2"
                  className="text-primary-blue font-medium hover:underline"
                >
                  رامسر
                </Link>
                ،{" "}
                <Link
                  href="/hotel/results?city=rasht&guests=2"
                  className="text-primary-blue font-medium hover:underline"
                >
                  رشت
                </Link>
                ، چالوس و ساری یا اقامتگاه‌های سنتی و بوم‌گردی{" "}
                <Link
                  href="/hotel/results?city=yazd&guests=2"
                  className="text-primary-blue font-medium hover:underline"
                >
                  یزد
                </Link>{" "}
                و کرمان را با تصاویر واقعی، ظرفیت دقیق و امتیاز مهمانان قبلی مقایسه
                نمایند.
              </p>
            </div>

            <div>
              <h3 className="text-base lg:text-lg font-bold text-neutral-gray9 mb-2">
                رزرو هم‌زمان بلیط و هتل در بیلیتیکو
              </h3>
              <p>
                برای مدیریت یکپارچه سفر خود، پیش یا پس از انتخاب هتل می‌توانید{" "}
                <Link href="/" className="text-primary-blue font-medium hover:underline">
                  بلیط هواپیما
                </Link>
                ،{" "}
                <Link
                  href="/train"
                  className="text-primary-blue font-medium hover:underline"
                >
                  بلیط قطار
                </Link>{" "}
                یا{" "}
                <Link
                  href="/bus"
                  className="text-primary-blue font-medium hover:underline"
                >
                  بلیط اتوبوس
                </Link>{" "}
                خود را نیز به‌صورت آنلاین در بیلیتیکو جستجو و مقایسه کنید تا سفری
                آسوده و به‌صرفه داشته باشید.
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
