"use client";

import { useRouter } from "next/navigation";
import { ArrowLeftIcon, BusIcon, TrainIcon } from "@/components/icons/BilitikoIcons";
import { buildTripSearchUrl, getDefaultDepartureDate } from "@/lib/search-utils";

interface TransportDestination {
  title: string;
  subtitle: string;
  image: string;
  origin: string;
  destination: string;
  badge: string;
}

const BUS_DESTINATIONS: TransportDestination[] = [
  {
    title: "سفر زیارتی به مشهد",
    subtitle: "خرید بلیط اتوبوس VIP تهران به مشهد",
    image: "/destinations/mashhad.jpg",
    origin: "تهران",
    destination: "مشهد",
    badge: "VIP ۲۵ نفره",
  },
  {
    title: "اصفهان، نصف جهان",
    subtitle: "خرید بلیط اتوبوس تهران به اصفهان",
    image: "/destinations/isfahan.jpg",
    origin: "تهران",
    destination: "اصفهان",
    badge: "حرکت ساعتی",
  },
  {
    title: "شیراز، شهر باغ و شعر",
    subtitle: "خرید بلیط اتوبوس تهران به شیراز",
    image: "/destinations/shiraz.jpg",
    origin: "تهران",
    destination: "شیراز",
    badge: "اتوبوس تخت‌شو",
  },
];

const TRAIN_DESTINATIONS: TransportDestination[] = [
  {
    title: "قطار ۵ ستاره به مشهد",
    subtitle: "رزرو بلیط قطار فدک و رجا تهران به مشهد",
    image: "/destinations/mashhad.jpg",
    origin: "تهران",
    destination: "مشهد",
    badge: "فدک و رجا",
  },
  {
    title: "سفر ریلی به شیراز",
    subtitle: "خرید بلیط قطار تهران به شیراز",
    image: "/destinations/shiraz.jpg",
    origin: "تهران",
    destination: "شیراز",
    badge: "کوپه ۴ تخته",
  },
  {
    title: "سفر ریلی به اصفهان",
    subtitle: "خرید بلیط قطار تهران به اصفهان",
    image: "/destinations/isfahan.jpg",
    origin: "تهران",
    destination: "اصفهان",
    badge: "راحت و ایمن",
  },
];

interface TransportDestinationCardsProps {
  mode: "bus" | "train";
}

export default function TransportDestinationCards({
  mode,
}: TransportDestinationCardsProps) {
  const router = useRouter();
  const destinations = mode === "bus" ? BUS_DESTINATIONS : TRAIN_DESTINATIONS;
  const Icon = mode === "bus" ? BusIcon : TrainIcon;
  const resultsPath = mode === "bus" ? "/bus/results" : "/train/results";

  const openDestination = (origin: string, destination: string) => {
    router.push(
      buildTripSearchUrl(
        resultsPath,
        {
          origin,
          destination,
          departureDate: getDefaultDepartureDate(),
          passengers: 1,
        },
        "oneway"
      )
    );
  };

  return (
    <section className="container mx-auto px-4 mb-14 max-w-[1224px]">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {destinations.map((dest) => (
          <button
            key={`${dest.origin}-${dest.destination}`}
            type="button"
            onClick={() => openDestination(dest.origin, dest.destination)}
            style={{ minHeight: 232 }}
            className="group relative flex flex-col justify-between h-60 w-full rounded-2xl overflow-hidden text-right bg-slate-900 shadow-sm hover:shadow-xl transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-blue focus-visible:ring-offset-2"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={dest.image}
              alt={dest.title}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-slate-950/10 transition-opacity duration-300 group-hover:from-slate-950/95" />

            <div className="relative z-10 w-full p-4 flex justify-end">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/35 backdrop-blur-md border border-white/15 text-[11px] font-semibold text-white/95">
                <Icon className="w-3.5 h-3.5" />
                <span>{dest.badge}</span>
              </span>
            </div>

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
