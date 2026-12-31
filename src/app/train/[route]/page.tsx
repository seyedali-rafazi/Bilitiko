import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import PageLayout from "@/components/layout/PageLayout";
import StructuredData from "@/components/seo/StructuredData";
import { ArrowLeftIcon, TrainIcon } from "@/components/icons/BilitikoIcons";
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

interface TrainRoutePageProps {
  params: Promise<{ route: string }>;
}

export async function generateStaticParams() {
  return getAllStaticTransportRouteSlugs("train").map((route) => ({ route }));
}

export async function generateMetadata({
  params,
}: TrainRoutePageProps): Promise<Metadata> {
  const { route: rawRoute } = await params;
  const parsed = parseTransportRouteSlug(rawRoute, "train");

  if (
    parsed.status === "invalid" ||
    !parsed.originSlug ||
    !parsed.destinationSlug
  ) {
    return constructMetadata({
      title: "مسیر قطار یافت نشد",
      noindex: true,
    });
  }

  const routeInfo = getTransportRouteInfo(
    "train",
    parsed.originSlug,
    parsed.destinationSlug,
  );
  if (!routeInfo) {
    return constructMetadata({
      title: "مسیر قطار یافت نشد",
      noindex: true,
    });
  }

  const { origin, destination, slug, durationLabel } = routeInfo;

  const title = `خرید بلیط قطار ${origin.name} به ${destination.name} (${origin.name} ${destination.name}) با ارزان‌ترین قیمت`;
  const description = `رزرو آنلاین و مقایسه لحظه‌ای بلیط قطار ${origin.name} به ${destination.name} (${origin.name} ${destination.name}) شامل قطارهای ۵ ستاره فدک، رجا، نورالرضا و قطارهای اقتصادی. مشاهده ظرفیت خالی، قیمت و ساعت حرکت با مدت سفر حدود ${durationLabel} در بیلیتیکو.`;

  return constructMetadata({
    title,
    description,
    path: `/train/${slug}`,
    image: "/train.webp",
    keywords: [
      `بلیط قطار ${origin.name} ${destination.name}`,
      `بلیط قطار ${origin.name} به ${destination.name}`,
      `خرید بلیط قطار ${origin.name} ${destination.name}`,
      `قیمت بلیط قطار ${origin.name} به ${destination.name}`,
      `قطار فدک ${origin.name} ${destination.name}`,
      `قطار رجا ${origin.name} ${destination.name}`,
    ],
  });
}

export default async function TrainRoutePage({ params }: TrainRoutePageProps) {
  const { route: rawRoute } = await params;
  const parsed = parseTransportRouteSlug(rawRoute, "train");

  if (
    parsed.status === "invalid" ||
    !parsed.originSlug ||
    !parsed.destinationSlug
  ) {
    notFound();
  }

  if (parsed.status === "redirect" && parsed.canonicalSlug) {
    permanentRedirect(`/train/${parsed.canonicalSlug}`);
  }

  const routeInfo = getTransportRouteInfo(
    "train",
    parsed.originSlug,
    parsed.destinationSlug,
  );
  if (!routeInfo) {
    notFound();
  }

  const relatedFromOrigin = getRelatedTransportRoutes(
    "train",
    "origin",
    routeInfo.origin.slug,
    routeInfo.destination.slug,
    12,
  );
  const relatedToDest = getRelatedTransportRoutes(
    "train",
    "destination",
    routeInfo.destination.slug,
    routeInfo.origin.slug,
    12,
  );

  const breadcrumbs = getBreadcrumbSchema([
    { name: "صفحه اصلی", item: "/" },
    { name: "بلیط قطار", item: "/train" },
    {
      name: `بلیط قطار ${routeInfo.origin.name} به ${routeInfo.destination.name} (${routeInfo.origin.name} ${routeInfo.destination.name})`,
      item: `/train/${routeInfo.slug}`,
    },
  ]);

  const faqSchema = getFAQPageSchema(routeInfo.faqs);
  const serviceSchema = getTravelServiceSchema(
    `خرید بلیط قطار ${routeInfo.origin.name} به ${routeInfo.destination.name}`,
    `جستجو و مقایسه آنلاین بلیط قطار رجا، فدک و نورالرضا در مسیر ${routeInfo.origin.name} به ${routeInfo.destination.name} در بیلیتیکو`,
    `/train/${routeInfo.slug}`,
  );

  return (
    <PageLayout
      mobileTitle={`قطار ${routeInfo.origin.name} به ${routeInfo.destination.name}`}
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
            href="/train"
            className="hover:text-primary-blue transition-colors"
          >
            بلیط قطار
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
                  <TrainIcon className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-primary-tint1 text-primary-blue border border-primary-tint5/70">
                      قطارهای ۵ ستاره فدک، رجا و نورالرضا
                    </span>
                  </div>
                  <h1 className="text-xl lg:text-2xl font-bold text-neutral-gray9 leading-snug">
                    بلیط قطار {routeInfo.origin.name} به{" "}
                    {routeInfo.destination.name}{" "}
                    <span className="text-base lg:text-lg font-semibold text-neutral-gray6">
                      ({routeInfo.origin.name} {routeInfo.destination.name})
                    </span>
                  </h1>
                  <p className="text-xs lg:text-sm text-neutral-gray6 mt-1">
                    مقایسه زنده ظرفیت و قیمت از{" "}
                    {routeInfo.origin.trainStation ??
                      `ایستگاه راه‌آهن ${routeInfo.origin.name}`}{" "}
                    به{" "}
                    {routeInfo.destination.trainStation ??
                      `ایستگاه راه‌آهن ${routeInfo.destination.name}`}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <Link
                  href={`/train/${routeInfo.reverseSlug}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-neutral-gray2 bg-neutral-gray1 text-xs lg:text-sm font-medium text-neutral-gray8 hover:border-primary-blue/50 hover:text-primary-blue hover:bg-primary-tint1/40 transition-colors"
                >
                  <span>
                    قطار برگشت ({routeInfo.destination.name} به{" "}
                    {routeInfo.origin.name})
                  </span>
                  <ArrowLeftIcon className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </header>

        {/* Live Train Results & Date Strip */}
        <TransportRouteClient
          mode="train"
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
