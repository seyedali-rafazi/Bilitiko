'use client';

import { Suspense, useEffect, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { authApi } from '@/lib/api';
import {
  consumeGoogleOAuthState,
  getGoogleRedirectUri,
} from '@/lib/google-auth';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/components/providers/ToastProvider';
import { toFarsiError } from '@/lib/error-messages';
import { sanitizeReturnUrl } from '@/lib/utils';

function GoogleCallbackContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { loginWithApi } = useAuth();
  const { success, error: toastError } = useToast();
  const ranRef = useRef(false);

  useEffect(() => {
    if (ranRef.current) return;
    ranRef.current = true;

    const oauthError = searchParams.get('error');
    const code = searchParams.get('code');
    const state = searchParams.get('state');

    if (oauthError) {
      toastError('ورود با گوگل لغو شد.');
      router.replace('/login');
      return;
    }

    const { valid, returnUrl } = consumeGoogleOAuthState(state);
    if (!code || !valid) {
      toastError('درخواست ورود با گوگل نامعتبر یا منقضی شده است. لطفاً دوباره تلاش کنید.');
      router.replace('/login');
      return;
    }

    (async () => {
      try {
        const res = await authApi.googleLogin(code, getGoogleRedirectUri());
        const role = res.role === 0 || res.role === 1 ? res.role : 2;
        const isAdminUser = role === 0 || role === 1;
        const targetUrl = isAdminUser
          ? '/admin'
          : returnUrl
            ? sanitizeReturnUrl(returnUrl, '/')
            : '/';
        loginWithApi({
          id: res.id ? String(res.id) : undefined,
          firstName: res.first_name ?? '',
          lastName: res.last_name ?? '',
          phone: res.phone ?? '',
          email: res.email ?? '',
          role,
          loggedInAt: new Date().toISOString(),
        });
        success('خوش آمدید! ورود با گوگل با موفقیت انجام شد.');
        router.replace(targetUrl);
      } catch (err: unknown) {
        toastError(toFarsiError(err, 'خطا در ورود با گوگل. لطفاً دوباره تلاش کنید.'));
        router.replace('/login');
      }
    })();
  }, [router, searchParams, loginWithApi, success, toastError]);

  return (
    <LoadingSpinner
      fullScreen
      message="در حال تکمیل ورود با گوگل..."
    />
  );
}

export default function GoogleCallbackPage() {
  return (
    <Suspense
      fallback={
        <LoadingSpinner fullScreen message="در حال تکمیل ورود با گوگل..." />
      }
    >
      <GoogleCallbackContent />
    </Suspense>
  );
}
