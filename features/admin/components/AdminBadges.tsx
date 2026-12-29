import { Crown, ShieldCheck, User as UserIcon } from "lucide-react";
import {
  formatFaDate,
  formatFaDateTime,
  formatFaNumber,
  getInitials,
} from "@/lib/format-fa";

export { formatFaDate, formatFaDateTime, formatFaNumber, getInitials };

export function formatToman(value: number | undefined | null): string {
  return `${formatFaNumber(Math.round(Number(value ?? 0)))} تومان`;
}

export function getRoleMeta(role: number) {
  if (role === 0) {
    return {
      label: "سوپر ادمین",
      enLabel: "Super Admin",
      fullLabel: "سوپر ادمین",
      badgeClass: "bg-indigo-50 text-indigo-700 border border-indigo-200/80",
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
