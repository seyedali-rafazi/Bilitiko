"use client";

import { useCallback, useEffect, useState } from "react";
import { Headphones, MessageSquare, Plus, RefreshCw } from "lucide-react";
import { Card, CardContent } from "@/components/ui/shadcn/card";
import { supportApi, type SupportTicket } from "@/lib/api";
import { useToast } from "@/components/providers/ToastProvider";
import { toFarsiError } from "@/lib/error-messages";
import { formatFaDateTime } from "@/lib/format-fa";
import TicketStatusPill from "./TicketStatusPill";
import TicketConversationPanel from "./TicketConversationPanel";
import CreateTicketModal from "./CreateTicketModal";

export default function SupportTicketsSection() {
  const { success, error: toastError } = useToast();

  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [creating, setCreating] = useState(false);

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

  const handleCreateTicket = async (data: {
    subject: string;
    message: string;
  }): Promise<boolean> => {
    setCreating(true);
    try {
      const created = await supportApi.createTicket(data);
      setTickets((prev) => [created, ...prev]);
      setSelectedId(created.id);
      setCreateOpen(false);
      success(`تیکت شما با شماره ${created.ticket_number} ثبت شد.`);
      return true;
    } catch (err: unknown) {
      toastError(toFarsiError(err, "خطا در ثبت تیکت جدید"));
      return false;
    } finally {
      setCreating(false);
    }
  };

  const handleSendReply = async (
    ticketId: string,
    message: string,
  ): Promise<boolean> => {
    setSending(true);
    try {
      const updated = await supportApi.replyAsUser(ticketId, message);
      setTickets((prev) =>
        prev.map((t) => (t.id === updated.id ? updated : t)),
      );
      success("پاسخ شما با موفقیت ارسال شد.");
      return true;
    } catch (err: unknown) {
      toastError(toFarsiError(err, "خطا در ارسال پاسخ"));
      return false;
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-4">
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
                ثبت تیکت جدید و گفتگوی مستقیم با تیم پشتیبانی بیلیتیکو در پنل
                کاربری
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
            <button
              type="button"
              onClick={() => setCreateOpen(true)}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl bg-primary-blue hover:bg-primary-shade1 text-white text-xs font-bold shadow-sm transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>تیکت جدید</span>
            </button>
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
              اگر سوال، پیشنهاد یا مشکلی در سایت دارید، همین‌جا تیکت جدید ثبت
              کنید تا تیم پشتیبانی پاسخ دهد.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setCreateOpen(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary-blue hover:bg-primary-shade1 text-white text-xs font-bold transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>ثبت اولین تیکت</span>
              </button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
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

          <div className="lg:col-span-7">
            {selectedTicket && (
              <TicketConversationPanel
                ticket={selectedTicket}
                sending={sending}
                onSendReply={handleSendReply}
              />
            )}
          </div>
        </div>
      )}

      <CreateTicketModal
        open={createOpen}
        creating={creating}
        onClose={() => setCreateOpen(false)}
        onSubmit={handleCreateTicket}
      />
    </div>
  );
}
