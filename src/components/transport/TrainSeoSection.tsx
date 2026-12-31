import Link from "next/link";
import { TrainIcon } from "@/components/icons/BilitikoIcons";
import ExpandableSeoContent from "@/components/seo/ExpandableSeoContent";

const POPULAR_TRAIN_SEO_ROUTES = [
  { label: "بلیط قطار تهران مشهد", slug: "tehran-mashhad" },
  { label: "بلیط قطار مشهد تهران", slug: "mashhad-tehran" },
  { label: "بلیط قطار تهران شیراز", slug: "tehran-shiraz" },
  { label: "بلیط قطار تهران اصفهان", slug: "tehran-isfahan" },
  { label: "بلیط قطار تهران تبریز", slug: "tehran-tabriz" },
  { label: "بلیط قطار تهران یزد", slug: "tehran-yazd" },
  { label: "بلیط قطار تهران بندرعباس", slug: "tehran-bandar-abbas" },
  { label: "بلیط قطار تهران اهواز", slug: "tehran-ahvaz" },
  { label: "بلیط قطار تهران کرمان", slug: "tehran-kerman" },
  { label: "بلیط قطار تهران قم", slug: "tehran-qom" },
  { label: "بلیط قطار شیراز تهران", slug: "shiraz-tehran" },
  { label: "بلیط قطار اصفهان تهران", slug: "isfahan-tehran" },
  { label: "بلیط قطار تبریز تهران", slug: "tabriz-tehran" },
  { label: "بلیط قطار مشهد اصفهان", slug: "mashhad-isfahan" },
  { label: "بلیط قطار مشهد شیراز", slug: "mashhad-shiraz" },
  { label: "بلیط قطار مشهد تبریز", slug: "mashhad-tabriz" },
];

export default function TrainSeoSection() {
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
                key={route.slug}
                href={`/train/${route.slug}`}
                className="px-3.5 py-1.5 rounded-xl bg-neutral-gray1 border border-neutral-gray2 text-xs lg:text-sm text-neutral-gray7 hover:text-primary-blue hover:border-primary-blue/50 hover:bg-primary-tint1/50 transition-colors"
              >
                {route.label}
              </Link>
            ))}
          </div>
        </nav>

        <ExpandableSeoContent>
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
                  href="/train/tehran-mashhad"
                  className="text-primary-blue font-medium hover:underline"
                >
                  قطار تهران به مشهد
                </Link>{" "}
                پرتقاضاترین خط ریلی ایران است و پس از آن مسیرهای{" "}
                <Link
                  href="/train/tehran-shiraz"
                  className="text-primary-blue font-medium hover:underline"
                >
                  تهران شیراز
                </Link>
                ،{" "}
                <Link
                  href="/train/tehran-tabriz"
                  className="text-primary-blue font-medium hover:underline"
                >
                  تهران تبریز
                </Link>
                ،{" "}
                <Link
                  href="/train/tehran-yazd"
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
        </ExpandableSeoContent>
      </div>
    </section>
  );
}
