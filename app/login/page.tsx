import { Suspense } from 'react';
import { LoginClient } from '@/features/auth';

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginClient />
    </Suspense>
  );
}
