interface LoadingSpinnerProps {
  message?: string;
  fullScreen?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const sizeMap = {
  sm: {
    logo: 'h-12',
    spinner: 'w-7 h-7 border-[2.5px]',
    text: 'text-sm',
    gap: 'gap-3',
  },
  md: {
    logo: 'h-16 sm:h-20',
    spinner: 'w-9 h-9 border-[3px]',
    text: 'text-base',
    gap: 'gap-4',
  },
  lg: {
    logo: 'h-20 sm:h-24',
    spinner: 'w-10 h-10 border-[3px]',
    text: 'text-lg',
    gap: 'gap-5',
  },
};

export default function LoadingSpinner({
  message = 'در حال بارگذاری...',
  fullScreen = false,
  size = 'md',
}: LoadingSpinnerProps) {
  const s = sizeMap[size];

  const content = (
    <div className={`flex flex-col items-center ${s.gap}`} role="status" aria-live="polite">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/bilitiko-logo.png"
        alt="بیلیتیکو"
        className={`${s.logo} w-auto object-contain`}
      />

      <div
        className={`${s.spinner} rounded-full border-[#DCEAF8] border-t-primary-blue animate-spin`}
        aria-hidden="true"
      />

      <div className="text-center">
        <p className={`font-bold text-primary-shade4 ${s.text}`}>{message}</p>
        <p className="text-xs text-neutral-gray6 mt-1">
          تا چند لحظه دیگر، سفرتان را آغاز کنید
        </p>
      </div>
    </div>
  );

  if (fullScreen) {
    return (
      <div
        className="fixed inset-0 z-[200] flex items-center justify-center bg-[#F5FAFF] bg-cover bg-bottom bg-no-repeat"
        style={{ backgroundImage: 'url(/splash-bg.jpg)' }}
      >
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
