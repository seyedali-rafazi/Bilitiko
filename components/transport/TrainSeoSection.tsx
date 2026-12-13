"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeftIcon, TrainIcon } from "@/components/icons/BilitikoIcons";

const POPULAR_TRAIN_SEO_ROUTES = [
  { label: "بلیط قطار تهران مشهد", origin: "تهران", destination: "مشهد" },
  { label: "بلیط قطار مشهد تهران", origin: "مشهد", destination: "تهران" },
  { label: "بلیط قطار تهران شیراز", origin: "تهران", destination: "شیراز" },
  { label: "بلیط قطار تهران اصفهان", origin: "تهران", destination: "اصفهان" },
  { label: "بلیط قطار تهران تبریز", origin: "تهران", destination: "تبریز" },
  { label: "بلیط قطار تهران یزد", origin: "تهران", destination: "یزد" },
  { label: "بلیط قطار تهران بندرعباس", origin: "تهران", destination: "بندرعباس" },
  { label: "بلیط قطار تهران اهواز", origin: "تهران", destination: "اهواز" },
  { label: "بلیط قطار تهران کرمان", origin: "تهران", destination: "کرمان" },
  { label: "بلیط قطار تهران قم", origin: "تهران", destination: "قم" },
];

export default function TrainSeoSection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      aria-labelledby="train-seo-heading"
      className="container mx-auto px-4 mb-14 max-w-[1224px]"
    >
      <div className="bg-white border border-neutral-gray2 rounded-2xl p-6 lg:p-8 shadow-[0_2px_12px_rgba(15,23,42,0.03)]">
        <nav
          aria-label="مسیرهای پرجستجوی بلیط قطار"
          className="pb-6 mb-6 border-b border-neutral-gray2"
        >
          <div className="flex items-center gap-2 mb-3.5">
            <TrainIcon className="w-4 h-4 text-primary-blue" />
            <h2 className="text-sm lg:text-base font-bold text-neutral-gray9">
              مسیرهای پرجستجوی بلیط قطار داخلی
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {POPULAR_TRAIN_SEO_ROUTES.map((route) => (
              <Link
                key={`${route.origin}-${route.destination}`}
                href={`/train/results?origin=${encodeURIComponent(route.origin)}&destination=${encodeURIComponent(route.destination)}&passengers=1&tripType=oneway`}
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
                id="train-seo-heading"
                className="text-lg lg:text-xl font-bold text-neutral-gray9 mb-2.5"
              >
                خرید آنلاین بلیط قطار رجا، فدک و نورالرضا در بیلیتیکو
              </h2>
              <p>
                سفر با قطار به دلیل ایمنی بالا، آرامش کوپه‌ها و قیمت مقرون‌به‌صرفه،
                محبوب‌ترین انتخاب خانواده‌ها و مسافران مسیرهای طولانی در ایران است. در{" "}
                <strong>بیلیتیکو</strong> می‌توانید ظرفیت و نرخ{" "}
                <strong>بلیط قطار</strong> تمامی شرکت‌های ریلی را به‌صورت لحظه‌ای
                مقایسه کنید، ساعت حرکت و نوع واگن را بررسی نمایید و بدون اتلاف وقت،
                بهترین قطار را برای تاریخ سفر خود رزرو کنید.
              </p>
            </div>

            <div>
              <h3 className="text-base lg:text-lg font-bold text-neutral-gray9 mb-2">
                مقایسه قطارهای ۵ ستاره فدک، رجا، نورالرضا و قطارهای اقتصادی
              </h3>
              <p>
                بسته به بودجه و سطح امکانات مدنظر، می‌توانید بین قطارهای لوکس ۵ ستاره
                مانند <strong>قطار فدک</strong>، <strong>قطار زندگی رجا</strong> و{" "}
                <strong>قطار نورالرضا</strong> (با کوپه‌های ۴ تخته مجهز به مانیتور،
                پذیرایی گرم و امکانات هتلی) یا قطارهای ۴ تخته و ۶ تخته اقتصادی مانند{" "}
                <strong>غزال، سیمرغ، پارسی، سبز، مهتاب سیر و بن‌ریل</strong> انتخاب
                کنید. همچنین در بسیاری از مسیرهای کوتاه‌تر، قطارهای سالنی (اتوبوسی)
                سریع‌السیر با نرخ بسیار مناسب در دسترس هستند.
              </p>
            </div>

            <div>
              <h3 className="text-base lg:text-lg font-bold text-neutral-gray9 mb-2">
                پرترددترین مسیرهای ریلی کشور و نکات پیش‌فروش بلیط قطار
              </h3>
              <p>
                مسیر{" "}
                <Link
                  href={`/train/results?origin=${encodeURIComponent("تهران")}&destination=${encodeURIComponent("مشهد")}&passengers=1&tripType=oneway`}
                  className="text-primary-blue font-medium hover:underline"
                >
                  قطار تهران به مشهد
                </Link>{" "}
                پرتقاضاترین خط ریلی ایران است و پس از آن مسیرهای{" "}
                <Link
                  href={`/train/results?origin=${encodeURIComponent("تهران")}&destination=${encodeURIComponent("شیراز")}&passengers=1&tripType=oneway`}
                  className="text-primary-blue font-medium hover:underline"
                >
                  تهران شیراز
                </Link>
                ،{" "}
                <Link
                  href={`/train/results?origin=${encodeURIComponent("تهران")}&destination=${encodeURIComponent("تبریز")}&passengers=1&tripType=oneway`}
                  className="text-primary-blue font-medium hover:underline"
                >
                  تهران تبریز
                </Link>
                ،{" "}
                <Link
                  href={`/train/results?origin=${encodeURIComponent("تهران")}&destination=${encodeURIComponent("یزد")}&passengers=1&tripType=oneway`}
                  className="text-primary-blue font-medium hover:underline"
                >
                  تهران یزد
                </Link>
                ، تهران بندرعباس و تهران اهواز بیشترین مسافر را دارند. با توجه به
                تکمیل سریع ظرفیت در ایام تعطیل و مناسبت‌ها، پیشنهاد می‌کنیم از تقویم
                قیمتی روزانه در صفحه نتایج استفاده کنید تا تاریخ‌های دارای ظرفیت را
                به‌سادگی بیابید.
              </p>
            </div>

            <div>
              <h3 className="text-base lg:text-lg font-bold text-neutral-gray9 mb-2">
                تکمیل برنامه سفر با بلیط هواپیما، اتوبوس و رزرو هتل
              </h3>
              <p>
                در صورتی که ظرفیت قطار در تاریخ دلخواه شما تکمیل بود، می‌توانید
                به‌سرعت نرخ{" "}
                <Link href="/" className="text-primary-blue font-medium hover:underline">
                  بلیط هواپیما
                </Link>{" "}
                یا{" "}
                <Link
                  href="/bus"
                  className="text-primary-blue font-medium hover:underline"
                >
                  بلیط اتوبوس
                </Link>{" "}
                همان مسیر را بررسی کنید. همچنین برای اقامت در مشهد، شیراز، اصفهان و
                سایر شهرها، صفحه{" "}
                <Link
                  href="/hotel"
                  className="text-primary-blue font-medium hover:underline"
                >
                  رزرو هتل بیلیتیکو
                </Link>{" "}
                با مقایسه زنده قیمت اقامتگاه‌ها در اختیار شماست.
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
