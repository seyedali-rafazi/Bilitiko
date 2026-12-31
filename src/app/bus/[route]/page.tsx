import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import PageLayout from "@/components/layout/PageLayout";
import StructuredData from "@/components/seo/StructuredData";
import { ArrowLeftIcon, BusIcon } from "@/components/icons/BilitikoIcons";
import { constructMetadata } from "@/lib/seo/metadata";
import {
  getBreadcrumbSchema,
  getFAQPageSchema,
  getTravelServiceSchema,
} from "@/lib/seo/structured-data";
import {
  getAllStaticTransportRouteSlugs,
  getRelatedTransportRoutes,
  getTransportRouteInfo,
  parseTransportRouteSlug,
} from "@/lib/seo/transport-routes";
import TransportRouteClient from "@/components/transport/TransportRouteClient";
import TransportRouteSeoContent from "@/components/transport/TransportRouteSeoContent";

interface BusRoutePageProps {
  params: Promise<{ route: string }>;
}

export async function generateStaticParams() {
  return getAllStaticTransportRouteSlugs("bus").map((route) => ({ route }));
}

export async function generateMetadata({
  params,
}: BusRoutePageProps): Promise<Metadata> {
  const { route: rawRoute } = await params;
  const parsed = parseTransportRouteSlug(rawRoute, "bus");

  if (
    parsed.status === "invalid" ||
    !parsed.originSlug ||
    !parsed.destinationSlug
  ) {
    return constructMetadata({
      title: "مسیر اتوبوس یافت نشد",
      noindex: true,
    });
  }

  const routeInfo = getTransportRouteInfo(
    "bus",
    parsed.originSlug,
    parsed.destinationSlug,
  );
  if (!routeInfo) {
    return constructMetadata({
      title: "مسیر اتوبوس یافت نشد",
      noindex: true,
    });
  }

  const { origin, destination, slug, durationLabel } = routeInfo;

  const title = `خرید بلیط اتوبوس ${origin.name} به ${destination.name} (${origin.name} ${destination.name}) با ارزان‌ترین قیمت`;
  const description = `رزرو آنلاین و مقایسه لحظه‌ای ارزان‌ترین بلیط اتوبوس ${origin.name} به ${destination.name} (${origin.name} ${destination.name}) از تمامی تعاونی‌های معتبر (رویال سفر، همسفر، سیروسفر و ایران‌پیما). مشاهده ساعت حرکت، اتوبوس‌های VIP تخت‌شو و تقویم قیمتی با مدت سفر حدود ${durationLabel} در بیلیتیکو.`;

  return constructMetadata({
    title,
    description,
    path: `/bus/${slug}`,
    image: "/bus.webp",
    keywords: [
      `بلیط اتوبوس ${origin.name} ${destination.name}`,
      `بلیط اتوبوس ${origin.name} به ${destination.name}`,
      `خرید بلیط اتوبوس ${origin.name} ${destination.name}`,
      `قیمت بلیط اتوبوس ${origin.name} به ${destination.name}`,
      `اتوبوس VIP ${origin.name} ${destination.name}`,
      `ساعت حرکت اتوبوس ${origin.name} به ${destination.name}`,
    ],
  });
}

