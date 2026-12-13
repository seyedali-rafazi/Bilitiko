"use client";

import { Crown, ShieldCheck, User as UserIcon } from "lucide-react";

export function formatFaNumber(value: number | undefined | null): string {
  return Number(value ?? 0).toLocaleString("fa-IR");
}

export function formatToman(value: number | undefined | null): string {
  return `${formatFaNumber(Math.round(Number(value ?? 0)))} تومان`;
}

export function formatFaDate(iso?: string | null): string {
  if (!iso) return "—";
  try {
    return new Intl.DateTimeFormat("fa-IR", {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(new Date(iso));
  } catch {
    return "—";
  }
}

export function formatFaDateTime(iso?: string | null): string {
  if (!iso) return "—";
  try {
    return new Intl.DateTimeFormat("fa-IR", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return "—";
  }
}

export function getRoleMeta(role: number) {
  if (role === 0) {
    return {
      label: "سوپر ادمین",
      enLabel: "Super Admin",
      fullLabel: "سوپر ادمین",
      badgeClass:
        "bg-indigo-50 text-indigo-700 border border-indigo-200/80",
      Icon: Crown,
    };
  }
  if (role === 1) {
    return {
      label: "ادمین",
      enLabel: "Admin",
      fullLabel: "ادمین",
      badgeClass:
        "bg-primary-tint1 text-primary-shade1 border border-[#C6E4F5]",
      Icon: ShieldCheck,
    };
  }
  return {
    label: "کاربر عادی",
    enLabel: "User",
    fullLabel: "کاربر عادی",
    badgeClass:
      "bg-neutral-gray1 text-neutral-gray7 border border-neutral-gray2",
    Icon: UserIcon,
  };
}

export function RoleBadge({ role }: { role: number }) {
  const { label, badgeClass, Icon } = getRoleMeta(role);
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${badgeClass}`}
    >
      <Icon className="w-3.5 h-3.5 shrink-0" />
      <span>{label}</span>
    </span>
  );
}

export function StatusBadge({ isActive }: { isActive: boolean }) {
  return isActive ? (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80 whitespace-nowrap">
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
      فعال
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200/80 whitespace-nowrap">
      <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
      غیرفعال
    </span>
  );
}

export function BookingStatusBadge({ status }: { status: string }) {
  if (status === "confirmed") {
    return (
      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80">
        تایید شده
      </span>
    );
  }
  if (status === "cancelled") {
    return (
      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200/80">
        لغو شده
      </span>
    );
  }
  return (
    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200/80">
      در انتظار
    </span>
  );
}

export function BookingTypeBadge({ type }: { type: string }) {
  if (type === "flight") {
    return (
      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-sky-50 text-sky-700 border border-sky-200/70">
        پرواز
      </span>
    );
  }
  if (type === "train") {
    return (
      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-200/70">
        قطار
      </span>
    );
  }
  if (type === "bus") {
    return (
      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-teal-50 text-teal-700 border border-teal-200/70">
        اتوبوس
      </span>
    );
  }
  return (
    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-neutral-100 text-neutral-700">
      {type}
    </span>
  );
}

export function getInitials(firstName?: string, lastName?: string, email?: string): string {
  const f = (firstName || "").trim().charAt(0);
  const l = (lastName || "").trim().charAt(0);
  if (f || l) return `${f}${l}`;
  return (email || "U").charAt(0).toUpperCase();
}
