"use client";

import {
  ArrowDownCircle,
  ArrowUpCircle,
  Eye,
  UserCheck,
  UserX,
} from "lucide-react";
import type { AdminUser } from "@/lib/api";
import {
  RoleBadge,
  StatusBadge,
  formatFaDate,
  formatFaNumber,
  getInitials,
} from "./AdminBadges";

interface AdminUsersTableProps {
  users: AdminUser[];
  loading: boolean;
  page: number;
  totalPages: number;
  currentUserId?: string;
  isSuperAdmin: boolean;
  busyUserId: string | null;
  onPageChange: (nextPage: number) => void;
  onOpenDetail: (userId: string) => void;
  onSelectRoleTarget: (target: { user: AdminUser; nextRole: 1 | 2 }) => void;
  onToggleStatus: (user: AdminUser) => void;
}

export default function AdminUsersTable({
  users,
  loading,
  page,
  totalPages,
  currentUserId,
  isSuperAdmin,
  busyUserId,
  onPageChange,
  onOpenDetail,
  onSelectRoleTarget,
  onToggleStatus,
}: AdminUsersTableProps) {
  return (
    <div className="bg-white rounded-[22px] border border-[#E3ECF2] shadow-[0_2px_12px_rgba(12,58,82,0.03)] overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-right border-collapse">
          <thead>
            <tr className="border-b border-[#E7EFF5] bg-[#F5F9FC] text-xs font-bold text-neutral-gray7">
              <th className="py-3.5 px-4">کاربر</th>
              <th className="py-3.5 px-4">تماس</th>
              <th className="py-3.5 px-4">نقش</th>
              <th className="py-3.5 px-4">وضعیت</th>
              <th className="py-3.5 px-4">عضویت</th>
              <th className="py-3.5 px-4 text-left">عملیات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EEF3F7] text-sm">
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i}>
                  <td colSpan={6} className="py-4 px-4">
                    <div className="h-10 rounded-xl bg-[#EEF4F8] animate-pulse" />
                  </td>
                </tr>
              ))
            ) : users.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="py-12 px-4 text-center text-sm text-neutral-gray6"
                >
                  کاربری با این فیلترها پیدا نشد.
                </td>
              </tr>
            ) : (
              users.map((u) => {
                const isSelf = currentUserId === u.id;
                const canToggleStatus =
                  !isSelf && u.role !== 0 && (isSuperAdmin || u.role === 2);
                const canChangeRole = isSuperAdmin && !isSelf && u.role !== 0;
                const isBusy = busyUserId === u.id;

                return (
                  <tr
                    key={u.id}
                    className="hover:bg-[#F7FAFC] transition-colors"
                  >
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-primary-tint1 text-primary-shade1 font-bold text-xs flex items-center justify-center shrink-0">
                          {getInitials(u.first_name, u.last_name, u.email)}
                        </div>
                        <div className="min-w-0">
                          <p className="font-bold text-neutral-gray9 truncate max-w-[180px]">
                            {`${u.first_name} ${u.last_name}`.trim() ||
                              "کاربر بیلیتیکو"}
                            {isSelf && (
                              <span className="mr-1.5 text-[11px] font-semibold text-primary-blue">
                                (شما)
                              </span>
                            )}
                          </p>
                          <p
                            className="text-xs text-neutral-gray6 truncate max-w-[200px]"
                            dir="ltr"
                          >
                            {u.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-xs text-neutral-gray7">
                      <span dir="ltr">{u.phone || "—"}</span>
                    </td>

                    <td className="py-3.5 px-4">
                      <RoleBadge role={u.role} />
                    </td>

                    <td className="py-3.5 px-4">
                      <StatusBadge isActive={u.is_active} />
                    </td>

                    <td className="py-3.5 px-4 text-xs text-neutral-gray6 whitespace-nowrap">
                      {formatFaDate(u.date_joined)}
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => onOpenDetail(u.id)}
                          title="مشاهده جزئیات کاربر"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#F1F6FA] hover:bg-[#E2EEF6] text-neutral-gray8 transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">جزئیات</span>
                        </button>

                        {canChangeRole && (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() =>
                              onSelectRoleTarget({
                                user: u,
                                nextRole: u.role === 2 ? 1 : 2,
                              })
                            }
                            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors disabled:opacity-50 ${
                              u.role === 2
                                ? "bg-primary-tint1 hover:bg-[#D5ECF8] text-primary-shade1 border border-[#C6E4F5]"
                                : "bg-neutral-gray1 hover:bg-neutral-gray2 text-neutral-gray7 border border-neutral-gray2"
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
                            onClick={() => onToggleStatus(u)}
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

      {totalPages > 1 && (
        <div className="flex items-center justify-between px-5 py-3.5 border-t border-[#E7EFF5] bg-[#F7FAFC]">
          <span className="text-xs text-neutral-gray6">
            صفحه {formatFaNumber(page + 1)} از {formatFaNumber(totalPages)}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page === 0}
              onClick={() => onPageChange(Math.max(0, page - 1))}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-[#DCE7EE] bg-white hover:bg-[#F1F6FA] disabled:opacity-40"
            >
              قبلی
            </button>
            <button
              type="button"
              disabled={page + 1 >= totalPages}
              onClick={() => onPageChange(page + 1)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-[#DCE7EE] bg-white hover:bg-[#F1F6FA] disabled:opacity-40"
            >
              بعدی
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