export default async function BusRoutePage({ params }: BusRoutePageProps) {
  const { route: rawRoute } = await params;
  const parsed = parseTransportRouteSlug(rawRoute, "bus");

  if (
    parsed.status === "invalid" ||
    !parsed.originSlug ||
    !parsed.destinationSlug
  ) {
    notFound();
  }

  if (parsed.status === "redirect" && parsed.canonicalSlug) {
    permanentRedirect(`/bus/${parsed.canonicalSlug}`);
  }

  const routeInfo = getTransportRouteInfo(
    "bus",
    parsed.originSlug,
    parsed.destinationSlug,
  );
  if (!routeInfo) {
    notFound();
  }

  const relatedFromOrigin = getRelatedTransportRoutes(
    "bus",
    "origin",
    routeInfo.origin.slug,
    routeInfo.destination.slug,
    12,
  );
  const relatedToDest = getRelatedTransportRoutes(
    "bus",
    "destination",
    routeInfo.destination.slug,
    routeInfo.origin.slug,
    12,
  );

  const breadcrumbs = getBreadcrumbSchema([
    { name: "صفحه اصلی", item: "/" },
    { name: "بلیط اتوبوس", item: "/bus" },
    {
      name: `بلیط اتوبوس ${routeInfo.origin.name} به ${routeInfo.destination.name} (${routeInfo.origin.name} ${routeInfo.destination.name})`,
      item: `/bus/${routeInfo.slug}`,
    },
  ]);

  const faqSchema = getFAQPageSchema(routeInfo.faqs);
  const serviceSchema = getTravelServiceSchema(
    `خرید بلیط اتوبوس ${routeInfo.origin.name} به ${routeInfo.destination.name}`,
    `جستجو و مقایسه آنلاین بلیط اتوبوس VIP و معمولی ${routeInfo.origin.name} به ${routeInfo.destination.name} با تقویم قیمتی در بیلیتیکو`,
    `/bus/${routeInfo.slug}`,
  );

  return (
    <PageLayout
      mobileTitle={`اتوبوس ${routeInfo.origin.name} به ${routeInfo.destination.name}`}
    >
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
            href="/bus"
            className="hover:text-primary-blue transition-colors"
          >
            بلیط اتوبوس
          </Link>
          <span>/</span>
          <span className="text-neutral-gray9 font-medium">
            {routeInfo.origin.name} به {routeInfo.destination.name}
          </span>
        </nav>

        {/* SEO Hero Header */}
        <header className="px-4 lg:px-0 mb-6">
          <div className="bg-white border border-neutral-gray2 rounded-2xl p-5 lg:p-6 search-box-shadow">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-primary-tint1 border border-primary-tint5/80 text-primary-blue flex items-center justify-center shrink-0 mt-0.5">
                  <BusIcon className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-primary-tint1 text-primary-blue border border-primary-tint5/70">
                      اتوبوس بین‌شهری VIP و معمولی
                    </span>
                  </div>
                  <h1 className="text-xl lg:text-2xl font-bold text-neutral-gray9 leading-snug">
                    بلیط اتوبوس {routeInfo.origin.name} به{" "}
                    {routeInfo.destination.name}{" "}
                    <span className="text-base lg:text-lg font-semibold text-neutral-gray6">
                      ({routeInfo.origin.name} {routeInfo.destination.name})
                    </span>
                  </h1>
                  <p className="text-xs lg:text-sm text-neutral-gray6 mt-1">
                    مقایسه لحظه‌ای قیمت و ساعت حرکت از{" "}
                    {routeInfo.origin.busTerminal} به{" "}
                    {routeInfo.destination.busTerminal}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <Link
                  href={`/bus/${routeInfo.reverseSlug}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-neutral-gray2 bg-neutral-gray1 text-xs lg:text-sm font-medium text-neutral-gray8 hover:border-primary-blue/50 hover:text-primary-blue hover:bg-primary-tint1/40 transition-colors"
                >
                  <span>
                    سرویس برگشت ({routeInfo.destination.name} به{" "}
                    {routeInfo.origin.name})
                  </span>
                  <ArrowLeftIcon className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </header>

        {/* Live Bus Results & Date Strip */}
        <TransportRouteClient
          mode="bus"
          slug={routeInfo.slug}
          originName={routeInfo.origin.name}
          destinationName={routeInfo.destination.name}
        />

        {/* Server-Rendered SEO Content, Facts, FAQs & Bottom Pill Cloud */}
        <TransportRouteSeoContent
          route={routeInfo}
          relatedFromOrigin={relatedFromOrigin}
          relatedToDest={relatedToDest}
        />
      </div>
    </PageLayout>
  );
}
