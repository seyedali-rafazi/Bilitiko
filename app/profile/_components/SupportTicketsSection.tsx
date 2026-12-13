"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  Headphones,
  Lock,
  MessageSquare,
  Plus,
  RefreshCw,
  Send,
  User as UserIcon,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/shadcn/card";
import { supportApi, type SupportTicket } from "@/lib/api";
import { useToast } from "@/components/providers/ToastProvider";
import { toFarsiError } from "@/lib/error-messages";

function formatFaDateTime(iso?: string | null): string {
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

function TicketStatusPill({ status }: { status: SupportTicket["status"] }) {
  if (status === "answered") {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
        <CheckCircle2 className="w-3 h-3" />
        پاسخ داده شده
      </span>
    );
  }
  if (status === "closed") {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-neutral-gray1 text-neutral-gray6 border border-neutral-gray2">
        <Lock className="w-3 h-3" />
        بسته شده
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-primary-tint1 text-primary-shade1 border border-[#C6E4F5]">
      <Clock className="w-3 h-3" />
      در انتظار پاسخ
    </span>
  );
}

export default function SupportTicketsSection() {
  const { success, error: toastError } = useToast();

  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");
  const [sending, setSending] = useState(false);

  const loadTickets = useCallback(async () => {
    setLoading(true);
    try {
      const res = await supportApi.getMyTickets();
      setTickets(res.results);
      setSelectedId((prev) => {
        if (prev && res.results.some((t) => t.id === prev)) return prev;
        return res.results[0]?.id ?? null;
      });
    } catch (err: unknown) {
      toastError(toFarsiError(err, "خطا در دریافت تیکت‌های پشتیبانی"));
    } finally {
      setLoading(false);
    }
  }, [toastError]);

  useEffect(() => {
    loadTickets();
  }, [loadTickets]);

  const selectedTicket = tickets.find((t) => t.id === selectedId) ?? null;

  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTicket || !replyText.trim()) return;
    setSending(true);
    try {
      const updated = await supportApi.replyAsUser(
        selectedTicket.id,
        replyText.trim(),
      );
      setTickets((prev) =>
        prev.map((t) => (t.id === updated.id ? updated : t)),
      );
      setReplyText("");
      success("پاسخ شما با موفقیت ارسال شد.");
    } catch (err: unknown) {
      toastError(toFarsiError(err, "خطا در ارسال پاسخ"));
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Header actions */}
      <Card>
        <CardContent className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary-tint1 text-primary-blue flex items-center justify-center shrink-0">
              <Headphones className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-neutral-gray9">
                تیکت‌های پشتیبانی من
              </h2>
              <p className="text-xs text-neutral-gray6 mt-0.5">
                پیگیری وضعیت پیام‌ها و گفتگو با تیم پشتیبانی بیلیتیکو
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={loadTickets}
              disabled={loading}
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-xl border border-neutral-gray2 bg-white hover:bg-neutral-gray1 text-xs font-semibold text-neutral-gray7 transition-colors"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`}
              />
              <span>بروزرسانی</span>
            </button>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl bg-primary-blue hover:bg-primary-shade1 text-white text-xs font-bold shadow-sm transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>تیکت جدید</span>
            </Link>
          </div>
        </CardContent>
      </Card>

      {loading ? (
        <Card>
          <CardContent className="p-8 space-y-3">
            <div className="h-14 rounded-xl bg-neutral-gray1 animate-pulse" />
            <div className="h-14 rounded-xl bg-neutral-gray1 animate-pulse" />
            <div className="h-14 rounded-xl bg-neutral-gray1 animate-pulse" />
          </CardContent>
        </Card>
      ) : tickets.length === 0 ? (
        <Card>
          <CardContent className="p-10 text-center space-y-3">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-primary-tint1 text-primary-blue flex items-center justify-center">
              <MessageSquare className="w-7 h-7" />
            </div>
            <h3 className="text-base font-bold text-neutral-gray8">
              هنوز تیکتی ثبت نکرده‌اید
            </h3>
            <p className="text-xs text-neutral-gray6 max-w-sm mx-auto leading-relaxed">
              اگر سوالی درباره رزروها یا حساب کاربری خود دارید، می‌توانید از بخش
              تماس با ما تیکت جدید ثبت کنید.
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary-blue hover:bg-primary-shade1 text-white text-xs font-bold transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>ثبت اولین تیکت</span>
              </Link>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Ticket list */}
          <div className="lg:col-span-5 space-y-2.5">
            {tickets.map((ticket) => {
              const isSelected = ticket.id === selectedTicket?.id;
              return (
                <button
                  key={ticket.id}
                  type="button"
                  onClick={() => setSelectedId(ticket.id)}
                  className={`w-full text-right p-4 rounded-2xl border transition-all ${
                    isSelected
                      ? "bg-primary-tint1/60 border-primary-blue shadow-sm"
                      : "bg-white border-neutral-gray2 hover:border-primary-tint5"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span
                      dir="ltr"
                      className="font-mono text-[11px] font-bold text-primary-shade1"
                    >
                      {ticket.ticket_number}
                    </span>
                    <TicketStatusPill status={ticket.status} />
                  </div>
                  <p className="text-sm font-bold text-neutral-gray9 truncate">
                    {ticket.subject}
                  </p>
                  <div className="flex items-center justify-between gap-2 mt-2 text-[11px] text-neutral-gray6">
                    <span>
                      {ticket.messages.length.toLocaleString("fa-IR")} پیام
                    </span>
                    <span>{formatFaDateTime(ticket.updated_at)}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected ticket thread */}
          <div className="lg:col-span-7">
            {selectedTicket ? (
              <Card className="overflow-hidden">
                <div className="p-4 sm:p-5 border-b border-neutral-gray2 bg-[#F7FAFC] flex flex-wrap items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        dir="ltr"
                        className="font-mono text-xs font-bold text-primary-shade1"
                      >
                        {selectedTicket.ticket_number}
                      </span>
                      <TicketStatusPill status={selectedTicket.status} />
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-neutral-gray9 mt-1">
                      {selectedTicket.subject}
                    </h3>
                  </div>
                  <span className="text-[11px] text-neutral-gray6">
                    ثبت: {formatFaDateTime(selectedTicket.created_at)}
                  </span>
                </div>

                {/* Conversation */}
                <div className="p-4 sm:p-5 space-y-3.5 max-h-[420px] overflow-y-auto bg-white">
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
                          className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                            isAdminMsg
                              ? "bg-primary-tint1 border border-[#C6E4F5] text-neutral-gray9"
                              : "bg-neutral-gray1 border border-neutral-gray2 text-neutral-gray9"
                          }`}
                        >
                          <div className="flex items-center gap-1.5 text-[11px] font-bold mb-1">
                            {isAdminMsg ? (
                              <>
                                <Headphones className="w-3.5 h-3.5 text-primary-blue" />
                                <span className="text-primary-shade1">
                                  {msg.sender_name || "پشتیبانی بیلیتیکو"} (پشتیبانی)
                                </span>
                              </>
                            ) : (
                              <>
                                <UserIcon className="w-3.5 h-3.5 text-neutral-gray6" />
                                <span className="text-neutral-gray7">
                                  {msg.sender_name || "شما"}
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

                {/* Reply box or closed banner */}
                <div className="p-4 border-t border-neutral-gray2 bg-[#F7FAFC]">
                  {selectedTicket.status === "closed" ? (
                    <div className="flex items-center justify-center gap-2 py-2 text-xs font-medium text-neutral-gray6">
                      <Lock className="w-4 h-4" />
                      <span>
                        این تیکت توسط پشتیبانی بسته شده است. برای موضوع جدید،
                        تیکت جدید ثبت کنید.
                      </span>
                    </div>
                  ) : (
                    <form onSubmit={handleSendReply} className="space-y-2.5">
                      <textarea
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder="پاسخ خود را بنویسید..."
                        rows={3}
                        required
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-gray3 bg-white text-sm text-neutral-gray9 placeholder:text-neutral-gray5 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-primary-blue/15"
                      />
                      <div className="flex justify-end">
                        <button
                          type="submit"
                          disabled={sending || !replyText.trim()}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary-blue hover:bg-primary-shade1 disabled:opacity-60 text-white text-xs font-bold transition-colors"
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>{sending ? "در حال ارسال..." : "ارسال پاسخ"}</span>
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </Card>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
