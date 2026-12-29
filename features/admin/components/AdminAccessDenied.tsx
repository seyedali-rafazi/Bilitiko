import Link from "next/link";
import { ShieldAlert } from "lucide-react";

export default function AdminAccessDenied() {
  return (
    <div className="min-h-screen bg-[#F4F8FB] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-[24px] border border-[#E3ECF2] p-8 text-center shadow-[0_6px_28px_rgba(12,58,82,0.06)] space-y-4">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
          <ShieldAlert className="w-7 h-7" />
        </div>
        <h1 className="text-lg font-bold text-neutral-gray9">
          عدم دسترسی به پنل مدیریت
        </h1>
        <p className="text-sm text-neutral-gray7 leading-relaxed">
          این بخش فقط برای مدیران و سوپر ادمین‌های سیستم قابل مشاهده است. حساب
          شما دارای سطح دسترسی کاربر عادی است.
        </p>
        <div className="flex items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="px-5 py-2.5 rounded-xl text-xs font-bold bg-primary-blue hover:bg-primary-shade1 text-white transition-colors"
          >
            بازگشت به صفحه اصلی
          </Link>
          <Link
            href="/profile"
            className="px-5 py-2.5 rounded-xl text-xs font-semibold border border-[#DCE7EE] bg-white hover:bg-[#F4F8FB] text-neutral-gray8 transition-colors"
          >
            پروفایل من
          </Link>
        </div>
      </div>
    </div>
  );
}
