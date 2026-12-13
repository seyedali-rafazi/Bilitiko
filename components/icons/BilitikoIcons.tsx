import * as React from "react";

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}

export type BilitikoIcon = React.ComponentType<IconProps>;

function createIcon(
  displayName: string,
  render: () => React.ReactNode,
  viewBox = "0 0 24 24"
): BilitikoIcon {
  const Component = React.forwardRef<SVGSVGElement, IconProps>(
    ({ size = "1em", className = "", ...props }, ref) => (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox={viewBox}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`inline-block shrink-0 ${className}`.trim()}
        aria-hidden="true"
        {...props}
      >
        {render()}
      </svg>
    )
  );
  Component.displayName = displayName;
  return Component;
}

/* ───────────────────────── Transport & Travel ───────────────────────── */

/** Sleek modern commercial jet pointing right (matches RTL/LTR rotation smoothly) */
export const PlaneIcon = createIcon("PlaneIcon", () => (
  <>
    <path
      d="M21 12c0 .9-.9 1.6-2.4 1.6h-4.4l-4.1 6.1c-.3.4-.7.6-1.2.6H7.6l2.3-6.7H6.2l-1.9 2.3H3l1.1-3.9L3 8.1h1.3l1.9 2.3h3.7L7.6 3.7h1.3c.5 0 .9.2 1.2.6l4.1 6.1h4.4c1.5 0 2.4.7 2.4 1.6Z"
      fill="currentColor"
      fillOpacity={0.14}
    />
    <path d="M21 12c0 .9-.9 1.6-2.4 1.6h-4.4l-4.1 6.1c-.3.4-.7.6-1.2.6H7.6l2.3-6.7H6.2l-1.9 2.3H3l1.1-3.9L3 8.1h1.3l1.9 2.3h3.7L7.6 3.7h1.3c.5 0 .9.2 1.2.6l4.1 6.1h4.4c1.5 0 2.4.7 2.4 1.6Z" />
  </>
));

/** Ascending jet over minimal runway line — used in AirportSelect */
export const PlaneTakeoffIcon = createIcon("PlaneTakeoffIcon", () => (
  <>
    <path d="M3 19.5h18" strokeWidth={1.9} />
    <path
      d="M3.8 14.3 5.2 11l2.2.7 3.8-1.4-2.8-5 1.8-.6 4.9 4.2 3.4-1.2c1-.35 2 .1 2.3.95.3.85-.15 1.8-1.15 2.15L6.7 15.6c-.9.32-1.95-.05-2.55-.85l-.35-.45Z"
      fill="currentColor"
      fillOpacity={0.14}
    />
    <path d="M3.8 14.3 5.2 11l2.2.7 3.8-1.4-2.8-5 1.8-.6 4.9 4.2 3.4-1.2c1-.35 2 .1 2.3.95.3.85-.15 1.8-1.15 2.15L6.7 15.6c-.9.32-1.95-.05-2.55-.85l-.35-.45Z" />
  </>
));

/** Modern VIP intercity coach */
export const BusIcon = createIcon("BusIcon", () => (
  <>
    <rect
      x="4"
      y="3.5"
      width="16"
      height="14.5"
      rx="3"
      fill="currentColor"
      fillOpacity={0.12}
    />
    <path d="M4 11.5h16" />
    <path d="M8.5 3.5v8" strokeOpacity={0.45} />
    <path d="M7.5 15h.5" strokeWidth={2.2} />
    <path d="M16 15h.5" strokeWidth={2.2} />
    <path d="M7 18v2.5" />
    <path d="M17 18v2.5" />
    <path d="M2.5 8v2.5" />
    <path d="M21.5 8v2.5" />
  </>
));

/** Sleek high-speed rail front profile */
export const TrainIcon = createIcon("TrainIcon", () => (
  <>
    <rect
      x="5"
      y="3"
      width="14"
      height="14.5"
      rx="3.5"
      fill="currentColor"
      fillOpacity={0.12}
    />
    <path d="M5 10.5h14" />
    <path d="M12 3v7.5" strokeOpacity={0.45} />
    <path d="M8.5 14h.5" strokeWidth={2.2} />
    <path d="M15 14h.5" strokeWidth={2.2} />
    <path d="m8 17.5-2 3.5" />
    <path d="m16 17.5 2 3.5" />
    <path d="M6.8 20h10.4" />
  </>
));

