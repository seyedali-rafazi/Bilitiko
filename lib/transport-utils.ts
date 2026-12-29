import type { TransportTrip } from "./types";

export type { TransportTrip } from "./types";
export {
  formatPriceShort,
  formatPriceFull,
  getPriceBounds,
  buildPriceHistogram,
  parseIsoDate,
  addDays,
  formatDateLabel,
  buildDateStripDates,
  type DatePriceItem,
} from "./date-pricing";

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
