"use client";

import { useCallback, useEffect, useState } from "react";
import { RefreshCw, Search } from "lucide-react";
import { adminPanelApi, type AdminBooking } from "@/lib/api";
import { useToast } from "@/components/providers/ToastProvider";
import {
  BookingStatusBadge,
  BookingTypeBadge,
  formatFaDateTime,
  formatFaNumber,
  formatToman,
} from "./AdminHelpers";

const PAGE_SIZE = 15;

export default function AdminBookingsView() {
  const { error: toastError } = useToast();

  const [bookings, setBookings] = useState<AdminBooking[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [typeFilter, setTypeFilter] = useState<string>("");

  const loadBookings = useCallback(async () => {
    setLoading(true);
    try {
      const res = await adminPanelApi.getBookings({
        search: searchQuery || undefined,
        status: statusFilter || undefined,
        booking_type: typeFilter || undefined,
        skip: page * PAGE_SIZE,
        limit: PAGE_SIZE,
      });
      setBookings(res.results);
      setTotal(res.total);
    } catch (err) {
      toastError(
        err instanceof Error ? err.message : "خطا در دریافت لیست رزروها",
      );
    } finally {
      setLoading(false);
    }
  }, [page, searchQuery, statusFilter, typeFilter, toastError]);

  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  useEffect(() => {
    const t = setTimeout(() => {
      setPage(0);
      setSearchQuery(searchInput.trim());
    }, 300);
    return () => clearTimeout(t);
  }, [searchInput]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="bg-[#FDFCFA] rounded-[20px] border border-[#ECE8DF] p-4 sm:p-5 shadow-[0_2px_12px_rgba(30,24,16,0.03)] space-y-4">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#8C857A] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="جستجو با کد پیگیری، ایمیل یا موبایل..."
              className="w-full h-11 pr-10 pl-4 rounded-xl bg-[#F8F6F1] border border-[#E7E2D8] text-sm text-[#23201B] placeholder:text-[#968F83] focus:outline-none focus:border-[#B48E50] focus:bg-white transition-colors"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-[#7C766B] bg-[#F5F2EB] px-3 py-2 rounded-xl font-medium">
              {formatFaNumber(total)} رزرو
            </span>
            <button
              type="button"
              onClick={loadBookings}
              disabled={loading}
              className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-xl border border-[#E5E0D6] bg-white hover:bg-[#F8F6F1] text-xs font-semibold text-[#4A453D] transition-colors"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`}
              />
              <span>بروزرسانی</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { label: "همه وضعیت‌ها", value: "" },
              { label: "تایید شده", value: "confirmed" },
              { label: "در انتظار", value: "pending" },
              { label: "لغو شده", value: "cancelled" },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  setStatusFilter(item.value);
                  setPage(0);
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  statusFilter === item.value
                    ? "bg-[#B48E50] text-white"
                    : "bg-[#F5F2EB] text-[#5F5B53] hover:bg-[#ECE7DC]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            {[
              { label: "همه انواع", value: "" },
              { label: "پرواز", value: "flight" },
              { label: "قطار", value: "train" },
              { label: "اتوبوس", value: "bus" },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  setTypeFilter(item.value);
                  setPage(0);
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  typeFilter === item.value
                    ? "bg-[#23201B] text-white"
                    : "bg-[#F5F2EB] text-[#5F5B53] hover:bg-[#ECE7DC]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-[#FDFCFA] rounded-[22px] border border-[#ECE8DF] shadow-[0_2px_12px_rgba(30,24,16,0.03)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="border-b border-[#EFECE4] bg-[#F8F6F1]/70 text-xs font-bold text-[#6E685D]">
                <th className="py-3.5 px-4">کد پیگیری</th>
                <th className="py-3.5 px-4">نوع</th>
                <th className="py-3.5 px-4">کاربر / تماس</th>
                <th className="py-3.5 px-4">مسافران</th>
                <th className="py-3.5 px-4">مبلغ</th>
                <th className="py-3.5 px-4">وضعیت</th>
                <th className="py-3.5 px-4">تاریخ ثبت</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2EFE8] text-sm">
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i}>
                    <td colSpan={7} className="py-4 px-4">
                      <div className="h-10 rounded-xl bg-[#F3F0E9] animate-pulse" />
                    </td>
                  </tr>
                ))
              ) : bookings.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="py-12 px-4 text-center text-sm text-[#8C857A]"
                  >
                    رزروی با این فیلترها پیدا نشد.
                  </td>
                </tr>
              ) : (
                bookings.map((b) => (
                  <tr
                    key={b.id}
                    className="hover:bg-[#FAF8F4] transition-colors"
                  >
                    <td className="py-3.5 px-4 font-mono font-bold text-xs text-[#23201B]">
                      <span dir="ltr">{b.tracking_code}</span>
                    </td>
                    <td className="py-3.5 px-4">
                      <BookingTypeBadge type={b.booking_type} />
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="text-xs font-bold text-[#23201B]">
                        {b.user_name || "کاربر مهمان"}
                      </p>
                      <p className="text-[11px] text-[#7C766B]" dir="ltr">
                        {b.contact_email} · {b.contact_phone}
                      </p>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#4A453D]">
                      {formatFaNumber(b.passengers_count)} نفر
                    </td>
                    <td className="py-3.5 px-4 text-xs font-bold text-[#23201B] whitespace-nowrap">
                      {formatToman(b.total_price)}
                    </td>
                    <td className="py-3.5 px-4">
                      <BookingStatusBadge status={b.status} />
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#7C766B] whitespace-nowrap">
                      {formatFaDateTime(b.created_at)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-between px-5 py-3.5 border-t border-[#EFECE4] bg-[#FAF8F4]">
            <span className="text-xs text-[#7C766B]">
              صفحه {formatFaNumber(page + 1)} از {formatFaNumber(totalPages)}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={page === 0}
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-[#E5E0D6] bg-white hover:bg-[#F5F2EB] disabled:opacity-40"
              >
                قبلی
              </button>
              <button
                type="button"
                disabled={page + 1 >= totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-[#E5E0D6] bg-white hover:bg-[#F5F2EB] disabled:opacity-40"
              >
                بعدی
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
