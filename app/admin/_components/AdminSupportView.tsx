"use client";

import { useCallback, useEffect, useState } from "react";
import {
  CheckCircle2,
  Clock,
  Headphones,
  Lock,
  Mail,
  MessageSquare,
  RefreshCw,
  RotateCcw,
  Search,
  Send,
  User as UserIcon,
} from "lucide-react";
import { supportApi, type SupportTicket } from "@/lib/api";
import { useToast } from "@/components/providers/ToastProvider";
import { toFarsiError } from "@/lib/error-messages";
import { formatFaDateTime, formatFaNumber } from "./AdminHelpers";

function SupportStatusBadge({ status }: { status: SupportTicket["status"] }) {
  if (status === "answered") {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80 whitespace-nowrap">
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

export default function AdminSupportView() {
  const { success, error: toastError } = useToast();

  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");
  const [sending, setSending] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const loadTickets = useCallback(async () => {
    setLoading(true);
    try {
      const res = await supportApi.adminGetTickets({
        search: searchQuery || undefined,
        status: statusFilter || undefined,
        limit: 100,
      });
      setTickets(res.results);
      setTotal(res.total);
      setSelectedId((prev) => {
        if (prev && res.results.some((t) => t.id === prev)) return prev;
        return res.results[0]?.id ?? null;
      });
    } catch (err: unknown) {
      toastError(toFarsiError(err, "خطا در دریافت تیکت‌های پشتیبانی"));
    } finally {
      setLoading(false);
    }
  }, [searchQuery, statusFilter, toastError]);

  useEffect(() => {
    loadTickets();
  }, [loadTickets]);

  useEffect(() => {
    const t = setTimeout(() => {
      setSearchQuery(searchInput.trim());
    }, 300);
    return () => clearTimeout(t);
  }, [searchInput]);

  const selectedTicket = tickets.find((t) => t.id === selectedId) ?? null;

  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTicket || !replyText.trim()) return;
    setSending(true);
    try {
      const updated = await supportApi.adminReply(
        selectedTicket.id,
        replyText.trim(),
      );
      setTickets((prev) =>
        prev.map((t) => (t.id === updated.id ? updated : t)),
      );
      setReplyText("");
      success("پاسخ شما برای کاربر ثبت شد.");
    } catch (err: unknown) {
      toastError(toFarsiError(err, "خطا در ارسال پاسخ"));
    } finally {
      setSending(false);
    }
  };

  const handleToggleClose = async (
    ticket: SupportTicket,
    nextStatus: "closed" | "open",
  ) => {
    setUpdatingStatus(true);
    try {
      const updated = await supportApi.adminUpdateStatus(ticket.id, nextStatus);
      setTickets((prev) =>
        prev.map((t) => (t.id === updated.id ? updated : t)),
      );
      success(
        nextStatus === "closed"
          ? `تیکت ${ticket.ticket_number} بسته شد.`
          : `تیکت ${ticket.ticket_number} مجدداً باز شد.`,
      );
    } catch (err: unknown) {
      toastError(toFarsiError(err, "خطا در تغییر وضعیت تیکت"));
    } finally {
      setUpdatingStatus(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="bg-white rounded-[20px] border border-[#E3ECF2] p-4 sm:p-5 shadow-[0_2px_12px_rgba(12,58,82,0.03)] space-y-4">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-neutral-gray5 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="جستجو با شماره تیکت، موضوع، نام یا ایمیل..."
              className="w-full h-11 pr-10 pl-4 rounded-xl bg-[#F5F9FC] border border-[#DCE7EE] text-sm text-neutral-gray9 placeholder:text-neutral-gray5 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-primary-blue/15 focus:bg-white transition-colors"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-primary-shade1 bg-primary-tint1 px-3 py-2 rounded-xl font-semibold">
              {formatFaNumber(total)} تیکت
            </span>
            <button
              type="button"
              onClick={loadTickets}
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
          {[
            { label: "همه تیکت‌ها", value: "" },
            { label: "در انتظار پاسخ", value: "open" },
            { label: "پاسخ داده شده", value: "answered" },
            { label: "بسته شده", value: "closed" },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => setStatusFilter(item.value)}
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

      {/* Main Split View */}
      {loading ? (
        <div className="bg-white rounded-[22px] border border-[#E3ECF2] p-6 space-y-3">
          <div className="h-14 rounded-xl bg-[#EEF4F8] animate-pulse" />
          <div className="h-14 rounded-xl bg-[#EEF4F8] animate-pulse" />
          <div className="h-14 rounded-xl bg-[#EEF4F8] animate-pulse" />
        </div>
      ) : tickets.length === 0 ? (
        <div className="bg-white rounded-[22px] border border-[#E3ECF2] p-12 text-center space-y-2">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-primary-tint1 text-primary-blue flex items-center justify-center">
            <MessageSquare className="w-6 h-6" />
          </div>
          <p className="text-sm font-bold text-neutral-gray8">
            تیکتی با این فیلترها پیدا نشد
          </p>
          <p className="text-xs text-neutral-gray6">
            تیکت‌هایی که کاربران لاگین‌شده از پنل کاربری خود ثبت می‌کنند در این
            بخش نمایش داده می‌شوند.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Ticket List */}
          <div className="lg:col-span-5 space-y-2.5 max-h-[680px] overflow-y-auto pl-1">
            {tickets.map((ticket) => {
              const active = ticket.id === selectedTicket?.id;
              return (
                <button
                  key={ticket.id}
                  type="button"
                  onClick={() => setSelectedId(ticket.id)}
                  className={`w-full text-right p-4 rounded-[18px] border transition-all ${
                    active
                      ? "bg-primary-tint1/70 border-primary-blue shadow-[0_2px_12px_rgba(29,145,204,0.12)]"
                      : "bg-white border-[#E3ECF2] hover:border-[#BFDCEF]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span
                      dir="ltr"
                      className="font-mono text-xs font-bold text-primary-shade1"
                    >
                      {ticket.ticket_number}
                    </span>
                    <SupportStatusBadge status={ticket.status} />
                  </div>
                  <p className="text-sm font-bold text-neutral-gray9 truncate">
                    {ticket.subject}
                  </p>
                  <div className="flex items-center justify-between gap-2 mt-2 text-xs text-neutral-gray6">
                    <span className="truncate">{ticket.name}</span>
                    <span className="shrink-0 text-[11px]">
                      {formatFaDateTime(ticket.updated_at)}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Ticket Conversation Detail */}
          <div className="lg:col-span-7">
            {selectedTicket && (
              <div className="bg-white rounded-[22px] border border-[#E3ECF2] shadow-[0_2px_12px_rgba(12,58,82,0.03)] overflow-hidden flex flex-col">
                {/* Ticket Header */}
                <div className="p-5 border-b border-[#E7EFF5] bg-[#F7FAFC] flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        dir="ltr"
                        className="font-mono text-xs font-extrabold text-primary-shade1 bg-primary-tint1 px-2.5 py-0.5 rounded-lg"
                      >
                        {selectedTicket.ticket_number}
                      </span>
                      <SupportStatusBadge status={selectedTicket.status} />
                    </div>
                    <h3 className="text-base font-bold text-neutral-gray9">
                      {selectedTicket.subject}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-gray6">
                      <span className="inline-flex items-center gap-1">
                        <UserIcon className="w-3.5 h-3.5" />
                        {selectedTicket.name}
                      </span>
                      <span className="inline-flex items-center gap-1" dir="ltr">
                        <Mail className="w-3.5 h-3.5" />
                        {selectedTicket.email}
                      </span>
                    </div>
                  </div>

                  {/* Close / Reopen Action */}
                  <div className="shrink-0">
                    {selectedTicket.status === "closed" ? (
                      <button
                        type="button"
                        disabled={updatingStatus}
                        onClick={() =>
                          handleToggleClose(selectedTicket, "open")
                        }
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border border-[#C6E4F5] bg-primary-tint1 text-primary-shade1 hover:bg-[#D5ECF8] transition-colors disabled:opacity-50"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>بازگشایی تیکت</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={updatingStatus}
                        onClick={() =>
                          handleToggleClose(selectedTicket, "closed")
                        }
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 transition-colors disabled:opacity-50"
                      >
                        <Lock className="w-3.5 h-3.5" />
                        <span>بستن تیکت</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Messages Thread */}
                <div className="p-5 space-y-3.5 max-h-[420px] overflow-y-auto">
                  {selectedTicket.messages.map((msg) => {
                    const isAdminMsg = msg.sender_role === "admin";
                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${
                          isAdminMsg ? "items-end" : "items-start"
                        }`}
                      >
                        <div
                          className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                            isAdminMsg
                              ? "bg-primary-tint1 border border-[#C6E4F5] text-neutral-gray9"
                              : "bg-[#F5F9FC] border border-[#E3ECF2] text-neutral-gray9"
                          }`}
                        >
                          <div className="flex items-center gap-1.5 text-[11px] font-bold mb-1">
                            {isAdminMsg ? (
                              <>
                                <Headphones className="w-3.5 h-3.5 text-primary-blue" />
                                <span className="text-primary-shade1">
                                  {msg.sender_name || "پشتیبانی"} (ادمین)
                                </span>
                              </>
                            ) : (
                              <>
                                <UserIcon className="w-3.5 h-3.5 text-neutral-gray6" />
                                <span className="text-neutral-gray7">
                                  {msg.sender_name} (کاربر)
                                </span>
                              </>
                            )}
                          </div>
                          <p className="whitespace-pre-wrap break-words text-xs sm:text-sm">
                            {msg.body}
                          </p>
                          <p className="text-[10px] text-neutral-gray6 mt-1.5 text-left">
                            {formatFaDateTime(msg.created_at)}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Admin Reply Form */}
                <div className="p-4 border-t border-[#E7EFF5] bg-[#F7FAFC]">
                  {selectedTicket.status === "closed" ? (
                    <div className="flex flex-wrap items-center justify-center gap-2 py-2 text-xs text-neutral-gray6">
                      <Lock className="w-4 h-4" />
                      <span>
                        این تیکت
                        {selectedTicket.closed_by
                          ? ` توسط ${selectedTicket.closed_by}`
                          : ""}{" "}
                        بسته شده است. برای ارسال پاسخ ابتدا تیکت را بازگشایی
                        کنید.
                      </span>
                    </div>
                  ) : (
                    <form onSubmit={handleSendReply} className="space-y-3">
                      <textarea
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder="پاسخ پشتیبانی را بنویسید..."
                        rows={3}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-[#DCE7EE] bg-white text-sm text-neutral-gray9 placeholder:text-neutral-gray5 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-primary-blue/15"
                      />
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="submit"
                          disabled={sending || !replyText.trim()}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary-blue hover:bg-primary-shade1 disabled:opacity-60 text-white text-xs font-bold shadow-sm transition-colors"
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>
                            {sending ? "در حال ارسال..." : "ارسال پاسخ به کاربر"}
                          </span>
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
