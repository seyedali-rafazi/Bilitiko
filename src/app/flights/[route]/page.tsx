import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import PageLayout from "@/components/layout/PageLayout";
import StructuredData from "@/components/seo/StructuredData";
import { PlaneIcon, ArrowLeftIcon } from "@/components/icons/BilitikoIcons";
import { constructMetadata } from "@/lib/seo/metadata";
import {
  getBreadcrumbSchema,
  getFAQPageSchema,
  getTravelServiceSchema,
} from "@/lib/seo/structured-data";
import {
  getAllStaticFlightRouteSlugs,
  getFlightRouteInfo,
  getRelatedRoutesFromOrigin,
  getRelatedRoutesToDestination,
  parseFlightRouteSlug,
} from "@/lib/seo/flight-routes";
import FlightRouteClient from "./FlightRouteClient";
import FlightRouteSeoContent from "@/components/flights/FlightRouteSeoContent";

interface FlightRoutePageProps {
  params: Promise<{ route: string }>;
}

export async function generateStaticParams() {
  return getAllStaticFlightRouteSlugs().map((route) => ({ route }));
}

export async function generateMetadata({
  params,
}: FlightRoutePageProps): Promise<Metadata> {
  const { route: rawRoute } = await params;
  const parsed = parseFlightRouteSlug(rawRoute);

  if (parsed.status === "invalid" || !parsed.origin || !parsed.destination) {
    return constructMetadata({
      title: "مسیر پرواز یافت نشد",
      noindex: true,
    });
  }

  const routeInfo = getFlightRouteInfo(parsed.origin, parsed.destination);
  if (!routeInfo) {
    return constructMetadata({
      title: "مسیر پرواز یافت نشد",
      noindex: true,
    });
  }

  const { origin, destination, slug, isInternational, durationLabel } =
    routeInfo;

  const title = `خرید بلیط هواپیما ${origin.cityName} به ${destination.cityName} (${origin.cityName} ${destination.cityName}) با ارزان‌ترین قیمت`;
  const description = `رزرو آنلاین و مقایسه لحظه‌ای ارزان‌ترین بلیط هواپیما ${origin.cityName} به ${destination.cityName} (${origin.cityName} ${destination.cityName} - ${slug}). مشاهده پروازهای سیستمی و چارتری ${isInternational ? "خارجی" : "داخلی"} از ${origin.airportName} به ${destination.airportName} با مدت پرواز حدود ${durationLabel} در بیلیتیکو.`;

  return constructMetadata({
    title,
    description,
    path: `/flights/${slug}`,
    keywords: [
      `بلیط هواپیما ${origin.cityName} ${destination.cityName}`,
      `بلیط هواپیما ${origin.cityName} به ${destination.cityName}`,
      `خرید بلیط ${origin.cityName} به ${destination.cityName}`,
      `پرواز ${origin.cityName} به ${destination.cityName}`,
      `قیمت بلیط هواپیما ${origin.cityName} ${destination.cityName}`,
      `بلیط چارتر ${origin.cityName} ${destination.cityName}`,
      `بلیط ارزان ${origin.cityName} ${destination.cityName}`,
      `${origin.code} ${destination.code}`,
      slug,
    ],
  });
}

