import type { Metadata, Viewport } from 'next';
import './globals.css';
import AppShell from '@/components/layout/AppShell';
import { constructMetadata } from '@/lib/seo/metadata';
import { getOrganizationSchema, getWebSiteSchema } from '@/lib/seo/structured-data';
import StructuredData from '@/components/seo/StructuredData';

export const metadata: Metadata = constructMetadata({
  includeAlternates: false,
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#1C6FB9',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organizationSchema = getOrganizationSchema();
  const websiteSchema = getWebSiteSchema();

  return (
    <html lang="fa" dir="rtl">
      <body className="min-h-screen bg-white antialiased">
        <StructuredData data={organizationSchema} />
        <StructuredData data={websiteSchema} />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}