/** Architectural hotel / stay mark */
export const HotelIcon = createIcon("HotelIcon", () => (
  <>
    <path
      d="M4 20.5V5.5A2 2 0 0 1 6 3.5h12a2 2 0 0 1 2 2v15"
      fill="currentColor"
      fillOpacity={0.12}
    />
    <path d="M2.5 20.5h19" />
    <path d="M9.5 20.5v-4.5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v4.5" />
    <path d="M8.5 7.5h1.5M14 7.5h1.5M8.5 11.2h1.5M14 11.2h1.5" />
  </>
));

/** Minimalist travel parasol / tour mark */
export const TourIcon = createIcon("TourIcon", () => (
  <>
    <path
      d="M12 4C7.2 4 3.5 7.2 3 11.5h18C20.5 7.2 16.8 4 12 4Z"
      fill="currentColor"
      fillOpacity={0.14}
    />
    <path d="M12 4v16.5" />
    <path d="M12 4c-2.2 2-3.2 4.7-3.2 7.5" strokeOpacity={0.5} />
    <path d="M12 4c2.2 2 3.2 4.7 3.2 7.5" strokeOpacity={0.5} />
    <path d="M5 20.5h14" />
  </>
));

/** Notched boarding pass / ticket */
export const TicketIcon = createIcon("TicketIcon", () => (
  <>
    <path
      d="M3.5 7.5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v2.3a2.2 2.2 0 0 0 0 4.4v2.3a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-2.3a2.2 2.2 0 0 0 0-4.4V7.5Z"
      fill="currentColor"
      fillOpacity={0.12}
    />
    <path d="M14.5 5.8v12.4" strokeDasharray="2.2 2.4" />
  </>
));

/** Travel suitcase */
export const SuitcaseIcon = createIcon("SuitcaseIcon", () => (
  <>
    <rect
      x="4"
      y="7"
      width="16"
      height="13"
      rx="2.5"
      fill="currentColor"
      fillOpacity={0.12}
    />
    <path d="M9 7V5.2A1.7 1.7 0 0 1 10.7 3.5h2.6A1.7 1.7 0 0 1 15 5.2V7" />
    <path d="M9 7v13" strokeOpacity={0.45} />
    <path d="M15 7v13" strokeOpacity={0.45} />
  </>
));

/* ───────────────────────── Search, Location & Time ───────────────────────── */

export const SearchIcon = createIcon("SearchIcon", () => (
  <>
    <circle cx="11" cy="11" r="7" fill="currentColor" fillOpacity={0.08} />
    <path d="m20 20-3.8-3.8" />
  </>
));

export const PinIcon = createIcon("PinIcon", () => (
  <>
    <path
      d="M12 21s6.5-5.4 6.5-10.8a6.5 6.5 0 1 0-13 0C5.5 15.6 12 21 12 21Z"
      fill="currentColor"
      fillOpacity={0.14}
    />
    <circle cx="12" cy="10.2" r="2.3" />
  </>
));

export const SwapIcon = createIcon("SwapIcon", () => (
  <>
    <path d="M7.5 4.5 4 8l3.5 3.5" />
    <path d="M4 8h16" />
    <path d="M16.5 19.5 20 16l-3.5-3.5" />
    <path d="M20 16H4" />
  </>
));

export const CalendarIcon = createIcon("CalendarIcon", () => (
  <>
    <rect
      x="3.5"
      y="5"
      width="17"
      height="15.5"
      rx="2.5"
      fill="currentColor"
      fillOpacity={0.1}
    />
    <path d="M3.5 9.8h17" />
    <path d="M8 3v3.5" />
    <path d="M16 3v3.5" />
    <circle cx="8.5" cy="14" r="0.9" fill="currentColor" stroke="none" />
    <circle cx="12" cy="14" r="0.9" fill="currentColor" stroke="none" />
    <circle cx="15.5" cy="14" r="0.9" fill="currentColor" stroke="none" />
  </>
));

export const ClockIcon = createIcon("ClockIcon", () => (
  <>
    <circle cx="12" cy="12" r="8.5" fill="currentColor" fillOpacity={0.1} />
    <path d="M12 7.5v4.7l3 1.8" />
  </>
));

