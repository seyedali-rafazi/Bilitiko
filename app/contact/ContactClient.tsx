'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Mail, MessageSquarePlus, Send } from 'lucide-react';
import PageLayout from '@/components/layout/PageLayout';
import Hero from '@/components/layout/Hero';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { useAuth } from '@/hooks/useAuth';
import { contactApi, type ContactMessage } from '@/lib/api';
import { BANNER_IMAGES } from '@/lib/constants';
import { useToast } from '@/components/providers/ToastProvider';
import { toFarsiError } from '@/lib/error-messages';

export default function ContactClient() {
  const { user } = useAuth();
  const { success, error: toastError } = useToast();

  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [createdMessage, setCreatedMessage] = useState<ContactMessage | null>(
    null,
  );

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
      const saved = await contactApi.createMessage({
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
      });
      setCreatedMessage(saved);
      setForm((prev) => ({ ...prev, subject: '', message: '' }));
      success(`پیام شما با کد پیگیری ${saved.reference_code} ثبت شد.`);
    } catch (err: unknown) {
      toastError(toFarsiError(err, 'خطا در ارسال پیام. لطفاً دوباره تلاش کنید.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageLayout mobileTitle="تماس با ما">
      <Hero
        title="تماس با ما و پشتیبانی ایمیلی"
        subtitle="پیام خود را ارسال کنید تا پاسخ کارشناسان بیلیتیکو به ایمیل شما ارسال شود"
        backgroundImage={BANNER_IMAGES.support}
        height="h-[190px] lg:h-[310px]"
        variant="illustrated"
      />

      <div className="container mx-auto px-4 py-10 max-w-3xl">
        {createdMessage ? (
          <Card padding="lg" className="text-center space-y-5">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div className="space-y-2">
              <h2 className="text-xl font-bold text-neutral-gray9">
                پیام شما با موفقیت ثبت شد
              </h2>
              <p className="text-sm text-neutral-gray6 leading-relaxed">
                پیام شما دریافت شد و در صف بررسی تیم پشتیبانی قرار گرفت. پاسخ
                کارشناسان به آدرس ایمیل{' '}
                <strong dir="ltr" className="text-primary-shade1">
                  {createdMessage.email}
                </strong>{' '}
                ارسال خواهد شد.
              </p>
            </div>

            <div className="inline-flex flex-col sm:flex-row items-center gap-2 sm:gap-4 px-5 py-3 rounded-2xl bg-primary-tint1 border border-[#C6E4F5]">
              <span className="text-xs text-neutral-gray7">کد پیگیری پیام:</span>
              <span
                dir="ltr"
                className="font-mono text-base font-extrabold text-primary-shade1"
              >
                {createdMessage.reference_code}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setCreatedMessage(null)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-blue hover:bg-primary-shade1 text-white text-sm font-bold shadow-[0_4px_14px_rgba(29,145,204,0.28)] transition-colors"
              >
                <MessageSquarePlus className="w-4 h-4" />
                <span>ارسال پیام جدید</span>
              </button>
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-neutral-gray3 bg-white hover:bg-neutral-gray1 text-neutral-gray8 text-sm font-semibold transition-colors"
              >
                <span>بازگشت به صفحه اصلی</span>
              </Link>
            </div>
          </Card>
        ) : (
          <Card padding="lg" className="shadow-[0_6px_28px_rgba(12,58,82,0.05)]">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-neutral-gray2">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-primary-tint1 text-primary-blue flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-neutral-gray9">
                    ارسال پیام به پشتیبانی
                  </h2>
                  <p className="text-xs text-neutral-gray6 mt-0.5">
                    پاسخ تیم پشتیبانی به ایمیل شما ارسال خواهد شد
                  </p>
                </div>
              </div>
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
                label="موضوع پیام"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="مثلاً گزارش خطا در جستجو، پیشنهاد، همکاری یا سوال درباره حساب کاربری"
                required
              />

              <div className="space-y-2">
                <label className="block text-sm font-bold text-neutral-gray8">
                  توضیحات پیام
                </label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="جزئیات درخواست یا سوال خود را بنویسید..."
                  className="w-full px-4 py-3 border border-neutral-gray3 rounded-xl text-sm text-neutral-gray9 placeholder:text-neutral-gray5 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-primary-blue/15 min-h-[150px] transition-all"
                  required
                />
              </div>

              <Button type="submit" fullWidth disabled={submitting}>
                <span className="inline-flex items-center justify-center gap-2">
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'در حال ارسال پیام...' : 'ارسال پیام'}</span>
                </span>
              </Button>
            </form>
          </Card>
        )}
      </div>
    </PageLayout>
  );
}
