import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = constructMetadata({
  title: "پنل مدیریت",
  description: "پنل مدیریت و نظارت بر کاربران و رزروهای بیلیتیکو",
  noindex: true,
});

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