export const HistoryIcon = createIcon("HistoryIcon", () => (
  <>
    <path d="M4 12a8 8 0 1 0 2.3-5.6L4 8.7" />
    <path d="M4 4.5v4.2h4.2" />
    <path d="M12 8v4.2l2.6 1.5" />
  </>
));

/* ───────────────────────── UI Controls & Navigation ───────────────────────── */

export const FilterIcon = createIcon("FilterIcon", () => (
  <>
    <path d="M4 7h16" />
    <path d="M7 12h10" />
    <path d="M10 17h4" />
  </>
));

export const SortIcon = createIcon("SortIcon", () => (
  <>
    <path d="M4 7h11" />
    <path d="M4 12h8" />
    <path d="M4 17h5" />
    <path d="M17.5 6.5v11" />
    <path d="m14.8 14.8 2.7 2.7 2.7-2.7" />
  </>
));

export const MenuIcon = createIcon("MenuIcon", () => (
  <>
    <path d="M4 7h16" />
    <path d="M4 12h12" />
    <path d="M4 17h16" />
  </>
));

export const CloseIcon = createIcon("CloseIcon", () => (
  <>
    <path d="M6 6l12 12" />
    <path d="M18 6 6 18" />
  </>
));

export const ChevronLeftIcon = createIcon("ChevronLeftIcon", () => (
  <path d="m14.5 6-6 6 6 6" />
));

export const ChevronRightIcon = createIcon("ChevronRightIcon", () => (
  <path d="m9.5 6 6 6-6 6" />
));

export const ArrowLeftIcon = createIcon("ArrowLeftIcon", () => (
  <>
    <path d="M19 12H5" />
    <path d="m11 6-6 6 6 6" />
  </>
));

export const ArrowRightIcon = createIcon("ArrowRightIcon", () => (
  <>
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </>
));

export const HomeIcon = createIcon("HomeIcon", () => (
  <>
    <path
      d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19v-8.5Z"
      fill="currentColor"
      fillOpacity={0.12}
    />
    <path d="M9.5 20.5v-5.5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v5.5" />
  </>
));

export const RefreshIcon = createIcon("RefreshIcon", () => (
  <>
    <path d="M20 11a8 8 0 0 0-14.3-4.9L4 8" />
    <path d="M4 4v4h4" />
    <path d="M4 13a8 8 0 0 0 14.3 4.9L20 16" />
    <path d="M20 20v-4h-4" />
  </>
));

/* ───────────────────────── User, Trust & Contact ───────────────────────── */

export const UserIcon = createIcon("UserIcon", () => (
  <>
    <circle cx="12" cy="8" r="3.6" fill="currentColor" fillOpacity={0.14} />
    <path d="M5 19.5c0-3.3 3.1-5.5 7-5.5s7 2.2 7 5.5" />
  </>
));

export const IdCardIcon = createIcon("IdCardIcon", () => (
  <>
    <rect
      x="3"
      y="5.5"
      width="18"
      height="13"
      rx="2.2"
      fill="currentColor"
      fillOpacity={0.1}
    />
    <circle cx="8.5" cy="11" r="1.8" />
    <path d="M6.2 15.2c.6-1 1.4-1.5 2.3-1.5s1.7.5 2.3 1.5" />
    <path d="M13.5 10h4" />
    <path d="M13.5 13.5h3" />
  </>
));

export const GenderIcon = createIcon("GenderIcon", () => (
  <>
    <circle cx="9.5" cy="10.5" r="4" fill="currentColor" fillOpacity={0.12} />
    <path d="M9.5 14.5V20" />
    <path d="M7 17.5h5" />
    <path d="m14 7 4.5-3" />
    <path d="M15.5 4h3v3" />
  </>
));

export const SignOutIcon = createIcon("SignOutIcon", () => (
  <>
    <path d="M9 20H5.5A1.5 1.5 0 0 1 4 18.5v-13A1.5 1.5 0 0 1 5.5 4H9" />
    <path d="m15.5 16 4-4-4-4" />
    <path d="M19.5 12H9.5" />
  </>
));

