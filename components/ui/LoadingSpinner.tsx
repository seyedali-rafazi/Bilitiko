interface LoadingSpinnerProps {
  message?: string;
  fullScreen?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const sizeMap = {
  sm: {
    logo: 'h-16',
    text: 'text-sm',
    gap: 'gap-3',
    bar: 'w-32',
  },
  md: {
    logo: 'h-24 sm:h-28',
    text: 'text-base',
    gap: 'gap-4',
    bar: 'w-44',
  },
  lg: {
    logo: 'h-28 sm:h-32',
    text: 'text-lg',
    gap: 'gap-5',
    bar: 'w-52',
  },
};

export default function LoadingSpinner({
  message = 'در حال بارگذاری',
  fullScreen = false,
  size = 'md',
}: LoadingSpinnerProps) {
  const s = sizeMap[size];

  const content = (
    <div className={`flex flex-col items-center ${s.gap}`} role="status" aria-live="polite">
      <div className="relative flex items-center justify-center px-4 py-2">
        <div
          className="absolute inset-0 rounded-full bg-primary-blue/10 blur-2xl animate-pulse"
          aria-hidden
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/bilitiko-logo.jpg"
          alt="بیلیتیکو"
          className={`relative z-10 ${s.logo} w-auto object-contain mix-blend-multiply animate-pulse`}
        />
      </div>

      <div className="text-center">
        <p className={`font-bold text-neutral-gray8 ${s.text}`}>{message}</p>
        <div className={`loader-bar mx-auto mt-3 ${s.bar}`} aria-hidden>
          <span className="loader-bar-fill" />
        </div>
      </div>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-[200] flex items-center justify-center bg-white/95 backdrop-blur-sm">
        {content}
      </div>
    );
  }

  return (
    <div className="min-h-[50vh] flex items-center justify-center py-16">
      {content}
    </div>
  );
}
