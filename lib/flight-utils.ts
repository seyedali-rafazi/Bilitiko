import type { Flight } from "./types";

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

/** Derives the unique set of airlines present in the given flights array. */
export function getUniqueAirlines(flights: Flight[]): string[] {
  return Array.from(new Set(flights.map((f) => f.airline))).sort();
}

// Keep static list for fallback / legacy references
export const AIRLINES = [
  "ماهان",
  "ایران‌ایر",
  "آتا",
  "قشم‌ایر",
  "زاگرس",
  "کاسپین",
  "آسمان",
];

export const STOP_OPTIONS = [
  { value: 0, label: "بدون توقف" },
  { value: 1, label: "۱ توقف" },
];

export const SORT_OPTIONS = [
  { id: "cheapest", label: "ارزان‌ترین" },
  { id: "earliest", label: "زودترین پرواز" },
  { id: "latest", label: "دیرترین پرواز" },
  { id: "shortest", label: "کوتاه‌ترین" },
];

export function getStopsLabel(stops: number): string {
  if (stops === 0) return "بدون توقف";
  return `${stops.toLocaleString("fa-IR")} توقف`;
}
