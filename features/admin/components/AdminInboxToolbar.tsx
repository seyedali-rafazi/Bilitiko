"use client";

import { RefreshCw, Search } from "lucide-react";
import { formatFaNumber } from "./AdminBadges";

export interface StatusFilterOption {
  label: string;
  value: string;
}

interface AdminInboxToolbarProps {
  searchInput: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder: string;
  totalCount: number;
  countLabel: string;
  loading: boolean;
  onRefresh: () => void;
  statusFilter: string;
  onStatusFilterChange: (value: string) => void;
  statusOptions: StatusFilterOption[];
}

export default function AdminInboxToolbar({
  searchInput,
  onSearchChange,
  searchPlaceholder,
  totalCount,
  countLabel,
  loading,
  onRefresh,
  statusFilter,
  onStatusFilterChange,
  statusOptions,
}: AdminInboxToolbarProps) {
  return (
    <div className="bg-white rounded-[20px] border border-[#E3ECF2] p-4 sm:p-5 shadow-[0_2px_12px_rgba(12,58,82,0.03)] space-y-4">
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-neutral-gray5 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={searchPlaceholder}
            className="w-full h-11 pr-10 pl-4 rounded-xl bg-[#F5F9FC] border border-[#DCE7EE] text-sm text-neutral-gray9 placeholder:text-neutral-gray5 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-primary-blue/15 focus:bg-white transition-colors"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-primary-shade1 bg-primary-tint1 px-3 py-2 rounded-xl font-semibold">
            {formatFaNumber(totalCount)} {countLabel}
          </span>
          <button
            type="button"
            onClick={onRefresh}
            disabled={loading}
            className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-xl border border-[#DCE7EE] bg-white hover:bg-[#F5F9FC] text-xs font-semibold text-neutral-gray8 transition-colors"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`}
            />
            <span>بروزرسانی</span>
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {statusOptions.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => onStatusFilterChange(item.value)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              statusFilter === item.value
                ? "bg-primary-blue text-white shadow-sm"
                : "bg-[#F1F6FA] text-neutral-gray7 hover:bg-[#E4EFF7]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
