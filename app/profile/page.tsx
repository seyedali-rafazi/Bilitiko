"use client";

import { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import PageLayout from "@/components/layout/PageLayout";
import PageHeader from "@/components/layout/PageHeader";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import ProfileSidebar, { type ProfileTab } from "./_components/ProfileSidebar";
import { AccountSection } from "./_components/ProfileSections";
import SupportTicketsSection from "./_components/SupportTicketsSection";
import { useAuth } from "@/hooks/useAuth";
import { getUser, setUser } from "@/lib/session";
import { authApi } from "@/lib/api";

function ProfileContent() {
  const searchParams = useSearchParams();
  const rawTab = searchParams.get("tab");
  const tab: ProfileTab = rawTab === "support" ? "support" : "account";
  const { user, ready, logout, requireAuth, refresh } = useAuth();
  const sessionUser = user ?? (ready ? getUser() : null);

  useEffect(() => {
    if (ready) requireAuth();
  }, [ready, requireAuth]);

  // Sync profile from API once ready
  useEffect(() => {
    if (!ready || !sessionUser) return;
    authApi
      .getProfile()
      .then((profile) => {
        const updated = {
          ...sessionUser,
          firstName: profile.first_name,
          lastName: profile.last_name,
          email: profile.email,
          phone: profile.phone ?? sessionUser.phone,
        };
        setUser(updated);
        refresh();
      })
      .catch(() => {});
  }, [ready]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!ready || !sessionUser) {
    return (
      <PageLayout showFooter={false} mobileTitle="پروفایل">
        <LoadingSpinner />
      </PageLayout>
    );
  }

  const tabTitles: Record<ProfileTab, { title: string; subtitle: string }> = {
    account: {
      title: "پروفایل کاربری",
      subtitle: "مدیریت اطلاعات حساب و تیکت‌های پشتیبانی",
    },
    support: {
      title: "تیکت‌های پشتیبانی",
      subtitle: "مشاهده و پیگیری گفتگوها با تیم پشتیبانی",
    },
  };

  return (
    <PageLayout showFooter={false} mobileTitle="پروفایل" isLoggedIn>
      <PageHeader
        title={tabTitles[tab].title}
        subtitle={tabTitles[tab].subtitle}
      />

      <div className="container mx-auto px-4 pb-8 max-w-6xl">
        <div className="flex flex-col lg:flex-row gap-6">
          <ProfileSidebar
            user={sessionUser}
            activeTab={tab}
            onLogout={logout}
          />

          <div className="flex-1 min-w-0 space-y-6">
            {tab === "account" && <AccountSection user={sessionUser} />}
            {tab === "support" && <SupportTicketsSection />}
          </div>
        </div>
      </div>
    </PageLayout>
  );
}

export default function ProfilePage() {
  return (
    <Suspense
      fallback={
        <PageLayout showFooter={false} mobileTitle="پروفایل">
          <LoadingSpinner />
        </PageLayout>
      }
    >
      <ProfileContent />
    </Suspense>
  );
}
