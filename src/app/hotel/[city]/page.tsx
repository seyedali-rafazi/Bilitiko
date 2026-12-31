import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import PageLayout from "@/components/layout/PageLayout";
import StructuredData from "@/components/seo/StructuredData";
import { HotelIcon } from "@/components/icons/BilitikoIcons";
import { constructMetadata } from "@/lib/seo/metadata";
import {
  getBreadcrumbSchema,
  getFAQPageSchema,
  getTravelServiceSchema,
} from "@/lib/seo/structured-data";
import {
  getAllStaticHotelCitySlugs,
  getHotelCityInfo,
  parseHotelCitySlug,
} from "@/lib/seo/hotel-cities";
import HotelCityClient from "./HotelCityClient";
import HotelCitySeoContent from "@/components/hotel/HotelCitySeoContent";

interface HotelCityPageProps {
  params: Promise<{ city: string }>;
}

export async function generateStaticParams() {
  return getAllStaticHotelCitySlugs().map((city) => ({ city }));
}

export async function generateMetadata({
  params,
}: HotelCityPageProps): Promise<Metadata> {
  const { city: rawCity } = await params;
  const parsed = parseHotelCitySlug(rawCity);

  if (parsed.status === "invalid" || !parsed.canonicalSlug) {
    return constructMetadata({
      title: "شهر مورد نظر یافت نشد",
      noindex: true,
    });
  }

  const cityInfo = getHotelCityInfo(parsed.canonicalSlug);
  if (!cityInfo) {
    return constructMetadata({
      title: "شهر مورد نظر یافت نشد",
      noindex: true,
    });
  }

  const title = `رزرو هتل ${cityInfo.name} (هتل‌های ${cityInfo.name}) با ارزان‌ترین قیمت`;
  const description = `رزرو آنلاین و مقایسه لحظه‌ای ارزان‌ترین قیمت رزرو هتل ${cityInfo.name} (هتل‌های ${cityInfo.name}) شامل ${cityInfo.stayTypes.join("، ")}. مشاهده امتیاز واقعی مهمانان، امکانات و موقعیت مکانی بهترین هتل‌های ${cityInfo.name} در بیلیتیکو.`;

  return constructMetadata({
    title,
    description,
    path: `/hotel/${cityInfo.slug}`,
    image: "/kish.webp",
    keywords: [
      `رزرو هتل ${cityInfo.name}`,
      `هتل ${cityInfo.name}`,
      `هتل ارزان ${cityInfo.name}`,
      `قیمت هتل ${cityInfo.name}`,
      `رزرو آنلاین هتل ${cityInfo.name}`,
      `هتل آپارتمان ${cityInfo.name}`,
      `اقامتگاه ${cityInfo.name}`,
    ],
  });
}

export default async function HotelCityPage({ params }: HotelCityPageProps) {
  const { city: rawCity } = await params;
  const parsed = parseHotelCitySlug(rawCity);

  if (parsed.status === "invalid" || !parsed.canonicalSlug) {
    notFound();
  }

  if (parsed.status === "redirect") {
    permanentRedirect(`/hotel/${parsed.canonicalSlug}`);
  }

  const cityInfo = getHotelCityInfo(parsed.canonicalSlug);
  if (!cityInfo) {
    notFound();
  }

  const breadcrumbs = getBreadcrumbSchema([
    { name: "صفحه اصلی", item: "/" },
    { name: "رزرو هتل", item: "/hotel" },
    {
      name: `رزرو هتل ${cityInfo.name}`,
      item: `/hotel/${cityInfo.slug}`,
    },
  ]);

  const faqSchema = getFAQPageSchema(cityInfo.faqs);
  const serviceSchema = getTravelServiceSchema(
    `رزرو آنلاین هتل و اقامتگاه ${cityInfo.name}`,
    `مقایسه زنده قیمت هتل‌ها، هتل‌آپارتمان‌ها، ویلاها و اقامتگاه‌های ${cityInfo.name} در بیلیتیکو`,
    `/hotel/${cityInfo.slug}`,
  );

  return (
    <PageLayout mobileTitle={`هتل‌های ${cityInfo.name}`}>
      <StructuredData data={breadcrumbs} />
      <StructuredData data={faqSchema} />
      <StructuredData data={serviceSchema} />

      <div className="container mx-auto px-0 lg:px-4 py-4 lg:py-8 max-w-[1224px]">
        {/* Breadcrumb */}
        <nav
          aria-label="مسیر صفحه"
          className="px-4 lg:px-0 mb-4 flex flex-wrap items-center gap-1.5 text-xs text-neutral-gray6"
        >
          <Link href="/" className="hover:text-primary-blue transition-colors">
            صفحه اصلی
          </Link>
          <span>/</span>
          <Link
            href="/hotel"
            className="hover:text-primary-blue transition-colors"
          >
            رزرو هتل
          </Link>
          <span>/</span>
          <span className="text-neutral-gray9 font-medium">
            هتل‌های {cityInfo.name}
          </span>
        </nav>

        {/* SEO Hero Header */}
        <header className="px-4 lg:px-0 mb-6">
          <div className="bg-white border border-neutral-gray2 rounded-2xl p-5 lg:p-6 search-box-shadow">
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-primary-tint1 border border-primary-tint5/80 text-primary-blue flex items-center justify-center shrink-0 mt-0.5">
                <HotelIcon className="w-5 h-5" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-primary-tint1 text-primary-blue border border-primary-tint5/70">
                    رزرو آنلاین هتل و اقامتگاه
                  </span>
                  <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-neutral-gray1 text-neutral-gray7 border border-neutral-gray2">
                    استان {cityInfo.province}
                  </span>
                </div>
                <h1 className="text-xl lg:text-2xl font-bold text-neutral-gray9 leading-snug">
                  رزرو هتل {cityInfo.name}{" "}
                  <span className="text-base lg:text-lg font-semibold text-neutral-gray6">
                    (هتل‌های {cityInfo.name})
                  </span>
                </h1>
                <p className="text-xs lg:text-sm text-neutral-gray6 mt-1">
                  {cityInfo.heroSubtitle}
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Live Hotel Search & Filters */}
        <HotelCityClient
          apiCode={cityInfo.apiCode}
          cityName={cityInfo.name}
        />

        {/* Server-Rendered SEO Content, Facts, FAQs & Bottom Pill Cloud */}
        <HotelCitySeoContent city={cityInfo} />
      </div>
    </PageLayout>
  );
}
