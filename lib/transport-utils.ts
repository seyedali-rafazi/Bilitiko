import { toPersianNum } from "./utils";

export const BUS_COMPANIES = [
  "ایران‌پیما",
  "تعاونی ۵",
  "رجا سفر",
  "سیروسفر",
  "ارس‌گشت",
];
export const TRAIN_COMPANIES = [
  "راه‌آهن جمهوری اسلامی ایران",
  "رجا",
  "قطار سریع‌السیر",
];

/** Derives unique companies from live trip data (always up-to-date). */
export function getUniqueCompanies(trips: TransportTrip[]): string[] {
  return Array.from(new Set(trips.map((t) => t.company))).sort();
}

export const SORT_OPTIONS = [
  { id: "cheapest", label: "ارزان‌ترین" },
  { id: "earliest", label: "زودترین حرکت" },
  { id: "latest", label: "دیرترین حرکت" },
];

export interface TransportTrip {
  _id: number;
  company: string;
  logo: string;
  tripNumber: string;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  price: number;
  availableSeats: number;
  features: string[];
  providerName?: string;
  providerSlug?: "alibaba" | "mrbilit" | "jabama" | "snapptrip" | "flytoday";
  bookingUrl?: string;
}

export function formatPriceShort(price: number): string {
  if (price >= 1_000_000) {
    return toPersianNum((price / 1_000_000).toFixed(1)) + "م";
  }
  return price.toLocaleString("fa-IR");
}

export function formatPriceFull(price: number): string {
  return price.toLocaleString("fa-IR");
}

export function getPriceBounds(trips: TransportTrip[]): {
  min: number;
  max: number;
} {
  if (trips.length === 0) return { min: 0, max: 0 };
  const prices = trips.map((t) => t.price);
  return { min: Math.min(...prices), max: Math.max(...prices) };
}

export function buildPriceHistogram(
  trips: TransportTrip[],
  buckets = 8,
): number[] {
  if (trips.length === 0) return Array(buckets).fill(0);
  const { min, max } = getPriceBounds(trips);
  const range = max - min || 1;
  const counts = Array(buckets).fill(0);
  trips.forEach((t) => {
    const idx = Math.min(
      buckets - 1,
      Math.floor(((t.price - min) / range) * buckets),
    );
    counts[idx]++;
  });
  return counts;
}

export function parseIsoDate(isoDate: string): {
  year: number;
  month: number;
  day: number;
} {
  const [year, month, day] = isoDate.split("-").map(Number);
  return { year, month, day };
}

export function addDays(isoDate: string, days: number): string {
  const { year, month, day } = parseIsoDate(isoDate);
  const d = new Date(year, month - 1, day);
  d.setDate(d.getDate() + days);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${dd}`;
}

export function formatDateLabel(isoDate: string): {
  day: string;
  month: string;
  weekday: string;
} {
  const { year, month, day } = parseIsoDate(isoDate);
  const d = new Date(year, month - 1, day);
  const weekday = d.toLocaleDateString("fa-IR", { weekday: "short" });
  const dayLabel = d.toLocaleDateString("fa-IR", { day: "numeric" });
  const monthLabel = d.toLocaleDateString("fa-IR", { month: "short" });
  return { day: dayLabel, month: monthLabel, weekday };
}

export interface DatePriceItem {
  date: string;
  price: number | null;
  isLoading: boolean;
  isCenter: boolean;
}

function getLocalTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function buildDateStripDates(
  centerDate: string | null,
  count = 9,
): string[] {
  const today = getLocalTodayIso();
  const center = centerDate || today;
  const half = Math.floor(count / 2);
  let start = addDays(center, -half);
  if (center >= today && start < today) {
    start = today;
  }
  return Array.from({ length: count }, (_, i) => addDays(start, i));
}
