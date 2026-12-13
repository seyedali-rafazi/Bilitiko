interface HeroProps {
  title: string;
  subtitle?: string;
  backgroundImage?: string;
  height?: string;
  variant?: 'photo' | 'illustrated';
}

export default function Hero({
  title,
  subtitle,
  backgroundImage = '/hero-bg.svg',
  height = 'h-[340px]',
  variant = 'photo',
}: HeroProps) {
  if (variant === 'illustrated') {
    return (
      <div className={`relative ${height} overflow-hidden bg-[#E8F4FA]`}>
        {/* Full-width edge-to-edge panoramic vector banner */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={backgroundImage}
          src={backgroundImage}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover object-left transition-opacity duration-500"
        />

        {/* Subtle mobile readability tint only on small screens */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#E8F4FA]/85 via-[#E8F4FA]/35 to-transparent lg:hidden" />

        {/* RTL headline & subtitle positioned over the clean right sky */}
        <div className="container mx-auto px-4 h-full max-w-[1224px] relative z-10 flex items-center">
          <div className="max-w-[215px] sm:max-w-sm lg:max-w-[460px] text-right pb-3 lg:pb-14">
            <h1 className="font-display text-primary-shade4 text-lg sm:text-2xl lg:text-[36px] font-extrabold leading-[1.35] text-balance">
              {title}
            </h1>
            {subtitle && (
              <p className="text-primary-shade2 text-[11px] sm:text-sm lg:text-base mt-1.5 sm:mt-2 font-medium leading-relaxed line-clamp-2">
                {subtitle}
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative ${height} overflow-hidden`}>
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-l from-[#1C6FB9]/90 via-[#1C6FB9]/50 to-transparent" />
      <div className="container mx-auto px-4 h-full max-w-[1224px] flex items-center relative z-10">
        <div className="max-w-xl lg:max-w-3xl text-right">
          <h1 className="font-display text-white text-2xl sm:text-3xl md:text-[40px] font-extrabold leading-[1.35] text-balance">
            {title}
          </h1>
          {subtitle && (
            <p className="text-white/90 text-xs sm:text-base md:text-lg mt-2.5 sm:mt-3.5 leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
