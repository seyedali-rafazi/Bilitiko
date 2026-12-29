"use client";

import { useCallback, useEffect, useState } from "react";
import {
  CheckCircle2,
  Clock,
  Lock,
  Mail,
  RotateCcw,
  Send,
  User as UserIcon,
} from "lucide-react";
import { contactApi, type ContactMessage } from "@/lib/api";
import { useToast } from "@/components/providers/ToastProvider";
import { toFarsiError } from "@/lib/error-messages";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { formatFaDateTime } from "./AdminBadges";
import AdminInboxToolbar from "./AdminInboxToolbar";

const STATUS_OPTIONS = [
  { label: "همه پیام‌ها", value: "" },
  { label: "جدید", value: "new" },
  { label: "پاسخ ایمیل شده", value: "replied" },
  { label: "بسته شده", value: "closed" },
];

function ContactStatusBadge({ status }: { status: ContactMessage["status"] }) {
  if (status === "replied") {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80 whitespace-nowrap">
        <CheckCircle2 className="w-3 h-3" />
        پاسخ ایمیل شده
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
      جدید
    </span>
  );
}

export default function AdminContactMessagesView() {
  const { success, error: toastError } = useToast();

  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [searchInput, setSearchInput] = useState("");
  const searchQuery = useDebouncedValue(searchInput.trim(), 300);
  const [statusFilter, setStatusFilter] = useState("");

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");
  const [sending, setSending] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const loadMessages = useCallback(async () => {
    setLoading(true);
    try {
      const res = await contactApi.adminGetMessages({
        search: searchQuery || undefined,
        status: statusFilter || undefined,
        limit: 100,
      });
      setMessages(res.results);
      setTotal(res.total);
      setSelectedId((prev) => {
        if (prev && res.results.some((m) => m.id === prev)) return prev;
        return res.results[0]?.id ?? null;
      });
    } catch (err: unknown) {
      toastError(toFarsiError(err, "خطا در دریافت پیام‌های پشتیبانی ایمیلی"));
    } finally {
      setLoading(false);
    }
  }, [searchQuery, statusFilter, toastError]);

  useEffect(() => {
    loadMessages();
  }, [loadMessages]);

  const selectedMessage = messages.find((m) => m.id === selectedId) ?? null;

  const handleSendEmailReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMessage || !replyText.trim()) return;
    setSending(true);
    try {
      const updated = await contactApi.adminReply(
        selectedMessage.id,
        replyText.trim(),
      );
      setMessages((prev) =>
        prev.map((m) => (m.id === updated.id ? updated : m)),
      );
      setReplyText("");
      success(`پاسخ با موفقیت به ایمیل ${updated.email} ارسال شد.`);
    } catch (err: unknown) {
      toastError(toFarsiError(err, "خطا در ارسال پاسخ ایمیلی"));
    } finally {
      setSending(false);
    }
  };

  const handleToggleClose = async (
    item: ContactMessage,
    nextStatus: "closed" | "new",
  ) => {
    setUpdatingStatus(true);
    try {
      const updated = await contactApi.adminUpdateStatus(item.id, nextStatus);
      setMessages((prev) =>
        prev.map((m) => (m.id === updated.id ? updated : m)),
      );
      success(
        nextStatus === "closed"
          ? `پیام ${item.reference_code} بسته شد.`
          : `پیام ${item.reference_code} مجدداً باز شد.`,
      );
    } catch (err: unknown) {
      toastError(toFarsiError(err, "خطا در تغییر وضعیت پیام"));
    } finally {
      setUpdatingStatus(false);
    }
  };

  return (
    <div className="space-y-5">
      <AdminInboxToolbar
        searchInput={searchInput}
        onSearchChange={setSearchInput}
        searchPlaceholder="جستجو با کد پیگیری، موضوع، نام یا ایمیل..."
        totalCount={total}
        countLabel="پیام ایمیلی"
        loading={loading}
        onRefresh={loadMessages}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        statusOptions={STATUS_OPTIONS}
      />

      {loading ? (
        <div className="bg-white rounded-[22px] border border-[#E3ECF2] p-6 space-y-3">
          <div className="h-14 rounded-xl bg-[#EEF4F8] animate-pulse" />
          <div className="h-14 rounded-xl bg-[#EEF4F8] animate-pulse" />
          <div className="h-14 rounded-xl bg-[#EEF4F8] animate-pulse" />
        </div>
      ) : messages.length === 0 ? (
        <div className="bg-white rounded-[22px] border border-[#E3ECF2] p-12 text-center space-y-2">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-primary-tint1 text-primary-blue flex items-center justify-center">
            <Mail className="w-6 h-6" />
          </div>
          <p className="text-sm font-bold text-neutral-gray8">
            پیام ایمیلی با این فیلترها پیدا نشد
          </p>
          <p className="text-xs text-neutral-gray6">
            پیام‌هایی که کاربران از صفحه تماس با ما (/contact) ارسال می‌کنند در
            این بخش نمایش داده می‌شوند.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 space-y-2.5 max-h-[680px] overflow-y-auto pl-1">
            {messages.map((item) => {
              const active = item.id === selectedMessage?.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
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
                      {item.reference_code}
                    </span>
                    <ContactStatusBadge status={item.status} />
                  </div>
                  <p className="text-sm font-bold text-neutral-gray9 truncate">
                    {item.subject}
                  </p>
                  <div className="flex items-center justify-between gap-2 mt-2 text-xs text-neutral-gray6">
                    <span className="truncate">{item.name}</span>
                    <span className="shrink-0 text-[11px]">
                      {formatFaDateTime(item.updated_at)}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            {selectedMessage && (
              <div className="bg-white rounded-[22px] border border-[#E3ECF2] shadow-[0_2px_12px_rgba(12,58,82,0.03)] overflow-hidden flex flex-col">
                <div className="p-5 border-b border-[#E7EFF5] bg-[#F7FAFC] flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        dir="ltr"
                        className="font-mono text-xs font-extrabold text-primary-shade1 bg-primary-tint1 px-2.5 py-0.5 rounded-lg"
                      >
                        {selectedMessage.reference_code}
                      </span>
                      <ContactStatusBadge status={selectedMessage.status} />
                    </div>
                    <h3 className="text-base font-bold text-neutral-gray9">
                      {selectedMessage.subject}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-gray6">
                      <span className="inline-flex items-center gap-1">
                        <UserIcon className="w-3.5 h-3.5" />
                        {selectedMessage.name}
                      </span>
                      <span className="inline-flex items-center gap-1" dir="ltr">
                        <Mail className="w-3.5 h-3.5" />
                        {selectedMessage.email}
                      </span>
                    </div>
                  </div>

                  <div className="shrink-0">
                    {selectedMessage.status === "closed" ? (
                      <button
                        type="button"
                        disabled={updatingStatus}
                        onClick={() =>
                          handleToggleClose(selectedMessage, "new")
                        }
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border border-[#C6E4F5] bg-primary-tint1 text-primary-shade1 hover:bg-[#D5ECF8] transition-colors disabled:opacity-50"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>بازگشایی</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={updatingStatus}
                        onClick={() =>
                          handleToggleClose(selectedMessage, "closed")
                        }
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 transition-colors disabled:opacity-50"
                      >
                        <Lock className="w-3.5 h-3.5" />
                        <span>بستن پیام</span>
                      </button>
                    )}
                  </div>
                </div>

                <div className="p-5 space-y-3.5 max-h-[420px] overflow-y-auto">
                  <div className="flex flex-col items-start">
                    <div className="max-w-[90%] rounded-2xl px-4 py-3 bg-[#F5F9FC] border border-[#E3ECF2] text-neutral-gray9">
                      <div className="flex items-center gap-1.5 text-[11px] font-bold mb-1 text-neutral-gray7">
                        <UserIcon className="w-3.5 h-3.5 text-neutral-gray6" />
                        <span>{selectedMessage.name} (فرستنده)</span>
                      </div>
                      <p className="whitespace-pre-wrap break-words text-xs sm:text-sm leading-relaxed">
                        {selectedMessage.message}
                      </p>
                      <p className="text-[10px] text-neutral-gray6 mt-1.5 text-left">
                        {formatFaDateTime(selectedMessage.created_at)}
                      </p>
                    </div>
                  </div>

                  {selectedMessage.replies.map((reply) => (
                    <div key={reply.id} className="flex flex-col items-end">
                      <div className="max-w-[90%] rounded-2xl px-4 py-3 bg-primary-tint1 border border-[#C6E4F5] text-neutral-gray9">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold mb-1 text-primary-shade1">
                          <Mail className="w-3.5 h-3.5 text-primary-blue" />
                          <span>
                            {reply.admin_name} (ارسال شده به ایمیل کاربر)
                          </span>
                        </div>
                        <p className="whitespace-pre-wrap break-words text-xs sm:text-sm leading-relaxed">
                          {reply.body}
                        </p>
                        <p className="text-[10px] text-neutral-gray6 mt-1.5 text-left">
                          {formatFaDateTime(reply.sent_at)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-4 border-t border-[#E7EFF5] bg-[#F7FAFC]">
                  {selectedMessage.status === "closed" ? (
                    <div className="flex flex-wrap items-center justify-center gap-2 py-2 text-xs text-neutral-gray6">
                      <Lock className="w-4 h-4" />
                      <span>
                        این پیام
                        {selectedMessage.closed_by
                          ? ` توسط ${selectedMessage.closed_by}`
                          : ""}{" "}
                        بسته شده است. برای ارسال ایمیل پاسخ ابتدا آن را بازگشایی
                        کنید.
                      </span>
                    </div>
                  ) : (
                    <form onSubmit={handleSendEmailReply} className="space-y-3">
                      <div className="flex items-center gap-1.5 text-[11px] text-primary-shade1 font-medium">
                        <Mail className="w-3.5 h-3.5" />
                        <span>
                          پاسخ شما مستقیماً به ایمیل{" "}
                          <strong dir="ltr">{selectedMessage.email}</strong>{" "}
                          ارسال می‌شود.
                        </span>
                      </div>
                      <textarea
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder="متن ایمیل پاسخ را بنویسید..."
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
                            {sending
                              ? "در حال ارسال ایمیل..."
                              : "ارسال پاسخ به ایمیل کاربر"}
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
