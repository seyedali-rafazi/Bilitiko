import { Suspense } from 'react';
import { RegisterClient } from '@/features/auth';

export default function RegisterPage() {
  return (
    <Suspense fallback={null}>
      <RegisterClient />
    </Suspense>
  );
}
