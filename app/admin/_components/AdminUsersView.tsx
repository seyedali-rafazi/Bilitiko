"use client";

import { useCallback, useEffect, useState } from "react";
import {
  ArrowDownCircle,
  ArrowUpCircle,
  CheckCircle2,
  Eye,
  Mail,
  Phone,
  RefreshCw,
  Search,
  UserCheck,
  UserX,
  X,
} from "lucide-react";
import {
  adminPanelApi,
  type AdminUser,
  type AdminUserDetailResponse,
} from "@/lib/api";
import { useToast } from "@/components/providers/ToastProvider";
import {
  BookingStatusBadge,
  BookingTypeBadge,
  RoleBadge,
  StatusBadge,
  formatFaDate,
  formatFaDateTime,
  formatFaNumber,
  formatToman,
  getInitials,
} from "./AdminHelpers";

interface AdminUsersViewProps {
  currentUserId?: string;
  isSuperAdmin: boolean;
  onDataChanged: () => void;
}

const PAGE_SIZE = 15;

export default function AdminUsersView({
  currentUserId,
  isSuperAdmin,
  onDataChanged,
}: AdminUsersViewProps) {
  const { success, error: toastError } = useToast();

  const [users, setUsers] = useState<AdminUser[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<0 | 1 | 2 | null>(null);
  const [statusFilter, setStatusFilter] = useState<boolean | null>(null);
  const [busyUserId, setBusyUserId] = useState<string | null>(null);

  // User detail modal
  const [detailOpen, setDetailOpen] = useState(false);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailData, setDetailData] = useState<AdminUserDetailResponse | null>(
    null,
  );

  // Role confirmation modal (Super Admin only)
  const [roleTarget, setRoleTarget] = useState<{
    user: AdminUser;
    nextRole: 1 | 2;
  } | null>(null);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    try {
      const res = await adminPanelApi.getUsers({
        search: searchQuery || undefined,
        role: roleFilter,
        is_active: statusFilter,
        skip: page * PAGE_SIZE,
        limit: PAGE_SIZE,
      });
      setUsers(res.results);
      setTotal(res.total);
    } catch (err) {
      toastError(
        err instanceof Error ? err.message : "خطا در دریافت لیست کاربران",
      );
    } finally {
      setLoading(false);
    }
  }, [page, roleFilter, searchQuery, statusFilter, toastError]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  // Debounce search input
  useEffect(() => {
    const t = setTimeout(() => {
      setPage(0);
      setSearchQuery(searchInput.trim());
    }, 300);
    return () => clearTimeout(t);
  }, [searchInput]);

  const handleOpenDetail = async (userId: string) => {
    setDetailOpen(true);
    setDetailLoading(true);
    setDetailData(null);
    try {
      const data = await adminPanelApi.getUserDetail(userId);
      setDetailData(data);
    } catch (err) {
      toastError(
        err instanceof Error ? err.message : "خطا در دریافت جزئیات کاربر",
      );
      setDetailOpen(false);
    } finally {
      setDetailLoading(false);
    }
  };

  const handleConfirmRoleChange = async () => {
    if (!roleTarget) return;
    const { user, nextRole } = roleTarget;
    setBusyUserId(user.id);
    try {
      await adminPanelApi.updateUserRole(user.id, nextRole);
      success(
        nextRole === 1
          ? `${user.first_name} ${user.last_name} به ادمین ارتقا یافت.`
          : `نقش ${user.first_name} ${user.last_name} به کاربر عادی تغییر یافت.`,
      );
      setRoleTarget(null);
      await loadUsers();
      onDataChanged();
    } catch (err) {
      toastError(err instanceof Error ? err.message : "خطا در تغییر نقش کاربر");
    } finally {
      setBusyUserId(null);
    }
  };

  const handleToggleStatus = async (user: AdminUser) => {
    setBusyUserId(user.id);
    try {
      const nextStatus = !user.is_active;
      await adminPanelApi.updateUserStatus(user.id, nextStatus);
      success(
        nextStatus
          ? `حساب ${user.first_name} ${user.last_name} فعال شد.`
          : `حساب ${user.first_name} ${user.last_name} غیرفعال شد.`,
      );
      await loadUsers();
      onDataChanged();
    } catch (err) {
      toastError(
        err instanceof Error ? err.message : "خطا در تغییر وضعیت حساب کاربر",
      );
    } finally {
      setBusyUserId(null);
    }
  };

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <div className="space-y-5">
      {/* Toolbar: Search + Filters */}
      <div className="bg-[#FDFCFA] rounded-[20px] border border-[#ECE8DF] p-4 sm:p-5 shadow-[0_2px_12px_rgba(30,24,16,0.03)] space-y-4">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#8C857A] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="جستجو بر اساس نام، ایمیل یا شماره موبایل..."
              className="w-full h-11 pr-10 pl-4 rounded-xl bg-[#F8F6F1] border border-[#E7E2D8] text-sm text-[#23201B] placeholder:text-[#968F83] focus:outline-none focus:border-[#B48E50] focus:bg-white transition-colors"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-[#7C766B] bg-[#F5F2EB] px-3 py-2 rounded-xl font-medium">
              {formatFaNumber(total)} کاربر
            </span>
            <button
              type="button"
              onClick={loadUsers}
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

        {/* Filter pills */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { label: "همه نقش‌ها", value: null },
              { label: "سوپر ادمین (۰)", value: 0 as const },
              { label: "ادمین (۱)", value: 1 as const },
              { label: "کاربر عادی (۲)", value: 2 as const },
            ].map((item) => {
              const active = roleFilter === item.value;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    setRoleFilter(item.value);
                    setPage(0);
                  }}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#B48E50] text-white shadow-sm"
                      : "bg-[#F5F2EB] text-[#5F5B53] hover:bg-[#ECE7DC]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5">
            {[
              { label: "همه وضعیت‌ها", value: null },
              { label: "فعال", value: true },
              { label: "غیرفعال", value: false },
            ].map((item) => {
              const active = statusFilter === item.value;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    setStatusFilter(item.value);
                    setPage(0);
                  }}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#23201B] text-white"
                      : "bg-[#F5F2EB] text-[#5F5B53] hover:bg-[#ECE7DC]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-[#FDFCFA] rounded-[22px] border border-[#ECE8DF] shadow-[0_2px_12px_rgba(30,24,16,0.03)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="border-b border-[#EFECE4] bg-[#F8F6F1]/70 text-xs font-bold text-[#6E685D]">
                <th className="py-3.5 px-4">کاربر</th>
                <th className="py-3.5 px-4">تماس</th>
                <th className="py-3.5 px-4">نقش</th>
                <th className="py-3.5 px-4">رزروها</th>
                <th className="py-3.5 px-4">وضعیت</th>
                <th className="py-3.5 px-4">عضویت</th>
                <th className="py-3.5 px-4 text-left">عملیات</th>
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
              ) : users.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="py-12 px-4 text-center text-sm text-[#8C857A]"
                  >
                    کاربری با این فیلترها پیدا نشد.
                  </td>
                </tr>
              ) : (
                users.map((u) => {
                  const isSelf = currentUserId === u.id;
                  const canToggleStatus =
                    !isSelf &&
                    u.role !== 0 &&
                    (isSuperAdmin || u.role === 2);
                  const canChangeRole = isSuperAdmin && !isSelf && u.role !== 0;
                  const isBusy = busyUserId === u.id;

                  return (
                    <tr
                      key={u.id}
                      className="hover:bg-[#FAF8F4] transition-colors"
                    >
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-[#EFE6D5] text-[#8A6526] font-bold text-xs flex items-center justify-center shrink-0">
                            {getInitials(u.first_name, u.last_name, u.email)}
                          </div>
                          <div className="min-w-0">
                            <p className="font-bold text-[#23201B] truncate max-w-[180px]">
                              {`${u.first_name} ${u.last_name}`.trim() ||
                                "کاربر بیلیتیکو"}
                              {isSelf && (
                                <span className="mr-1.5 text-[11px] font-medium text-[#9A6F26]">
                                  (شما)
                                </span>
                              )}
                            </p>
                            <p
                              className="text-xs text-[#7C766B] truncate max-w-[200px]"
                              dir="ltr"
                            >
                              {u.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="py-3.5 px-4 text-xs text-[#5F5B53]">
                        <span dir="ltr">{u.phone || "—"}</span>
                      </td>

                      <td className="py-3.5 px-4">
                        <RoleBadge role={u.role} />
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="text-xs">
                          <span className="font-bold text-[#23201B]">
                            {formatFaNumber(u.bookings_count)}
                          </span>{" "}
                          <span className="text-[#7C766B]">رزرو</span>
                          {u.total_spent > 0 && (
                            <p className="text-[11px] text-[#8C857A] mt-0.5">
                              {formatToman(u.total_spent)}
                            </p>
                          )}
                        </div>
                      </td>

                      <td className="py-3.5 px-4">
                        <StatusBadge isActive={u.is_active} />
                      </td>

                      <td className="py-3.5 px-4 text-xs text-[#7C766B] whitespace-nowrap">
                        {formatFaDate(u.date_joined)}
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleOpenDetail(u.id)}
                            title="مشاهده جزئیات و رزروها"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#F5F2EB] hover:bg-[#EAE4D7] text-[#4A453D] transition-colors"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">جزئیات</span>
                          </button>

                          {canChangeRole && (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() =>
                                setRoleTarget({
                                  user: u,
                                  nextRole: u.role === 2 ? 1 : 2,
                                })
                              }
                              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors disabled:opacity-50 ${
                                u.role === 2
                                  ? "bg-[#FBF3E4] hover:bg-[#F5E6C8] text-[#9A6F26] border border-[#EBD6AE]"
                                  : "bg-[#F3F2EE] hover:bg-[#E7E4DC] text-[#5F5B53] border border-[#DDD8CC]"
                              }`}
                            >
                              {u.role === 2 ? (
                                <>
                                  <ArrowUpCircle className="w-3.5 h-3.5" />
                                  <span>ارتقا به ادمین</span>
                                </>
                              ) : (
                                <>
                                  <ArrowDownCircle className="w-3.5 h-3.5" />
                                  <span>تغییر به کاربر</span>
                                </>
                              )}
                            </button>
                          )}

                          {canToggleStatus && (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => handleToggleStatus(u)}
                              title={
                                u.is_active ? "غیرفعال کردن حساب" : "فعال کردن حساب"
                              }
                              className={`inline-flex items-center justify-center p-1.5 rounded-lg border transition-colors disabled:opacity-50 ${
                                u.is_active
                                  ? "border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100"
                                  : "border-emerald-200 bg-emerald-50 text-emerald-600 hover:bg-emerald-100"
                              }`}
                            >
                              {u.is_active ? (
                                <UserX className="w-3.5 h-3.5" />
                              ) : (
                                <UserCheck className="w-3.5 h-3.5" />
                              )}
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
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

      {/* Role Confirmation Modal */}
      {roleTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[2px] p-4">
          <div className="bg-[#FDFCFA] rounded-[24px] border border-[#ECE8DF] shadow-2xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#23201B]">
                {roleTarget.nextRole === 1
                  ? "ارتقای کاربر به ادمین"
                  : "تغییر نقش ادمین به کاربر عادی"}
              </h3>
              <button
                type="button"
                onClick={() => setRoleTarget(null)}
                className="p-1.5 rounded-lg text-[#7C766B] hover:bg-[#F3F0E9]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-[#5F5B53] leading-relaxed">
              {roleTarget.nextRole === 1 ? (
                <>
                  آیا مطمئن هستید که می‌خواهید{" "}
                  <strong className="text-[#23201B]">
                    {roleTarget.user.first_name} {roleTarget.user.last_name}
                  </strong>{" "}
                  را به <strong className="text-[#1774A3]">ادمین (نقش ۱)</strong>{" "}
                  ارتقا دهید؟ پس از ارتقا، این کاربر به پنل مدیریت و نظارت بر
                  کاربران دسترسی خواهد داشت.
                </>
              ) : (
                <>
                  آیا مطمئن هستید که می‌خواهید نقش{" "}
                  <strong className="text-[#23201B]">
                    {roleTarget.user.first_name} {roleTarget.user.last_name}
                  </strong>{" "}
                  را به <strong>کاربر عادی (نقش ۲)</strong> تغییر دهید؟ دسترسی او به
                  پنل مدیریت قطع خواهد شد.
                </>
              )}
            </p>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setRoleTarget(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold border border-[#E5E0D6] bg-white hover:bg-[#F5F2EB] text-[#4A453D]"
              >
                انصراف
              </button>
              <button
                type="button"
                disabled={busyUserId === roleTarget.user.id}
                onClick={handleConfirmRoleChange}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#B48E50] hover:bg-[#9D7A41] text-white disabled:opacity-50"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>تایید و اعمال تغییر</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* User Detail Modal */}
      {detailOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[2px] p-4">
          <div className="bg-[#FDFCFA] rounded-[24px] border border-[#ECE8DF] shadow-2xl max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#EFECE4]">
              <h3 className="text-base font-bold text-[#23201B]">
                جزئیات حساب کاربری
              </h3>
              <button
                type="button"
                onClick={() => setDetailOpen(false)}
                className="p-1.5 rounded-lg text-[#7C766B] hover:bg-[#F3F0E9]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5">
              {detailLoading || !detailData ? (
                <div className="py-12 text-center text-sm text-[#8C857A]">
                  در حال بارگذاری اطلاعات کاربر...
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-[#F8F6F1] border border-[#ECE8DF]">
                    <div className="flex items-center gap-3.5">
                      <div className="w-12 h-12 rounded-2xl bg-[#EFE6D5] text-[#8A6526] font-bold text-base flex items-center justify-center">
                        {getInitials(
                          detailData.user.first_name,
                          detailData.user.last_name,
                          detailData.user.email,
                        )}
                      </div>
                      <div>
                        <p className="text-base font-bold text-[#23201B]">
                          {`${detailData.user.first_name} ${detailData.user.last_name}`.trim()}
                        </p>
                        <div className="flex flex-wrap items-center gap-3 mt-1 text-xs text-[#6E685D]">
                          <span className="inline-flex items-center gap-1" dir="ltr">
                            <Mail className="w-3.5 h-3.5" />
                            {detailData.user.email}
                          </span>
                          {detailData.user.phone && (
                            <span className="inline-flex items-center gap-1" dir="ltr">
                              <Phone className="w-3.5 h-3.5" />
                              {detailData.user.phone}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <RoleBadge role={detailData.user.role} />
                      <StatusBadge isActive={detailData.user.is_active} />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                    <div className="p-3 rounded-xl bg-white border border-[#ECE8DF]">
                      <p className="text-[11px] text-[#8C857A]">تاریخ عضویت</p>
                      <p className="text-xs font-bold text-[#23201B] mt-1">
                        {formatFaDate(detailData.user.date_joined)}
                      </p>
                    </div>
                    <div className="p-3 rounded-xl bg-white border border-[#ECE8DF]">
                      <p className="text-[11px] text-[#8C857A]">آخرین ورود</p>
                      <p className="text-xs font-bold text-[#23201B] mt-1">
                        {formatFaDateTime(detailData.user.last_login)}
                      </p>
                    </div>
                    <div className="p-3 rounded-xl bg-white border border-[#ECE8DF]">
                      <p className="text-[11px] text-[#8C857A]">تعداد رزروها</p>
                      <p className="text-xs font-bold text-[#23201B] mt-1">
                        {formatFaNumber(detailData.user.bookings_count)}
                      </p>
                    </div>
                    <div className="p-3 rounded-xl bg-white border border-[#ECE8DF]">
                      <p className="text-[11px] text-[#8C857A]">مجموع خرید</p>
                      <p className="text-xs font-bold text-[#23201B] mt-1">
                        {formatToman(detailData.user.total_spent)}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-[#23201B] mb-3">
                      رزروهای اخیر کاربر
                    </h4>
                    {detailData.bookings.length === 0 ? (
                      <div className="p-6 rounded-2xl bg-[#F8F6F1] text-center text-xs text-[#8C857A]">
                        این کاربر هنوز رزروی ثبت نکرده است.
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {detailData.bookings.map((b) => (
                          <div
                            key={b.id}
                            className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-white border border-[#ECE8DF] text-xs"
                          >
                            <div className="flex items-center gap-2.5">
                              <BookingTypeBadge type={b.booking_type} />
                              <span
                                className="font-mono font-bold text-[#23201B]"
                                dir="ltr"
                              >
                                {b.tracking_code}
                              </span>
                              <span className="text-[#7C766B]">
                                ({formatFaNumber(b.passengers_count)} مسافر)
                              </span>
                            </div>
                            <div className="flex items-center gap-2.5">
                              <span className="font-bold text-[#23201B]">
                                {formatToman(b.total_price)}
                              </span>
                              <BookingStatusBadge status={b.status} />
                              <span className="text-[#8C857A]">
                                {formatFaDate(b.created_at)}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
