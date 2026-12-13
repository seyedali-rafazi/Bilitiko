import { BusIcon, PlaneIcon, TrainIcon } from "@/components/icons/BilitikoIcons";
import { getClassLabel } from "@/lib/constants";
import { getCityName } from "@/lib/search-utils";
import { toPersianNum } from "@/lib/utils";
import { format as formatJalali } from "date-fns-jalali";

interface SearchSummaryProps {
  origin: string | null;
  destination: string | null;
  departureDate: string | null;
  passengers: string | null;
  flightClass: string | null;
  mode?: "flight" | "bus" | "train";
}

export default function SearchSummary({
  origin,
  destination,
  departureDate,
  passengers,
  flightClass,
  mode = "flight",
}: SearchSummaryProps) {
  const Icon = mode === "bus" ? BusIcon : mode === "train" ? TrainIcon : PlaneIcon;
  const heading =
    mode === "bus"
      ? "نتایج جستجوی اتوبوس"
      : mode === "train"
        ? "نتایج جستجوی قطار"
        : "نتایج جستجو";
  const fourthLabel = mode === "flight" ? "کلاس" : "نوع سفر";
  const fourthValue =
    mode === "flight"
      ? getClassLabel(flightClass)
      : flightClass === "roundtrip"
        ? "رفت و برگشت"
        : "یک‌طرفه";

  return (
    <div className="bg-white border border-neutral-gray2 rounded-xl search-box-shadow p-4 lg:p-6 mb-6 lg:mb-8">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-primary-tint1 border border-primary-tint5/80 text-primary-blue flex items-center justify-center shrink-0">
          <Icon className="w-5 h-5" />
        </div>
        <h2 className="text-xl lg:text-2xl font-bold text-neutral-gray8">
          {heading}
        </h2>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
        <div className="bg-primary-tint1 rounded-xl p-3 lg:p-4 text-right">
          <span className="text-neutral-gray6 text-xs lg:text-sm block mb-1">
            مسیر
          </span>
          <span className="font-bold text-neutral-gray8 text-sm lg:text-base">
            {getCityName(origin)} ← {getCityName(destination)}
          </span>
        </div>
        <div className="bg-primary-tint1 rounded-xl p-3 lg:p-4 text-right">
          <span className="text-neutral-gray6 text-xs lg:text-sm block mb-1">
            تاریخ
          </span>
          <span className="font-bold text-neutral-gray8 text-sm lg:text-base">
            {departureDate
              ? toPersianNum(
                  formatJalali(new Date(departureDate), "yyyy/MM/dd"),
                )
              : "—"}
          </span>
        </div>
        <div className="bg-primary-tint1 rounded-xl p-3 lg:p-4 text-right">
          <span className="text-neutral-gray6 text-xs lg:text-sm block mb-1">
            مسافران
          </span>
          <span className="font-bold text-neutral-gray8 text-sm lg:text-base">
            {toPersianNum(passengers || "1")} نفر
          </span>
        </div>
        <div className="bg-primary-tint1 rounded-xl p-3 lg:p-4 text-right">
          <span className="text-neutral-gray6 text-xs lg:text-sm block mb-1">
            {fourthLabel}
          </span>
          <span className="font-bold text-neutral-gray8 text-sm lg:text-base">
            {fourthValue}
          </span>
        </div>
      </div>
    </div>
  );
}
