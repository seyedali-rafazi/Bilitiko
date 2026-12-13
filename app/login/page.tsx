"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import AuthLayout from "@/components/auth/AuthLayout";
import GoogleAuthButton from "@/components/auth/GoogleAuthButton";
import PageLayout from "@/components/layout/PageLayout";
import SuccessAnimation from "@/components/ui/SuccessAnimation";
import { MailIcon, LockIcon } from "@/components/icons/BilitikoIcons";
import { useAuth } from "@/hooks/useAuth";
import { getUser } from "@/lib/session";
import { authApi } from "@/lib/api";
import { useToast } from "@/components/providers/ToastProvider";
import { toFarsiError } from "@/lib/error-messages";
import { sanitizeReturnUrl } from "@/lib/utils";

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { loginWithApi } = useAuth();
  const { success, error: toastError, info } = useToast();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [redirectTarget, setRedirectTarget] = useState("/");

  const rawReturnUrl = searchParams.get("returnUrl");
  const safeExplicitReturnUrl = rawReturnUrl
    ? sanitizeReturnUrl(rawReturnUrl, "/")
    : "";

  useEffect(() => {
    const cachedUser = getUser();
    if (!cachedUser) return;
    const isAdminUser = cachedUser.role === 0 || cachedUser.role === 1;
    router.replace(isAdminUser ? "/admin" : safeExplicitReturnUrl || "/");
  }, [router, safeExplicitReturnUrl]);

  // Show a welcome-back toast after successful registration redirect
  useEffect(() => {
    if (searchParams.get("registered") === "1") {
      info("ثبت نام موفق! لطفاً با اطلاعات خود وارد شوید.");
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await authApi.login(email.trim(), password);
      const role = res.role === 0 || res.role === 1 ? res.role : 2;
      loginWithApi({
        id: res.id ? String(res.id) : undefined,
        firstName: res.first_name ?? "",
        lastName: res.last_name ?? "",
        phone: res.phone ?? "",
        email: res.email ?? email.trim(),
        role,
        loggedInAt: new Date().toISOString(),
      });
      const isAdminUser = role === 0 || role === 1;
      const targetUrl = isAdminUser ? "/admin" : safeExplicitReturnUrl || "/";
      setRedirectTarget(targetUrl);
      success("خوش آمدید! ورود با موفقیت انجام شد.");
      setDone(true);
      setTimeout(() => router.push(targetUrl), 1200);
    } catch (err: unknown) {
      if (err instanceof Error && /email not verified/i.test(err.message)) {
        const trimmedEmail = email.trim().toLowerCase();
        authApi.resendOtp(trimmedEmail).catch(() => {});
        info("ایمیل شما هنوز تأیید نشده است. کد تأیید به ایمیل شما ارسال شد.");
        router.push(`/register?verify=1&email=${encodeURIComponent(trimmedEmail)}`);
        return;
      }
      toastError(toFarsiError(err, "خطا در ورود. لطفاً دوباره تلاش کنید."));
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <PageLayout showFooter={false} mobileTitle="ورود">
        <div className="min-h-[calc(100vh-80px)] flex flex-col items-center justify-center px-4 text-center">
          <SuccessAnimation />
          <h2 className="text-lg font-bold text-neutral-gray8 mt-4">
            ورود موفق!
          </h2>
          <p className="text-sm text-neutral-gray6 mt-1">
            {redirectTarget === "/admin"
              ? "در حال انتقال به پنل مدیریت…"
              : "در حال انتقال به صفحه اصلی…"}
          </p>
        </div>
      </PageLayout>
    );
  }

  return (
    <AuthLayout
      mode="login"
      title="ورود به حساب کاربری"
      subtitle="برای ادامه اطلاعات خود را وارد کنید"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Email input */}
        <div className="flex items-center gap-2.5 h-12 px-3.5 rounded-xl border border-neutral-gray3/80 bg-white focus-within:border-primary-blue focus-within:ring-2 focus-within:ring-primary-blue/15 transition-all">
          <MailIcon className="w-5 h-5 text-neutral-gray5 shrink-0" />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ایمیل"
            required
            autoComplete="email"
            className="w-full bg-transparent text-sm text-neutral-gray9 placeholder:text-neutral-gray5 focus:outline-none"
          />
        </div>

        {/* Password input */}
        <div className="flex items-center gap-2.5 h-12 px-3.5 rounded-xl border border-neutral-gray3/80 bg-white focus-within:border-primary-blue focus-within:ring-2 focus-within:ring-primary-blue/15 transition-all">
          <LockIcon className="w-5 h-5 text-neutral-gray5 shrink-0" />
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="رمز عبور"
            required
            autoComplete="current-password"
            className="w-full bg-transparent text-sm text-neutral-gray9 placeholder:text-neutral-gray5 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "مخفی کردن رمز عبور" : "نمایش رمز عبور"}
            className="text-neutral-gray5 hover:text-neutral-gray7 transition-colors p-1"
          >
            {showPassword ? (
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            ) : (
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                <line x1="1" y1="1" x2="23" y2="23" />
              </svg>
            )}
          </button>
        </div>

        {/* Remember me + Forgot password */}
        <div className="flex items-center justify-between text-xs pt-0.5">
          <label className="inline-flex items-center gap-2 cursor-pointer select-none text-neutral-gray7">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 rounded border-neutral-gray3 text-primary-blue focus:ring-primary-blue/30 accent-primary-blue"
            />
            <span>مرا به خاطر بسپار</span>
          </label>

          <Link
            href="/forgot-password"
            className="text-primary-blue hover:underline font-medium"
          >
            فراموشی رمز عبور؟
          </Link>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full h-12 rounded-xl bg-primary-blue hover:bg-primary-shade1 disabled:opacity-60 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-[0_8px_20px_rgba(29,145,204,0.28)] transition-all"
        >
          <svg
            className="w-4 h-4 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
            <polyline points="10 17 15 12 10 7" />
            <line x1="15" y1="12" x2="3" y2="12" />
          </svg>
          <span>{loading ? "در حال ورود…" : "ورود"}</span>
        </button>
      </form>

      <GoogleAuthButton label="ادامه با گوگل" returnUrl={safeExplicitReturnUrl} />

      <div className="mt-5 pt-4 border-t border-neutral-gray2 text-center">
        <p className="text-xs sm:text-sm text-neutral-gray6">
          حساب کاربری ندارید؟{" "}
          <Link
            href="/register"
            className="text-primary-blue font-bold hover:underline"
          >
            ثبت نام کنید
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
