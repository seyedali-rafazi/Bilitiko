"use client";

import { CheckCircle2, X } from "lucide-react";
import type { AdminUser } from "@/lib/api";

interface RoleChangeModalProps {
  target: { user: AdminUser; nextRole: 1 | 2 } | null;
  busy: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export default function RoleChangeModal({
  target,
  busy,
  onClose,
  onConfirm,
}: RoleChangeModalProps) {
  if (!target) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[2px] p-4">
      <div className="bg-white rounded-[24px] border border-[#E3ECF2] shadow-2xl max-w-md w-full p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-neutral-gray9">
            {target.nextRole === 1
              ? "ارتقای کاربر به ادمین"
              : "تغییر نقش ادمین به کاربر عادی"}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-neutral-gray6 hover:bg-[#F1F6FA]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-neutral-gray7 leading-relaxed">
          {target.nextRole === 1 ? (
            <>
              آیا مطمئن هستید که می‌خواهید{" "}
              <strong className="text-neutral-gray9">
                {target.user.first_name} {target.user.last_name}
              </strong>{" "}
              را به <strong className="text-primary-shade1">ادمین</strong> ارتقا
              دهید؟ پس از ارتقا، این کاربر به پنل مدیریت و نظارت بر کاربران
              دسترسی خواهد داشت.
            </>
          ) : (
            <>
              آیا مطمئن هستید که می‌خواهید نقش{" "}
              <strong className="text-neutral-gray9">
                {target.user.first_name} {target.user.last_name}
              </strong>{" "}
              را به <strong>کاربر عادی</strong> تغییر دهید؟ دسترسی او به پنل
              مدیریت قطع خواهد شد.
            </>
          )}
        </p>

        <div className="flex items-center justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold border border-[#DCE7EE] bg-white hover:bg-[#F1F6FA] text-neutral-gray8"
          >
            انصراف
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={onConfirm}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-primary-blue hover:bg-primary-shade1 text-white disabled:opacity-50"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>تایید و اعمال تغییر</span>
          </button>
        </div>
      </div>
    </div>
  );
}
