import { CheckCircle2, Clock, Lock } from "lucide-react";
import type { SupportTicket } from "@/lib/api";

interface TicketStatusPillProps {
  status: SupportTicket["status"];
}

export default function TicketStatusPill({ status }: TicketStatusPillProps) {
  if (status === "answered") {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 whitespace-nowrap">
        <CheckCircle2 className="w-3 h-3" />
        پاسخ داده شده
      </span>
    );
  }
  if (status === "closed") {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-neutral-gray1 text-neutral-gray6 border border-neutral-gray2 whitespace-nowrap">
        <Lock className="w-3 h-3" />
        بسته شده
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-primary-tint1 text-primary-shade1 border border-[#C6E4F5] whitespace-nowrap">
      <Clock className="w-3 h-3" />
      در انتظار پاسخ
    </span>
  );
}
