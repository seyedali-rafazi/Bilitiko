import { Card, CardContent } from '@/components/ui/shadcn/card';
import type { UserSession } from '@/lib/types';

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-muted rounded-lg p-3">
      <p className="text-xs text-muted-foreground mb-1">{label}</p>
      <p className="font-semibold text-neutral-gray8">{value || '—'}</p>
    </div>
  );
}

export function AccountSection({ user }: { user: UserSession }) {
  return (
    <Card>
      <CardContent className="p-6">
        <h2 className="text-lg font-bold text-neutral-gray8 mb-4">اطلاعات حساب</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <InfoRow label="نام" value={user.firstName} />
          <InfoRow label="نام خانوادگی" value={user.lastName} />
          <InfoRow label="موبایل" value={user.phone} />
          <InfoRow label="ایمیل" value={user.email} />
        </div>
      </CardContent>
    </Card>
  );
}
