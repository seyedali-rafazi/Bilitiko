'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import AuthLayout from '@/components/auth/AuthLayout';
import PageLayout from '@/components/layout/PageLayout';
import SuccessAnimation from '@/components/ui/SuccessAnimation';
import { authApi } from '@/lib/api';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/components/providers/ToastProvider';
import { toFarsiError } from '@/lib/error-messages';
import RegisterForm, { type RegisterFormState } from './RegisterForm';
import OtpVerificationForm from './OtpVerificationForm';

const OTP_LENGTH = 6;

export default function RegisterClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { loginWithApi } = useAuth();
  const { success, error: toastError } = useToast();

  const [step, setStep] = useState<'form' | 'otp' | 'done'>('form');
  const [form, setForm] = useState<RegisterFormState>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);
  const [pendingEmail, setPendingEmail] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [resending, setResending] = useState(false);

  // Support deep-linking directly to the OTP step (e.g. from /login when email is unverified)
  useEffect(() => {
    const verifyFlag = searchParams.get('verify');
    const emailParam = searchParams.get('email');
    if (verifyFlag === '1' && emailParam) {
      const normalized = emailParam.trim().toLowerCase();
      setPendingEmail(normalized);
      setForm((prev) => ({ ...prev, email: normalized }));
      setStep('otp');
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (form.password.length < 8) {
      toastError(
        'رمز عبور باید حداقل ۸ کاراکتر داشته باشد. لطفاً رمز قوی‌تری انتخاب کنید.',
      );
      return;
    }

    if (form.password !== form.confirmPassword) {
      toastError('رمز عبور و تکرار آن یکسان نیستند.');
      return;
    }

    setLoading(true);
    try {
      const trimmedEmail = form.email.trim().toLowerCase();
      await authApi.register({
        email: trimmedEmail,
        password: form.password,
        first_name: form.firstName.trim(),
        last_name: form.lastName.trim(),
        phone: form.phone.trim(),
      });
      setPendingEmail(trimmedEmail);
      setStep('otp');
      success('کد تأیید ۶ رقمی به ایمیل شما ارسال شد.');
    } catch (err: unknown) {
      toastError(toFarsiError(err, 'خطا در ثبت نام. لطفاً دوباره تلاش کنید.'));
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (code: string) => {
    if (code.length !== OTP_LENGTH) {
      toastError('لطفاً هر ۶ رقم کد تأیید را وارد کنید.');
      return;
    }

    setVerifying(true);
    try {
      const res = await authApi.verifyOtp(pendingEmail, code);
      const role = res.role === 0 || res.role === 1 ? res.role : 2;
      loginWithApi({
        id: res.id ? String(res.id) : undefined,
        firstName: res.first_name ?? '',
        lastName: res.last_name ?? '',
        phone: res.phone ?? '',
        email: res.email ?? pendingEmail,
        role,
        loggedInAt: new Date().toISOString(),
      });
      const targetUrl = role === 0 || role === 1 ? '/admin' : '/';
      success('حساب کاربری شما با موفقیت تأیید شد! خوش آمدید.');
      setStep('done');
      setTimeout(() => router.push(targetUrl), 1200);
    } catch (err: unknown) {
      toastError(toFarsiError(err, 'خطا در تأیید کد. لطفاً دوباره تلاش کنید.'));
    } finally {
      setVerifying(false);
    }
  };

  const handleResendOtp = async (): Promise<number | void> => {
    if (!pendingEmail) return;
    setResending(true);
    try {
      const res = await authApi.resendOtp(pendingEmail);
      success('کد تأیید جدید به ایمیل شما ارسال شد.');
      return res.cooldown_seconds;
    } catch (err: unknown) {
      toastError(
        toFarsiError(err, 'خطا در ارسال مجدد کد. لطفاً کمی صبر کنید.'),
      );
    } finally {
      setResending(false);
    }
  };

  if (step === 'done') {
    return (
      <PageLayout showFooter={false} mobileTitle="تأیید حساب کاربری">
        <div className="min-h-[calc(100vh-80px)] flex flex-col items-center justify-center px-4 text-center">
          <SuccessAnimation />
          <h2 className="text-lg font-bold text-neutral-gray8 mt-4">
            حساب کاربری شما فعال شد!
          </h2>
          <p className="text-sm text-neutral-gray6 mt-1">
            در حال انتقال به صفحه اصلی…
          </p>
        </div>
      </PageLayout>
    );
  }

  if (step === 'otp') {
    return (
      <AuthLayout
        mode="register"
        title="تأیید ایمیل"
        subtitle="کد ۶ رقمی ارسال شده به ایمیل خود را وارد کنید"
      >
        <OtpVerificationForm
          email={pendingEmail}
          verifying={verifying}
          resending={resending}
          onVerify={handleVerifyOtp}
          onResend={handleResendOtp}
          onEditEmail={() => setStep('form')}
        />
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      mode="register"
      title="ایجاد حساب کاربری"
      subtitle="اطلاعات خود را برای عضویت در بیلیتیکو وارد کنید"
    >
      <RegisterForm
        form={form}
        loading={loading}
        onChange={setForm}
        onSubmit={handleSubmit}
      />
    </AuthLayout>
  );
}
