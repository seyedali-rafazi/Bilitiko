import Link from "next/link";
import PageLayout from "@/components/layout/PageLayout";
import { PlaneIcon } from "@/components/icons/BilitikoIcons";
import { getFeaturedRoutesByCategory } from "@/lib/seo/flight-routes";

export default function FlightRoutesDirectory() {
  const { domestic, international } = getFeaturedRoutesByCategory();

  return (
    <PageLayout mobileTitle="مسیرهای پرواز">
      <div className="container mx-auto px-4 py-6 lg:py-10 max-w-[1224px] space-y-8">
        <header className="bg-white border border-neutral-gray2 rounded-2xl p-6 lg:p-8 shadow-[0_2px_12px_rgba(15,23,42,0.03)]">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-primary-tint1 border border-primary-tint5/80 text-primary-blue flex items-center justify-center shrink-0">
              <PlaneIcon className="w-5 h-5 rotate-180" />
            </div>
            <h1 className="text-xl lg:text-2xl font-bold text-neutral-gray9">
              مسیرهای پرتردد بلیط هواپیما داخلی و خارجی
            </h1>
          </div>
          <p className="text-sm text-neutral-gray6 leading-relaxed">
            مسیر پرواز مورد نظر خود را از میان پرترددترین پروازهای داخلی و
            بین‌المللی انتخاب کنید تا پروازهای زنده و تقویم قیمتی را مشاهده
            نمایید.
          </p>
        </header>

        <section
          aria-labelledby="domestic-routes-heading"
          className="bg-white border border-neutral-gray2 rounded-2xl p-6 lg:p-8 shadow-[0_2px_12px_rgba(15,23,42,0.03)]"
        >
          <h2
            id="domestic-routes-heading"
            className="text-base lg:text-lg font-bold text-neutral-gray9 mb-4"
          >
            مسیرهای پرتردد پرواز داخلی
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5">
            {domestic.map((route) => (
              <Link
                key={route.slug}
                href={`/flights/${route.slug}`}
                className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-neutral-gray1 border border-neutral-gray2 text-xs lg:text-sm text-neutral-gray8 hover:text-primary-blue hover:border-primary-blue/50 hover:bg-primary-tint1/50 transition-colors"
              >
                <span className="truncate">{route.label}</span>
                <span
                  dir="ltr"
                  className="text-[11px] font-semibold text-neutral-gray5 shrink-0"
                >
                  {route.slug}
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="international-routes-heading"
          className="bg-white border border-neutral-gray2 rounded-2xl p-6 lg:p-8 shadow-[0_2px_12px_rgba(15,23,42,0.03)]"
        >
          <h2
            id="international-routes-heading"
            className="text-base lg:text-lg font-bold text-neutral-gray9 mb-4"
          >
            مسیرهای پرتردد پرواز خارجی
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5">
            {international.map((route) => (
              <Link
                key={route.slug}
                href={`/flights/${route.slug}`}
                className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-neutral-gray1 border border-neutral-gray2 text-xs lg:text-sm text-neutral-gray8 hover:text-primary-blue hover:border-primary-blue/50 hover:bg-primary-tint1/50 transition-colors"
              >
                <span className="truncate">{route.label}</span>
                <span
                  dir="ltr"
                  className="text-[11px] font-semibold text-neutral-gray5 shrink-0"
                >
                  {route.slug}
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