export default async function FlightRoutePage({ params }: FlightRoutePageProps) {
  const { route: rawRoute } = await params;
  const parsed = parseFlightRouteSlug(rawRoute);

  if (parsed.status === "invalid" || !parsed.origin || !parsed.destination) {
    notFound();
  }

  if (parsed.status === "redirect" && parsed.canonicalSlug) {
    permanentRedirect(`/flights/${parsed.canonicalSlug}`);
  }

  const routeInfo = getFlightRouteInfo(parsed.origin, parsed.destination);
  if (!routeInfo) {
    notFound();
  }

  const relatedFromOrigin = getRelatedRoutesFromOrigin(
    routeInfo.originCode,
    routeInfo.destinationCode,
    12,
  );
  const relatedToDest = getRelatedRoutesToDestination(
    routeInfo.destinationCode,
    routeInfo.originCode,
    12,
  );

  const breadcrumbs = getBreadcrumbSchema([
    { name: "صفحه اصلی", item: "/" },
    { name: "بلیط هواپیما", item: "/flights" },
    {
      name: `بلیط هواپیما ${routeInfo.origin.cityName} به ${routeInfo.destination.cityName} (${routeInfo.origin.cityName} ${routeInfo.destination.cityName})`,
      item: `/flights/${routeInfo.slug}`,
    },
  ]);

  const faqSchema = getFAQPageSchema(routeInfo.faqs);
  const serviceSchema = getTravelServiceSchema(
    `خرید بلیط هواپیما ${routeInfo.origin.cityName} به ${routeInfo.destination.cityName}`,
    `جستجو و مقایسه آنلاین پروازهای ${routeInfo.origin.cityName} به ${routeInfo.destination.cityName} (${routeInfo.slug}) با تقویم قیمتی در بیلیتیکو`,
    `/flights/${routeInfo.slug}`,
  );

  return (
    <PageLayout
      mobileTitle={`پرواز ${routeInfo.origin.cityName} به ${routeInfo.destination.cityName}`}
    >
      <StructuredData data={breadcrumbs} />
      <StructuredData data={faqSchema} />
      <StructuredData data={serviceSchema} />

      <div className="container mx-auto px-0 lg:px-4 py-4 lg:py-8 max-w-[1224px]">
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="مسیر صفحه"
          className="px-4 lg:px-0 mb-4 flex flex-wrap items-center gap-1.5 text-xs text-neutral-gray6"
        >
          <Link href="/" className="hover:text-primary-blue transition-colors">
            صفحه اصلی
          </Link>
          <span>/</span>
          <Link
            href="/flights"
            className="hover:text-primary-blue transition-colors"
          >
            بلیط هواپیما
          </Link>
          <span>/</span>
          <span className="text-neutral-gray9 font-medium">
            {routeInfo.origin.cityName} به {routeInfo.destination.cityName}
          </span>
        </nav>

        {/* SEO Hero Header */}
        <header className="px-4 lg:px-0 mb-6">
          <div className="bg-white border border-neutral-gray2 rounded-2xl p-5 lg:p-6 search-box-shadow">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-primary-tint1 border border-primary-tint5/80 text-primary-blue flex items-center justify-center shrink-0 mt-0.5">
                  <PlaneIcon className="w-5 h-5 rotate-180" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-primary-tint1 text-primary-blue border border-primary-tint5/70">
                      {routeInfo.isInternational
                        ? "پرواز خارجی"
                        : "پرواز داخلی"}
                    </span>
                    <span
                      dir="ltr"
                      className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-neutral-gray1 text-neutral-gray7 border border-neutral-gray2 tracking-wider"
                    >
                      {routeInfo.originCode} → {routeInfo.destinationCode}
                    </span>
                  </div>
                  <h1 className="text-xl lg:text-2xl font-bold text-neutral-gray9 leading-snug">
                    بلیط هواپیما {routeInfo.origin.cityName} به{" "}
                    {routeInfo.destination.cityName}{" "}
                    <span className="text-base lg:text-lg font-semibold text-neutral-gray6">
                      ({routeInfo.origin.cityName}{" "}
                      {routeInfo.destination.cityName})
                    </span>
                  </h1>
                  <p className="text-xs lg:text-sm text-neutral-gray6 mt-1">
                    مقایسه لحظه‌ای پروازهای سیستمی و چارتری از{" "}
                    {routeInfo.origin.airportName} به{" "}
                    {routeInfo.destination.airportName}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <Link
                  href={`/flights/${routeInfo.reverseSlug}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-neutral-gray2 bg-neutral-gray1 text-xs lg:text-sm font-medium text-neutral-gray8 hover:border-primary-blue/50 hover:text-primary-blue hover:bg-primary-tint1/40 transition-colors"
                >
                  <span>
                    پرواز برگشت ({routeInfo.destination.cityName} به{" "}
                    {routeInfo.origin.cityName})
                  </span>
                  <ArrowLeftIcon className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </header>

        {/* Live Flight Search Results & Date Strip */}
        <FlightRouteClient
          slug={routeInfo.slug}
          originCode={routeInfo.originCode}
          destinationCode={routeInfo.destinationCode}
          originName={routeInfo.origin.cityName}
          destinationName={routeInfo.destination.cityName}
        />

        {/* Server-Rendered SEO Content, Facts, FAQs & Internal Links */}
        <FlightRouteSeoContent
          route={routeInfo}
          relatedFromOrigin={relatedFromOrigin}
          relatedToDest={relatedToDest}
        />
      </div>
    </PageLayout>
  );
}
