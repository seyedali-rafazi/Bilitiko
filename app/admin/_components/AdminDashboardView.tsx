"use client";

import {
  ArrowUpLeft,
  CheckCircle2,
  Clock,
  DollarSign,
  ShieldCheck,
  Sparkles,
  Ticket,
  TrendingUp,
  Users,
  XCircle,
} from "lucide-react";
import type { AdminStatsResponse } from "@/lib/api";
import {
  RoleBadge,
  StatusBadge,
  formatFaDate,
  formatFaNumber,
  formatToman,
  getInitials,
} from "./AdminHelpers";

interface AdminDashboardViewProps {
  stats: AdminStatsResponse | null;
  loading: boolean;
  onNavigateTab: (tab: "overview" | "users" | "admins" | "bookings") => void;
}

export default function AdminDashboardView({
  stats,
  loading,
  onNavigateTab,
}: AdminDashboardViewProps) {
  if (loading && !stats) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="h-28 rounded-[20px] bg-white/80 border border-[#E3ECF2] animate-pulse"
            />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-8 h-72 rounded-[22px] bg-white/80 border border-[#E3ECF2] animate-pulse" />
          <div className="lg:col-span-4 h-72 rounded-[22px] bg-white/80 border border-[#E3ECF2] animate-pulse" />
        </div>
      </div>
    );
  }

  const kpiCards = [
    {
      label: "کل درآمد فروش",
      value: formatToman(stats?.total_revenue),
      icon: DollarSign,
      iconBg: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "درآمد ماه جاری",
      value: formatToman(stats?.month_revenue),
      icon: Sparkles,
      iconBg: "bg-primary-tint1 text-primary-blue",
    },
    {
      label: "کل کاربران",
      value: formatFaNumber(stats?.total_users),
      icon: Users,
      iconBg: "bg-sky-50 text-sky-600",
    },
    {
      label: "کاربران فعال",
      value: formatFaNumber(stats?.active_users),
      icon: TrendingUp,
      iconBg: "bg-indigo-50 text-indigo-600",
    },
    {
      label: "کل رزروها",
      value: formatFaNumber(stats?.total_bookings),
      icon: Ticket,
      iconBg: "bg-primary-tint1 text-primary-shade1",
    },
    {
      label: "رزروهای تایید شده",
      value: formatFaNumber(stats?.confirmed_bookings),
      icon: CheckCircle2,
      iconBg: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "رزروهای در انتظار",
      value: formatFaNumber(stats?.pending_bookings),
      icon: Clock,
      iconBg: "bg-amber-50 text-amber-600",
    },
    {
      label: "رزروهای لغو شده",
      value: formatFaNumber(stats?.cancelled_bookings),
      icon: XCircle,
      iconBg: "bg-rose-50 text-rose-600",
    },
  ];

  const roleRows = [
    {
      label: "سوپر ادمین",
      count: stats?.super_admins_count ?? 0,
      unit: "نفر",
      pillClass: "bg-indigo-50 text-indigo-700",
    },
    {
      label: "ادمین",
      count: stats?.admins_count ?? 0,
      unit: "نفر",
      pillClass: "bg-primary-tint1 text-primary-shade1",
    },
    {
      label: "کاربر عادی",
      count: stats?.regular_users_count ?? 0,
      unit: "نفر",
      pillClass: "bg-neutral-gray1 text-neutral-gray7",
    },
  ];

  const bookingTypeRows = [
    { label: "بلیط هواپیما", count: stats?.bookings_by_type?.flight ?? 0 },
    { label: "بلیط قطار", count: stats?.bookings_by_type?.train ?? 0 },
    { label: "بلیط اتوبوس", count: stats?.bookings_by_type?.bus ?? 0 },
  ];

  return (
    <div className="space-y-6">
      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="bg-white rounded-[20px] border border-[#E3ECF2] p-5 shadow-[0_2px_12px_rgba(12,58,82,0.03)] hover:shadow-[0_6px_20px_rgba(29,145,204,0.08)] transition-shadow"
            >
              <div className="flex items-start justify-between gap-3">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${card.iconBg}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-left min-w-0 flex-1">
                  <p className="text-xs font-medium text-neutral-gray6 truncate">
                    {card.label}
                  </p>
                  <p className="text-lg sm:text-xl font-bold text-neutral-gray9 mt-2 truncate">
                    {card.value}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Lower Two-Column Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Recent Users Card */}
        <div className="lg:col-span-8 bg-white rounded-[22px] border border-[#E3ECF2] p-5 sm:p-6 shadow-[0_2px_12px_rgba(12,58,82,0.03)]">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary-blue" />
              <h2 className="text-base font-bold text-neutral-gray9">
                آخرین کاربران ثبت‌نامی
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab("users")}
              className="inline-flex items-center gap-1 text-xs font-semibold text-primary-blue hover:text-primary-shade1 transition-colors"
            >
              <span>مشاهده همه</span>
              <ArrowUpLeft className="w-3.5 h-3.5" />
            </button>
          </div>

          {stats?.recent_users && stats.recent_users.length > 0 ? (
            <div className="space-y-2.5">
              {stats.recent_users.map((u) => (
                <div
                  key={u.id}
                  className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#F7FAFC] border border-[#E7EFF5] hover:border-[#C5E0F0] transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-primary-tint1 text-primary-shade1 font-bold text-sm flex items-center justify-center shrink-0">
                      {getInitials(u.first_name, u.last_name, u.email)}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-neutral-gray9 truncate">
                        {`${u.first_name} ${u.last_name}`.trim() || "کاربر بیلیتیکو"}
                      </p>
                      <p className="text-xs text-neutral-gray6 truncate" dir="ltr">
                        {u.email}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <RoleBadge role={u.role} />
                    <StatusBadge isActive={u.is_active} />
                    <span className="hidden sm:inline text-xs text-neutral-gray6">
                      {formatFaDate(u.date_joined)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-12 text-center text-sm text-neutral-gray6">
              هنوز کاربری ثبت‌نام نکرده است.
            </div>
          )}
        </div>

        {/* Distribution Summary Card */}
        <div className="lg:col-span-4 space-y-5">
          <div className="bg-white rounded-[22px] border border-[#E3ECF2] p-5 sm:p-6 shadow-[0_2px_12px_rgba(12,58,82,0.03)]">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-neutral-gray9">
                توزیع نقش کاربران
              </h2>
              <ShieldCheck className="w-4 h-4 text-primary-blue" />
            </div>
            <div className="divide-y divide-[#EEF3F7]">
              {roleRows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between py-3 first:pt-1 last:pb-1"
                >
                  <span className="text-sm font-medium text-neutral-gray8">
                    {row.label}
                  </span>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${row.pillClass}`}
                  >
                    {formatFaNumber(row.count)} {row.unit}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-[22px] border border-[#E3ECF2] p-5 sm:p-6 shadow-[0_2px_12px_rgba(12,58,82,0.03)]">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-neutral-gray9">
                توزیع رزروها بر اساس نوع
              </h2>
              <Ticket className="w-4 h-4 text-primary-blue" />
            </div>
            <div className="divide-y divide-[#EEF3F7]">
              {bookingTypeRows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between py-3 first:pt-1 last:pb-1"
                >
                  <span className="text-sm font-medium text-neutral-gray8">
                    {row.label}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-primary-tint1 text-primary-shade1">
                    {formatFaNumber(row.count)} رزرو
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
