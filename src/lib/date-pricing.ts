import { toPersianNum } from "./utils";

export interface DatePriceItem {
  date: string;
  price: number | null;
  isLoading: boolean;
  isCenter: boolean;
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

export function getPriceBounds<T extends { price: number }>(
  items: T[],
): { min: number; max: number } {
  if (items.length === 0) return { min: 0, max: 0 };
  const prices = items.map((item) => item.price);
  return { min: Math.min(...prices), max: Math.max(...prices) };
}

export function buildPriceHistogram<T extends { price: number }>(
  items: T[],
  buckets = 8,
): number[] {
  if (items.length === 0) return Array(buckets).fill(0);
  const { min, max } = getPriceBounds(items);
  const range = max - min || 1;
  const counts = Array(buckets).fill(0);
  items.forEach((item) => {
    const idx = Math.min(
      buckets - 1,
      Math.floor(((item.price - min) / range) * buckets),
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

/**
 * Orders date strip dates so the closest surrounding dates (+1, -1, +2, -2, ...)
 * are prefetched first.
 */
export function sortDatesByProximity(
  dates: string[],
  centerDate: string | null,
): string[] {
  const centerTime = centerDate ? new Date(centerDate).getTime() : 0;
  return [...dates].sort((a, b) => {
    const da = Math.abs(new Date(a).getTime() - centerTime);
    const db = Math.abs(new Date(b).getTime() - centerTime);
    if (da !== db) return da - db;
    // Prefer future date (+1 before -1)
    return b.localeCompare(a);
  });
}

/**
 * Creates a bounded concurrency queue for background date-strip prefetching
 * with full AbortSignal cancellation support.
 */
export function createConcurrencyLimiter(maxConcurrent = 3) {
  let active = 0;
  const queue: Array<() => void> = [];

  return async function runWithConcurrencyLimit<T>(
    fn: () => Promise<T>,
    signal?: AbortSignal,
  ): Promise<T> {
    if (signal?.aborted) {
      throw new DOMException("Aborted", "AbortError");
    }
    if (active >= maxConcurrent) {
      await new Promise<void>((resolve, reject) => {
        const onAbort = () => {
          const idx = queue.indexOf(start);
          if (idx !== -1) queue.splice(idx, 1);
          reject(new DOMException("Aborted", "AbortError"));
        };
        const start = () => {
          signal?.removeEventListener("abort", onAbort);
          resolve();
        };
        signal?.addEventListener("abort", onAbort, { once: true });
        queue.push(start);
      });
    }
    active++;
    try {
      return await fn();
    } finally {
      active--;
      const next = queue.shift();
      if (next) next();
    }
  };
}
