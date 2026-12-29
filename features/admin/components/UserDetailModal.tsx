"use client";

import { Mail, Phone, X } from "lucide-react";
import type { AdminUserDetailResponse } from "@/lib/api";
import {
  RoleBadge,
  StatusBadge,
  formatFaDate,
  formatFaDateTime,
  getInitials,
} from "./AdminBadges";

interface UserDetailModalProps {
  open: boolean;
  loading: boolean;
  data: AdminUserDetailResponse | null;
  onClose: () => void;
}

export default function UserDetailModal({
  open,
  loading,
  data,
  onClose,
}: UserDetailModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[2px] p-4">
      <div className="bg-white rounded-[24px] border border-[#E3ECF2] shadow-2xl max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E7EFF5]">
          <h3 className="text-base font-bold text-neutral-gray9">
            جزئیات حساب کاربری
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-neutral-gray6 hover:bg-[#F1F6FA]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5">
          {loading || !data ? (
            <div className="py-12 text-center text-sm text-neutral-gray6">
              در حال بارگذاری اطلاعات کاربر...
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-[#F5F9FC] border border-[#E3ECF2]">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-primary-tint1 text-primary-shade1 font-bold text-base flex items-center justify-center">
                    {getInitials(
                      data.user.first_name,
                      data.user.last_name,
                      data.user.email,
                    )}
                  </div>
                  <div>
                    <p className="text-base font-bold text-neutral-gray9">
                      {`${data.user.first_name} ${data.user.last_name}`.trim()}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 mt-1 text-xs text-neutral-gray7">
                      <span className="inline-flex items-center gap-1" dir="ltr">
                        <Mail className="w-3.5 h-3.5" />
                        {data.user.email}
                      </span>
                      {data.user.phone && (
                        <span
                          className="inline-flex items-center gap-1"
                          dir="ltr"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          {data.user.phone}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <RoleBadge role={data.user.role} />
                  <StatusBadge isActive={data.user.is_active} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="p-3 rounded-xl bg-white border border-[#E3ECF2]">
                  <p className="text-[11px] text-neutral-gray6">تاریخ عضویت</p>
                  <p className="text-xs font-bold text-neutral-gray9 mt-1">
                    {formatFaDate(data.user.date_joined)}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-white border border-[#E3ECF2]">
                  <p className="text-[11px] text-neutral-gray6">آخرین ورود</p>
                  <p className="text-xs font-bold text-neutral-gray9 mt-1">
                    {formatFaDateTime(data.user.last_login)}
                  </p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
