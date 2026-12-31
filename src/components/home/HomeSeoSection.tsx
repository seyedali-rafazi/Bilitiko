import Link from "next/link";
import { PlaneIcon } from "@/components/icons/BilitikoIcons";
import ExpandableSeoContent from "@/components/seo/ExpandableSeoContent";

const POPULAR_SEO_ROUTES = [
  { label: "بلیط هواپیما تهران مشهد", slug: "THR-MHD" },
  { label: "بلیط هواپیما تهران کیش", slug: "THR-KIH" },
  { label: "بلیط هواپیما تهران شیراز", slug: "THR-SYZ" },
  { label: "بلیط هواپیما تهران اصفهان", slug: "THR-IFN" },
  { label: "بلیط هواپیما تهران تبریز", slug: "THR-TBZ" },
  { label: "بلیط هواپیما تهران اهواز", slug: "THR-AWZ" },
  { label: "بلیط هواپیما تهران قشم", slug: "THR-GSM" },
  { label: "بلیط هواپیما تهران بندرعباس", slug: "THR-BND" },
  { label: "بلیط هواپیما مشهد تهران", slug: "MHD-THR" },
  { label: "بلیط هواپیما کیش تهران", slug: "KIH-THR" },
  { label: "بلیط هواپیما شیراز تهران", slug: "SYZ-THR" },
  { label: "بلیط هواپیما اصفهان تهران", slug: "IFN-THR" },
  { label: "بلیط هواپیما مشهد کیش", slug: "MHD-KIH" },
  { label: "بلیط هواپیما شیراز کیش", slug: "SYZ-KIH" },
  { label: "بلیط هواپیما تهران استانبول", slug: "IKA-IST" },
  { label: "بلیط هواپیما تهران دبی", slug: "IKA-DXB" },
  { label: "بلیط هواپیما تهران نجف", slug: "IKA-NJF" },
  { label: "بلیط هواپیما تهران تفلیس", slug: "IKA-TBS" },
  { label: "بلیط هواپیما تهران ایروان", slug: "IKA-EVN" },
  { label: "بلیط هواپیما تهران دوحه", slug: "IKA-DOH" },
  { label: "بلیط هواپیما تهران مسقط", slug: "IKA-MCT" },
  { label: "بلیط هواپیما تهران آنتالیا", slug: "IKA-AYT" },
];

