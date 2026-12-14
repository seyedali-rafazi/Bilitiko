import { ExternalLink } from 'lucide-react';

interface ProviderBadgeProps {
  name?: string;
  slug?: 'alibaba' | 'mrbilit' | 'jabama' | 'snapptrip' | 'flytoday';
  className?: string;
}

const STYLES: Record<string, string> = {
  alibaba: 'bg-amber-50 text-amber-800 border-amber-200',
  mrbilit: 'bg-sky-50 text-sky-800 border-sky-200',
  jabama: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  snapptrip: 'bg-rose-50 text-rose-700 border-rose-200',
  flytoday: 'bg-violet-50 text-violet-800 border-violet-200',
};

export default function ProviderBadge({ name, slug, className = '' }: ProviderBadgeProps) {
  if (!name) return null;
  const tone = (slug && STYLES[slug]) || 'bg-primary-tint1 text-primary-shade2 border-primary-tint5';

  return (
    <span
      className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${tone} ${className}`}
    >
      <ExternalLink className="w-3 h-3 opacity-80" />
      <span>{name}</span>
    </span>
  );
}
