<div align="center">
  <img src="./public/bilitiko-logo.png" alt="Bilitiko Logo" width="240" />

  <h1>Bilitiko — Online Travel & Ticket Booking Platform</h1>

  <p>A modern, responsive web application for searching and booking domestic &amp; international flights, bus tickets, train tickets, and hotels.</p>

  <p>
    <img src="https://img.shields.io/badge/Next.js-15.0-black?style=for-the-badge&logo=next.js" alt="Next.js" />
    <img src="https://img.shields.io/badge/React-19.0-blue?style=for-the-badge&logo=react" alt="React" />
    <img src="https://img.shields.io/badge/TypeScript-5.5-blue?style=for-the-badge&logo=typescript" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-38bdf8?style=for-the-badge&logo=tailwind-css" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Redux_Toolkit-2.x-764abc?style=for-the-badge&logo=redux" alt="Redux Toolkit" />
    <img src="https://img.shields.io/badge/TanStack_Query-5.x-FF4154?style=for-the-badge&logo=react-query" alt="TanStack Query" />
  </p>

  <p>
    <strong>Live Website:</strong> <a href="https://www.bilitiko.ir">www.bilitiko.ir</a>
  </p>
</div>

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
  - [Running the App](#running-the-app)
- [Pages & Routes](#pages--routes)
- [Available Scripts](#available-scripts)
- [Backend Integration](#backend-integration)
- [Contributing](#contributing)
- [License](#license)

---

## Features

### Travel Search & Booking
- **Flights (`/flights`)** — Search domestic and international flights with airline logos, route timelines, stop filters, price histogram/range, and sorting (cheapest, earliest, latest).
- **Bus Tickets (`/bus`, `/bus/results`)** — Search bus routes with company/price filters, amenities (VIP, Wi-Fi, catering), and Jalali date selection.
- **Train Tickets (`/train`, `/train/results`)** — Search train trips with operator/price filters and compartment details.
- **Hotels & Stays (`/hotel`, `/hotel/results`)** — Search and filter hotels by destination, rating, price, and amenities.
- **Live Crawler API Routes (`/api/crawl/*`)** — Next.js App Router API routes for aggregating flights, stays, and transport data.
- **End-to-End Booking Flow** — Passenger & contact forms (`/booking`), payment flow (`/payment`, `/payment/success`, `/payment/failed`), and booking confirmation (`/confirmation`).
- **Digital E-Tickets** — Export tickets as PDF using `jsPDF` & `jspdf-autotable` with unique QR codes (`qrcode`).

### Authentication & Security
- **Email Registration & OTP Verification** — Register with email/password and verify with a 6-digit OTP code.
- **Google OAuth 2.0** — One-click sign-in via `/auth/google/callback`.
- **Forgot Password** — Password recovery flow at `/forgot-password`.
- **Secure Session Handling** — `httpOnly` cookie support, CSRF protection (`lib/csrf.ts`), and protected routes via `AuthGuard`.

### User Account & Administration
- **Profile & Trips (`/profile`, `/account`)** — Manage user details, view booked tickets, and convert/download tickets.
- **Wallet (`/wallet`)** — Check balance, top up with quick amounts, and review transaction history.
- **Support Tickets** — Submit and reply to support tickets directly from the user profile.
- **Admin Dashboard (`/admin`)** — Dedicated admin views for analytics, users, managers, bookings, support tickets, and contact messages.

### UI, UX & SEO
- **Modern RTL Interface** — Full right-to-left Persian layout styled with Tailwind CSS, Radix UI / Shadcn UI, and Vazirmatn / Baloo Bhaijaan 2 fonts.
- **Jalali (Persian) Calendar** — Built-in `PersianDatePicker` powered by `date-fns-jalali`.
- **Responsive Design** — Desktop and mobile-first components including `BottomSheet`, `MobileHeader`, `MobileMenu`, and `StepIndicator`.
- **Smooth Animations & Feedback** — Powered by Framer Motion, toast notifications, splash screen, and navigation progress bar.
- **SEO Ready** — Dynamic `sitemap.ts`, `robots.ts`, `manifest.ts`, OpenGraph metadata, and JSON-LD structured data (`StructuredData.tsx`).

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Library | React 19 |
| Language | TypeScript 5.5 |
| Styling | Tailwind CSS 3.4, `tailwindcss-animate`, CVA, `clsx`, `tailwind-merge` |
| UI Components | Shadcn UI, Radix UI, Lucide React, React Icons |
| Animations | Framer Motion 11 |
| State & Data Fetching | Redux Toolkit 2, React Redux 9, TanStack React Query 5 |
| Dates | `date-fns` 3.6, `date-fns-jalali` 3.6 |
| PDF & QR | `jsPDF` 4, `jspdf-autotable` 5, `qrcode` 1.5 |
| Deployment | Vercel / Node.js |

---

## Project Structure

```text
aircraft-tickets/
├── app/                          # Next.js App Router pages & API routes
│   ├── page.tsx                  # Home page
│   ├── layout.tsx                # Root layout & providers
│   ├── globals.css               # Global styles & fonts
│   ├── manifest.ts               # Web app manifest
│   ├── robots.ts                 # Robots.txt generator
│   ├── sitemap.ts                # Dynamic sitemap generator
│   ├── icon.png / apple-icon.png # App icons
│   ├── flights/                  # Flight search results
│   ├── bus/ & bus/results/       # Bus search & results
│   ├── train/ & train/results/   # Train search & results
│   ├── hotel/ & hotel/results/   # Hotel search & results
│   ├── booking/                  # Passenger & contact form
│   ├── payment/                  # Payment, success & failed pages
│   ├── confirmation/             # Booking confirmation & PDF download
│   ├── login/ register/          # Auth pages
│   ├── forgot-password/          # Password recovery
│   ├── auth/google/callback/     # Google OAuth callback
│   ├── profile/ account/         # User profile, tickets & support
│   ├── wallet/                   # Wallet & transactions
│   ├── admin/                    # Admin dashboard & management views
│   ├── about/ contact/ guide/    # Informational pages
│   ├── terms/ 405/               # Legal & error pages
│   └── api/crawl/                # API routes (flights, stays, transport)
├── components/                   # Reusable React components
│   ├── auth/                     # AuthGuard, AuthLayout, GoogleAuthButton
│   ├── booking/                  # PassengerForm, ContactForm
│   ├── flights/                  # Flight cards, filters, timeline, toolbar
│   ├── hotel/                    # Hotel search, cards, filters, SEO sections
│   ├── transport/                # Bus & train cards, filters, SEO sections
│   ├── home/                     # Hero search, destinations, popular flights, FAQ
│   ├── layout/                   # AppShell, Navbar, Footer, Hero, Splash
│   ├── mobile/                   # BottomSheet, MobileHeader, MobileMenu
│   ├── payment/                  # OrderSummary, PaymentForm, PaymentMethodIcon
│   ├── providers/                # Auth, Query, Store, Toast providers
│   ├── search/                   # Unified search boxes & summaries
│   ├── seo/                      # JSON-LD StructuredData
│   ├── shared/                   # Logo, BrandMark, ProviderBadge, ContentSection
│   ├── icons/                    # Custom Bilitiko icons
│   └── ui/                       # UI primitives & Shadcn components
├── hooks/                        # Custom hooks & React Query hooks
│   ├── useAuth.ts
│   ├── useFlightSearch.ts
│   ├── useLocations.ts
│   └── queries/                  # Bookings, flights, insurance, profile, transport
├── lib/                          # Utilities, API client & state
│   ├── api.ts & api-transforms.ts
│   ├── cookies.ts & csrf.ts & session.ts
│   ├── google-auth.ts
│   ├── pdf-generator.ts
│   ├── booking-storage.ts
│   ├── flight-utils.ts / transport-utils.ts / search-utils.ts
│   ├── crawler/providers.ts
│   ├── seo/                      # metadata, site-config, structured-data
│   └── store/                    # Redux store & bookingSlice
├── public/                       # Static assets (logo, banners, airlines, fonts)
│   └── bilitiko-logo.png
├── scripts/
│   └── fetch-figma.mjs           # Optional Figma sync script
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## Getting Started

### Prerequisites

- **Node.js** 18+
- **npm** or **yarn**

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd aircraft-tickets

# Install dependencies
npm install
# or
yarn install
```

### Environment Variables

Copy `.env.example` to `.env.local` and configure the values:

```env
# Backend API Base URL
NEXT_PUBLIC_API_URL=https://bilitiko-backend.vercel.app

# Production Website URL (canonical links, sitemap & OpenGraph)
NEXT_PUBLIC_SITE_URL=https://www.bilitiko.ir

# Optional: Google Search Console verification token
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=

# Google OAuth 2.0 Client ID (must match backend GOOGLE_CLIENT_ID)
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
```

### Running the App

```bash
# Development server
npm run dev

# Production build & start
npm run build
npm start
```

> **Windows shortcut:** You can also double-click `run.bat` to launch the development server.

---

## Pages & Routes

| Route | Access | Description |
|---|---|---|
| `/` | Public | Home page with search box, destinations, popular routes & FAQ |
| `/flights` | Protected / Public | Flight search results with filters & date bar |
| `/bus`, `/bus/results` | Public / Protected | Bus search and filtered results |
| `/train`, `/train/results` | Public / Protected | Train search and filtered results |
| `/hotel`, `/hotel/results` | Public / Protected | Hotel search and filtered results |
| `/booking` | Protected | Passenger details & contact form |
| `/payment` | Protected | Order summary & payment methods (`/success`, `/failed`) |
| `/confirmation` | Protected | Tracking code, QR code & PDF ticket download |
| `/login`, `/register` | Public | Email/password & Google sign-in, OTP verification |
| `/forgot-password` | Public | Password recovery |
| `/auth/google/callback` | Public | Google OAuth 2.0 callback handler |
| `/profile`, `/account` | Protected | Profile management, tickets & support tickets |
| `/wallet` | Protected | Wallet balance, top-up & transaction history |
| `/admin` | Admin | Dashboard, users, managers, bookings, support & contact messages |
| `/about`, `/contact`, `/guide`, `/terms` | Public | Info, contact form, buying guide & terms |

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the production bundle |
| `npm start` | Start the production server |
| `npm run lint` | Run ESLint checks |
| `npm run figma:sync` | Run the Figma sync script (`scripts/fetch-figma.mjs`) |

---

## Backend Integration

This frontend communicates with the **Bilitiko FastAPI Backend** via `NEXT_PUBLIC_API_URL`. It supports:
- `httpOnly` cookie authentication with CSRF headers (`lib/csrf.ts`)
- TanStack React Query hooks in `hooks/queries/`
- Google OAuth 2.0 code exchange through `/api/v1/users/google`
- Email OTP verification through `/api/v1/users/verify-otp` and `/api/v1/users/resend-otp`

---

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m "feat: add amazing feature"`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

This project is private. All rights reserved.
