'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Headphones, MessageSquarePlus, Send } from 'lucide-react';
import PageLayout from '@/components/layout/PageLayout';
import Hero from '@/components/layout/Hero';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { useAuth } from '@/hooks/useAuth';
import { supportApi, type SupportTicket } from '@/lib/api';
import { useToast } from '@/components/providers/ToastProvider';
import { toFarsiError } from '@/lib/error-messages';

export default function ContactClient() {
  const { user, isLoggedIn } = useAuth();
  const { success, error: toastError } = useToast();

  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [createdTicket, setCreatedTicket] = useState<SupportTicket | null>(null);

  useEffect(() => {
    if (!user) return;
    const fullName = `${user.firstName ?? ''} ${user.lastName ?? ''}`.trim();
    setForm((prev) => ({
      ...prev,
      name: prev.name || fullName,
      email: prev.email || user.email || '',
    }));
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.message.trim()) {
      toastError('لطفاً متن پیام خود را وارد کنید.');
      return;
    }

    setSubmitting(true);
    try {
      const ticket = await supportApi.createTicket({
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
      });
      setCreatedTicket(ticket);
      setForm((prev) => ({ ...prev, subject: '', message: '' }));
      success(`تیکت شما با شماره ${ticket.ticket_number} ثبت شد.`);
    } catch (err: unknown) {
      toastError(toFarsiError(err, 'خطا در ارسال پیام. لطفاً دوباره تلاش کنید.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageLayout mobileTitle="تماس و پشتیبانی">
      <Hero
        title="پشتیبانی و ثبت تیکت"
        subtitle="سوال یا درخواست خود را ثبت کنید تا تیم پشتیبانی بیلیتیکو در کوتاه‌ترین زمان پاسخ دهد"
        height="h-[220px]"
      />

      <div className="container mx-auto px-4 py-10 max-w-3xl">
        {createdTicket ? (
          <Card padding="lg" className="text-center space-y-5">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div className="space-y-2">
              <h2 className="text-xl font-bold text-neutral-gray9">
                تیکت پشتیبانی شما با موفقیت ثبت شد
              </h2>
              <p className="text-sm text-neutral-gray6 leading-relaxed">
                پیام شما دریافت شد و در صف بررسی تیم پشتیبانی قرار گرفت. می‌توانید
                پاسخ کارشناسان را از بخش تیکت‌های پشتیبانی در پروفایل خود دنبال
                کنید.
              </p>
            </div>

            <div className="inline-flex flex-col sm:flex-row items-center gap-2 sm:gap-4 px-5 py-3 rounded-2xl bg-primary-tint1 border border-[#C6E4F5]">
              <span className="text-xs text-neutral-gray7">شماره پیگیری تیکت:</span>
              <span
                dir="ltr"
                className="font-mono text-base font-extrabold text-primary-shade1"
              >
                {createdTicket.ticket_number}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                href={isLoggedIn ? '/profile?tab=support' : '/login?returnUrl=/profile?tab=support'}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-blue hover:bg-primary-shade1 text-white text-sm font-bold shadow-[0_4px_14px_rgba(29,145,204,0.28)] transition-colors"
              >
                <Headphones className="w-4 h-4" />
                <span>مشاهده تیکت‌های من</span>
              </Link>
              <button
                type="button"
                onClick={() => setCreatedTicket(null)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-neutral-gray3 bg-white hover:bg-neutral-gray1 text-neutral-gray8 text-sm font-semibold transition-colors"
              >
                <MessageSquarePlus className="w-4 h-4" />
                <span>ثبت تیکت جدید</span>
              </button>
            </div>
          </Card>
        ) : (
          <Card padding="lg" className="shadow-[0_6px_28px_rgba(12,58,82,0.05)]">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-neutral-gray2">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-primary-tint1 text-primary-blue flex items-center justify-center shrink-0">
                  <Headphones className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-neutral-gray9">
                    ارسال تیکت پشتیبانی
                  </h2>
                  <p className="text-xs text-neutral-gray6 mt-0.5">
                    پاسخ تیم پشتیبانی در پنل کاربری شما نمایش داده می‌شود
                  </p>
                </div>
              </div>

              {isLoggedIn && (
                <Link
                  href="/profile?tab=support"
                  className="text-xs font-bold text-primary-blue hover:text-primary-shade1 hover:underline"
                >
                  مشاهده تیکت‌های قبلی من
                </Link>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="نام و نام خانوادگی"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="مثلاً علی رضایی"
                  required
                />
                <Input
                  label="ایمیل"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="example@email.com"
                  required
                />
              </div>

              <Input
                label="موضوع تیکت"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="مثلاً پیگیری رزرو، تغییر تاریخ پرواز یا مشکل پرداخت"
                required
              />

              <div className="space-y-2">
                <label className="block text-sm font-bold text-neutral-gray8">
                  توضیحات پیام
                </label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="جزئیات درخواست یا مشکل خود را بنویسید..."
                  className="w-full px-4 py-3 border border-neutral-gray3 rounded-xl text-sm text-neutral-gray9 placeholder:text-neutral-gray5 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-primary-blue/15 min-h-[150px] transition-all"
                  required
                />
              </div>

              <Button type="submit" fullWidth disabled={submitting}>
                <span className="inline-flex items-center justify-center gap-2">
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'در حال ثبت تیکت...' : 'ثبت و ارسال تیکت'}</span>
                </span>
              </Button>
            </form>
          </Card>
        )}
      </div>
    </PageLayout>
  );
}