export const ShieldIcon = createIcon("ShieldIcon", () => (
  <>
    <path
      d="M12 3 4.5 6v5.5c0 4.6 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.9 7.5-9.5V6L12 3Z"
      fill="currentColor"
      fillOpacity={0.14}
    />
    <path d="m9 12 2 2 4-4" />
  </>
));

export const LockIcon = createIcon("LockIcon", () => (
  <>
    <rect
      x="5"
      y="10.5"
      width="14"
      height="10"
      rx="2.5"
      fill="currentColor"
      fillOpacity={0.12}
    />
    <path d="M8.5 10.5V7.5a3.5 3.5 0 1 1 7 0v3" />
    <circle cx="12" cy="15.5" r="1" fill="currentColor" stroke="none" />
  </>
));

export const CheckCircleIcon = createIcon("CheckCircleIcon", () => (
  <>
    <circle cx="12" cy="12" r="8.5" fill="currentColor" fillOpacity={0.14} />
    <path d="m8.8 12.2 2.2 2.2 4.3-4.6" />
  </>
));

export const XCircleIcon = createIcon("XCircleIcon", () => (
  <>
    <circle cx="12" cy="12" r="8.5" fill="currentColor" fillOpacity={0.14} />
    <path d="m9.5 9.5 5 5" />
    <path d="m14.5 9.5-5 5" />
  </>
));

export const QuestionCircleIcon = createIcon("QuestionCircleIcon", () => (
  <>
    <circle cx="12" cy="12" r="8.5" fill="currentColor" fillOpacity={0.12} />
    <path d="M9.6 9.4a2.5 2.5 0 0 1 4.7.8c0 1.6-2.3 2-2.3 3.3" />
    <circle cx="12" cy="16.6" r="0.9" fill="currentColor" stroke="none" />
  </>
));

export const PhoneIcon = createIcon("PhoneIcon", () => (
  <path
    d="M6.5 4.2h2.7c.6 0 1.1.4 1.2 1l.6 2.8c.1.5-.1 1-.5 1.3l-1.5 1.1a11.3 11.3 0 0 0 4.6 4.6l1.1-1.5c.3-.4.8-.6 1.3-.5l2.8.6c.6.1 1 .6 1 1.2v2.7c0 .8-.7 1.5-1.5 1.5A14.3 14.3 0 0 1 5 5.7c0-.8.7-1.5 1.5-1.5Z"
    fill="currentColor"
    fillOpacity={0.12}
  />
));

export const MailIcon = createIcon("MailIcon", () => (
  <>
    <rect
      x="3.5"
      y="5.5"
      width="17"
      height="13"
      rx="2.2"
      fill="currentColor"
      fillOpacity={0.1}
    />
    <path d="m4.5 7 7.5 5.5L19.5 7" />
  </>
));

export const DownloadIcon = createIcon("DownloadIcon", () => (
  <>
    <path d="M12 4v11" />
    <path d="m7.8 11.2 4.2 4.2 4.2-4.2" />
    <path d="M4.5 18.5h15" />
  </>
));

export const FilePdfIcon = createIcon("FilePdfIcon", () => (
  <>
    <path
      d="M6 3.5h8l4.5 4.5v12.5a1 1 0 0 1-1 1h-11.5a1 1 0 0 1-1-1v-16a1 1 0 0 1 1-1Z"
      fill="currentColor"
      fillOpacity={0.12}
    />
    <path d="M14 3.5V8h4.5" />
    <path d="M8.5 13h7" />
    <path d="M8.5 16.5h4.5" />
  </>
));

/* ───────────────────────── Advantages Section ───────────────────────── */

export const CreditCardIcon = createIcon("CreditCardIcon", () => (
  <>
    <rect
      x="3"
      y="5.5"
      width="18"
      height="13"
      rx="2.5"
      fill="currentColor"
      fillOpacity={0.12}
    />
    <path d="M3 10h18" />
    <path d="M7 14.5h3.5" />
    <path d="M15 14.5h2" />
  </>
));

export const GlobeIcon = createIcon("GlobeIcon", () => (
  <>
    <circle cx="12" cy="12" r="8.5" fill="currentColor" fillOpacity={0.1} />
    <ellipse cx="12" cy="12" rx="3.8" ry="8.5" />
    <path d="M4 9.5h16" />
    <path d="M4 14.5h16" />
  </>
));

