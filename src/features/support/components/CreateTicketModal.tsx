"use client";

import { useState } from "react";
import { Headphones, Send, X } from "lucide-react";

interface CreateTicketModalProps {
  open: boolean;
  creating: boolean;
  onClose: () => void;
  onSubmit: (data: { subject: string; message: string }) => Promise<boolean>;
}

export default function CreateTicketModal({
  open,
  creating,
  onClose,
  onSubmit,
}: CreateTicketModalProps) {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) return;
    const ok = await onSubmit({
      subject: subject.trim(),
      message: message.trim(),
    });
    if (ok) {
      setSubject("");
      setMessage("");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[2px] p-4">
      <div className="bg-white rounded-[24px] border border-[#E3ECF2] shadow-2xl max-w-lg w-full overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-gray2">
          <div className="flex items-center gap-2">
            <Headphones className="w-4 h-4 text-primary-blue" />
            <h3 className="text-base font-bold text-neutral-gray9">
              ثبت تیکت جدید
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-neutral-gray6 hover:bg-neutral-gray1"
            aria-label="بستن"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-neutral-gray8">
              موضوع تیکت
            </label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="مثلاً گزارش خطا در جستجو، پیشنهاد یا سوال درباره حساب کاربری"
              required
              minLength={2}
              maxLength={200}
              className="w-full h-11 px-3.5 rounded-xl border border-neutral-gray3 bg-white text-sm text-neutral-gray9 placeholder:text-neutral-gray5 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-primary-blue/15"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-neutral-gray8">
              توضیحات پیام
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="جزئیات درخواست یا سوال خود را بنویسید..."
              rows={5}
              required
              minLength={2}
              maxLength={4000}
              className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-gray3 bg-white text-sm text-neutral-gray9 placeholder:text-neutral-gray5 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-primary-blue/15"
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold border border-neutral-gray2 bg-white hover:bg-neutral-gray1 text-neutral-gray7"
            >
              انصراف
            </button>
            <button
              type="submit"
              disabled={creating || !subject.trim() || !message.trim()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-primary-blue hover:bg-primary-shade1 text-white disabled:opacity-60"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{creating ? "در حال ثبت..." : "ثبت تیکت"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
