"use client";

import { useState } from "react";
import { Headphones, Lock, Send, User as UserIcon } from "lucide-react";
import { Card } from "@/components/ui/shadcn/card";
import type { SupportTicket } from "@/lib/api";
import { formatFaDateTime } from "@/lib/format-fa";
import TicketStatusPill from "./TicketStatusPill";

interface TicketConversationPanelProps {
  ticket: SupportTicket;
  sending: boolean;
  onSendReply: (ticketId: string, message: string) => Promise<boolean>;
}

export default function TicketConversationPanel({
  ticket,
  sending,
  onSendReply,
}: TicketConversationPanelProps) {
  const [replyText, setReplyText] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    const ok = await onSendReply(ticket.id, replyText.trim());
    if (ok) setReplyText("");
  };

  return (
    <Card className="overflow-hidden">
      <div className="p-4 sm:p-5 border-b border-neutral-gray2 bg-[#F7FAFC] flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span
              dir="ltr"
              className="font-mono text-xs font-bold text-primary-shade1"
            >
              {ticket.ticket_number}
            </span>
            <TicketStatusPill status={ticket.status} />
          </div>
          <h3 className="text-sm sm:text-base font-bold text-neutral-gray9 mt-1">
            {ticket.subject}
          </h3>
        </div>
        <span className="text-[11px] text-neutral-gray6">
          ثبت: {formatFaDateTime(ticket.created_at)}
        </span>
      </div>

      {/* Conversation */}
      <div className="p-4 sm:p-5 space-y-3.5 max-h-[420px] overflow-y-auto bg-white">
        {ticket.messages.map((msg) => {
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
        {ticket.status === "closed" ? (
          <div className="flex items-center justify-center gap-2 py-2 text-xs font-medium text-neutral-gray6">
            <Lock className="w-4 h-4" />
            <span>
              این تیکت توسط پشتیبانی بسته شده است. برای موضوع جدید، تیکت جدید
              ثبت کنید.
            </span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-2.5">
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
  );
}