export default function HomeSeoSection() {
  return (
    <section
      aria-labelledby="home-seo-heading"
      className="container mx-auto px-4 mb-14 max-w-[1224px]"
    >
      <div className="bg-white border border-neutral-gray2 rounded-2xl p-6 lg:p-8 shadow-[0_2px_12px_rgba(15,23,42,0.03)]">
        {/* Internal links for high-intent flight routes */}
        <nav
          aria-label="مسیرهای پرجستجوی پرواز"
          className="pb-6 mb-6 border-b border-neutral-gray2"
        >
          <div className="flex items-center justify-between gap-2 mb-3.5">
            <div className="flex items-center gap-2">
              <PlaneIcon className="w-4 h-4 text-primary-blue rotate-180" />
              <h2 className="text-sm lg:text-base font-bold text-neutral-gray9">
                مسیرهای پرجستجوی بلیط هواپیما
              </h2>
            </div>
            <Link
              href="/flights"
              className="text-xs font-semibold text-primary-blue hover:underline"
            >
              همه مسیرها
            </Link>
          </div>
          <div className="flex flex-wrap gap-2">
            {POPULAR_SEO_ROUTES.map((route) => (
              <Link
                key={route.slug}
                href={`/flights/${route.slug}`}
                className="px-3.5 py-1.5 rounded-xl bg-neutral-gray1 border border-neutral-gray2 text-xs lg:text-sm text-neutral-gray7 hover:text-primary-blue hover:border-primary-blue/50 hover:bg-primary-tint1/50 transition-colors"
              >
                {route.label}
              </Link>
            ))}
          </div>
        </nav>

        {/* Rich semantic SEO editorial content (always in DOM for Googlebot) */}
        <ExpandableSeoContent>
            <div>
              <h2
                id="home-seo-heading"
                className="text-lg lg:text-xl font-bold text-neutral-gray9 mb-2.5"
              >
                خرید آنلاین بلیط هواپیما داخلی و خارجی در بیلیتیکو
              </h2>
              <p>
                <strong>بیلیتیکو</strong> سامانه هوشمند جستجو و مقایسه آنلاین{" "}
                <strong>بلیط هواپیما داخلی و خارجی</strong> است که به شما کمک
                می‌کند در کمترین زمان، پروازهای تمامی ایرلاین‌های معتبر را در
                یک صفحه بررسی کنید و بهترین گزینه را متناسب با زمان و بودجه سفر
                خود انتخاب نمایید. با استفاده از فیلترهای پیشرفته مرتب‌سازی بر
                اساس ارزان‌ترین، زودترین و کوتاه‌ترین پرواز و همچنین تقویم
                قیمتی روزانه، برنامه‌ریزی سفر بسیار ساده‌تر و شفاف‌تر خواهد
                بود.
              </p>
            </div>

            <div>
              <h3 className="text-base lg:text-lg font-bold text-neutral-gray9 mb-2">
                رزرو بلیط پرواز داخلی به سراسر ایران
              </h3>
              <p>
                برای سفرهای کاری، تفریحی و زیارتی، امکان جستجو و خرید بلیط{" "}
                <strong>پرواز داخلی</strong> در پرترددترین مسیرها از جمله{" "}
                <Link
                  href="/flights/THR-MHD"
                  className="text-primary-blue font-medium hover:underline"
                >
                  تهران به مشهد
                </Link>
                ،{" "}
                <Link
                  href="/flights/THR-KIH"
                  className="text-primary-blue font-medium hover:underline"
                >
                  تهران به جزیره کیش
                </Link>
                ،{" "}
                <Link
                  href="/flights/THR-SYZ"
                  className="text-primary-blue font-medium hover:underline"
                >
                  تهران به شیراز
                </Link>{" "}
                و{" "}
                <Link
                  href="/flights/THR-IFN"
                  className="text-primary-blue font-medium hover:underline"
                >
                  تهران به اصفهان
                </Link>{" "}
                و همچنین پرواز از فرودگاه‌های تبریز، اهواز، بندرعباس، رشت، یزد و
                قشم به‌صورت رفت و رفت‌وبرگشت در دسترس شماست. در هنگام جستجو
                می‌توانید کلاس پروازی اکونومی، بیزینس یا فرست کلاس و تعداد
                مسافران را دقیقاً مطابق نیاز خود تنظیم کنید.
              </p>
            </div>

            <div>
              <h3 className="text-base lg:text-lg font-bold text-neutral-gray9 mb-2">
                خرید بلیط پرواز خارجی به محبوب‌ترین مقاصد جهان
              </h3>
              <p>
                در بخش <strong>پرواز خارجی بیلیتیکو</strong> می‌توانید پروازهای
                مبدأ فرودگاه بین‌المللی امام خمینی (IKA) به پرطرفدارترین مقاصد
                بین‌المللی مانند{" "}
                <Link
                  href="/flights/IKA-IST"
                  className="text-primary-blue font-medium hover:underline"
                >
                  استانبول
                </Link>
                ،{" "}
                <Link
                  href="/flights/IKA-DXB"
                  className="text-primary-blue font-medium hover:underline"
                >
                  دبی
                </Link>
                ،{" "}
                <Link
                  href="/flights/IKA-NJF"
                  className="text-primary-blue font-medium hover:underline"
                >
                  نجف
                </Link>
                ،{" "}
                <Link
                  href="/flights/IKA-TBS"
                  className="text-primary-blue font-medium hover:underline"
                >
                  تفلیس
                </Link>
                ، کوالالامپور، بانکوک، پاریس، فرانکفورت، آمستردام، مسکو،
                ونکوور، تورنتو و لس آنجلس را بررسی و مقایسه کنید. جزئیات کامل
                پرواز شامل ساعت حرکت، مدت زمان پرواز، تعداد توقف و قوانین بار
                مجاز پیش از خرید نمایش داده می‌شود.
              </p>
            </div>

            <div>
              <h3 className="text-base lg:text-lg font-bold text-neutral-gray9 mb-2">
                سایر خدمات سفر: بلیط قطار، اتوبوس و رزرو هتل
              </h3>
              <p>
                علاوه بر خرید بلیط هواپیما، در بیلیتیکو می‌توانید برای سفرهای
                زمینی خود اقدام به جستجو و خرید{" "}
                <Link
                  href="/train"
                  className="text-primary-blue font-medium hover:underline"
                >
                  بلیط قطار
                </Link>{" "}
                و{" "}
                <Link
                  href="/bus"
                  className="text-primary-blue font-medium hover:underline"
                >
                  بلیط اتوبوس
                </Link>{" "}
                کنید یا پیش از سفر، بهترین اقامتگاه را از بخش{" "}
                <Link
                  href="/hotel"
                  className="text-primary-blue font-medium hover:underline"
                >
                  رزرو آنلاین هتل
                </Link>{" "}
                با مقایسه لحظه‌ای قیمت‌ها انتخاب نمایید. همچنین برای آشنایی با
                مراحل رزرو و قوانین سفر، بخش‌های{" "}
                <Link
                  href="/guide"
                  className="text-primary-blue font-medium hover:underline"
                >
                  راهنمای خرید بلیط
                </Link>{" "}
                و{" "}
                <Link
                  href="/terms"
                  className="text-primary-blue font-medium hover:underline"
                >
                  قوانین و مقررات
                </Link>{" "}
                همواره در دسترس شما هستند.
              </p>
            </div>
        </ExpandableSeoContent>
      </div>
    </section>
  );
}