export const HeadsetIcon = createIcon("HeadsetIcon", () => (
  <>
    <path d="M4.5 13.5V12a7.5 7.5 0 0 1 15 0v1.5" />
    <rect
      x="3.5"
      y="12.5"
      width="3.5"
      height="6"
      rx="1.5"
      fill="currentColor"
      fillOpacity={0.16}
    />
    <rect
      x="17"
      y="12.5"
      width="3.5"
      height="6"
      rx="1.5"
      fill="currentColor"
      fillOpacity={0.16}
    />
    <path d="M19 18.5a2.5 2.5 0 0 1-2.5 2.5H13" />
  </>
));

export const SmartphoneIcon = createIcon("SmartphoneIcon", () => (
  <>
    <rect
      x="6.5"
      y="3"
      width="11"
      height="18"
      rx="2.5"
      fill="currentColor"
      fillOpacity={0.12}
    />
    <path d="M10.5 6h3" />
    <circle cx="12" cy="17.5" r="0.8" fill="currentColor" stroke="none" />
  </>
));

/* ───────────────────────── Social & Store Marks ───────────────────────── */

export const AppleIcon = createIcon("AppleIcon", () => (
  <path
    d="M16.2 12.6c0-2.1 1.7-3.1 1.8-3.2-1-1.5-2.6-1.7-3.1-1.7-1.3-.1-2.6.8-3.2.8-.7 0-1.7-.8-2.8-.8-1.4 0-2.8.8-3.5 2.1-1.5 2.6-.4 6.5 1.1 8.6.7 1 1.6 2.2 2.7 2.1 1.1 0 1.5-.7 2.8-.7 1.3 0 1.7.7 2.8.7 1.2 0 1.9-1 2.6-2.1.8-1.2 1.2-2.4 1.2-2.4 0 0-2.4-.9-2.4-3.4ZM14.1 6.2c.6-.7 1-1.7.9-2.7-.9 0-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.6 1 .1 1.9-.5 2.5-1.2Z"
    fill="currentColor"
    stroke="none"
  />
));

export const PlayStoreIcon = createIcon("PlayStoreIcon", () => (
  <>
    <path
      d="M5 4.2c0-.6.7-1 1.2-.7l12.6 7.3c.6.3.6 1.1 0 1.4L6.2 19.5c-.5.3-1.2-.1-1.2-.7V4.2Z"
      fill="currentColor"
      fillOpacity={0.18}
    />
    <path d="m6 4.5 9.2 9.2" />
    <path d="m6 18.5 9.2-9.2" />
  </>
));

export const TelegramIcon = createIcon("TelegramIcon", () => (
  <>
    <path
      d="M20.5 4.5 3.2 11.2c-.6.2-.6 1.1.1 1.3l4.3 1.4 1.7 5.2c.2.5.9.6 1.2.2l2.5-2.7 4.4 3.2c.5.4 1.2.1 1.3-.5l2.8-13.8c.1-.7-.5-1.2-1-1Z"
      fill="currentColor"
      fillOpacity={0.14}
    />
    <path d="M7.6 13.9 18.5 6.8" />
  </>
));

export const InstagramIcon = createIcon("InstagramIcon", () => (
  <>
    <rect
      x="3.5"
      y="3.5"
      width="17"
      height="17"
      rx="4.8"
      fill="currentColor"
      fillOpacity={0.1}
    />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" />
  </>
));

export const TwitterIcon = createIcon("TwitterIcon", () => (
  <>
    <path d="M4.5 4.5 19.5 19.5" />
    <path d="M19.5 4.5 4.5 19.5" />
  </>
));

export const LinkedinIcon = createIcon("LinkedinIcon", () => (
  <>
    <rect
      x="3.5"
      y="3.5"
      width="17"
      height="17"
      rx="3.5"
      fill="currentColor"
      fillOpacity={0.1}
    />
    <path d="M8 10.5V16" />
    <circle cx="8" cy="7.8" r="0.9" fill="currentColor" stroke="none" />
    <path d="M11.5 16v-5.5" />
    <path d="M11.5 12.5a2.3 2.3 0 0 1 4.5.7V16" />
  </>
));
