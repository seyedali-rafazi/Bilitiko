"use client";

import { useRouter } from "next/navigation";
import { ArrowLeftIcon } from "@/components/icons/BilitikoIcons";
import { DESTINATIONS as FALLBACK_DESTINATIONS } from "@/lib/constants";
import { buildFlightSearchUrl, getDefaultDepartureDate } from "@/lib/search-utils";
import { usePopularDestinations } from "@/hooks/queries";

interface DestinationItem {
  title: string;
  subtitle: string;
  image: string;
  destinationCode: string;
}

const DESTINATION_IMAGE_OVERRIDES: Record<string, string> = {
  KIH: "/destinations/kish.jpg",
};

export default function DestinationCards() {
  const router = useRouter();
  const { data: apiDestinations } = usePopularDestinations();

  const destinations: DestinationItem[] =
    apiDestinations && apiDestinations.length > 0
      ? apiDestinations.map((d) => ({
          title: d.title,
          subtitle: d.subtitle,
          image: DESTINATION_IMAGE_OVERRIDES[d.destination_code] || d.image || "",
          destinationCode: d.destination_code,
        }))
      : FALLBACK_DESTINATIONS.map((d) => ({
          ...d,
          image: DESTINATION_IMAGE_OVERRIDES[d.destinationCode] || d.image,
        }));

  const openDestination = (destinationCode: string) => {
    const today = getDefaultDepartureDate();
    router.push(
      buildFlightSearchUrl({
        origin: "THR",
        destination: destinationCode,
        departureDate: today,
        passengers: 1,
        flightClass: "economy",
      })
    );
  };

  if (destinations.length < 3) return null;

  return (
    <section className="container mx-auto px-4 mb-14 max-w-[1224px]">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {destinations.slice(0, 3).map((dest) => (
          <button
            key={dest.destinationCode}
            type="button"
            onClick={() => openDestination(dest.destinationCode)}
            style={{ minHeight: 232 }}
            className="group relative flex flex-col justify-between h-60 w-full rounded-2xl overflow-hidden text-right bg-slate-900 shadow-sm hover:shadow-xl transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-blue focus-visible:ring-offset-2"
          >
            {/* Background photo */}
            {dest.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={dest.image}
                alt={dest.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            )}

            {/* Editorial dark scrim */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-slate-950/10 transition-opacity duration-300 group-hover:from-slate-950/95" />

            {/* Top-left IATA pill */}
            <div className="relative z-10 w-full p-4 flex justify-end">
              <span
                dir="ltr"
                className="px-2.5 py-1 rounded-full bg-black/30 backdrop-blur-md border border-white/15 text-[11px] font-semibold tracking-wider text-white/95"
              >
                {dest.destinationCode}
              </span>
            </div>

            {/* Bottom-right RTL content */}
            <div className="relative z-10 w-full p-5 flex flex-col gap-3">
              <h3 className="text-xl lg:text-2xl font-bold text-white leading-snug">
                {dest.title}
              </h3>

              <div className="flex items-center justify-between pt-2.5 border-t border-white/15">
                <span className="text-xs lg:text-sm font-medium text-white/90 group-hover:text-white transition-colors">
                  {dest.subtitle}
                </span>
                <span className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center transition-all duration-300 group-hover:bg-primary-blue group-hover:border-primary-blue group-hover:-translate-x-0.5 shrink-0">
                  <ArrowLeftIcon className="w-4 h-4 text-white" />
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
