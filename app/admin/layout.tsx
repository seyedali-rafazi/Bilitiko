import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "پنل مدیریت | بیلیتیکو",
  description: "پنل مدیریت و نظارت بر کاربران و رزروهای بیلیتیکو",
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
