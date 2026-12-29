"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut, Menu, User as UserIcon } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { adminPanelApi, type AdminStatsResponse } from "@/lib/api";
import { getUserDisplayName } from "@/lib/session";
import { useToast } from "@/components/providers/ToastProvider";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import {
  ADMIN_NAV_ITEMS,
  AdminAccessDenied,
  AdminContactMessagesView,
  AdminSidebar,
  AdminSupportView,
  AdminUsersView,
  getRoleMeta,
  type AdminTab,
} from "@/features/admin";
import AdminDashboardView from "./_components/AdminDashboardView";
import AdminManagersView from "./_components/AdminManagersView";

export default function AdminPortalPage() {
  const router = useRouter();
  const { ready, isLoggedIn, isAdmin, isSuperAdmin, user, logout } = useAuth();
  const { error: toastError } = useToast();

  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [stats, setStats] = useState<AdminStatsResponse | null>(null);
  const [statsLoading, setStatsLoading] = useState(true);

  const fetchStats = useCallback(async () => {
    setStatsLoading(true);
    try {
      const data = await adminPanelApi.getStats();
      setStats(data);
    } catch (err) {
      toastError(
        err instanceof Error ? err.message : "خطا در دریافت آمار پنل مدیریت",
      );
    } finally {
      setStatsLoading(false);
    }
  }, [toastError]);

  useEffect(() => {
    if (!ready) return;
    if (!isLoggedIn) {
      router.replace("/login?returnUrl=/admin");
      return;
    }
    if (isAdmin) {
      fetchStats();
    }
  }, [ready, isLoggedIn, isAdmin, router, fetchStats]);

  if (!ready || (!isLoggedIn && ready)) {
    return (
      <div className="min-h-screen bg-[#F4F8FB] flex items-center justify-center">
        <LoadingSpinner message="در حال بررسی سطح دسترسی..." />
      </div>
    );
  }

  if (!isAdmin || !user) {
    return <AdminAccessDenied />;
  }

  const roleMeta = getRoleMeta(user.role);
  const RoleIcon = roleMeta.Icon;
  const activeNavTitle =
    ADMIN_NAV_ITEMS.find((item) => item.id === activeTab)?.label ?? "پنل مدیریت";

  return (
    <div className="min-h-screen bg-[#F4F8FB] text-neutral-gray9 flex">
      <AdminSidebar
        activeTab={activeTab}
        collapsed={sidebarCollapsed}
        mobileOpen={mobileMenuOpen}
        onSelectTab={setActiveTab}
        onToggleCollapsed={() => setSidebarCollapsed((c) => !c)}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-[72px] bg-white/90 backdrop-blur-md border-b border-[#E3ECF2] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-[#DCE7EE] bg-white text-neutral-gray8"
              aria-label="باز کردن منو"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-lg sm:text-xl font-extrabold text-neutral-gray9 truncate">
              {activeNavTitle}
            </h1>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-2xl bg-primary-tint1/70 border border-[#CBE4F4]">
              <div className="w-8 h-8 rounded-xl bg-primary-blue/15 text-primary-shade1 flex items-center justify-center shrink-0">
                <UserIcon className="w-4 h-4" />
              </div>
              <div className="hidden sm:block text-right leading-tight">
                <p className="text-xs font-bold text-neutral-gray9">
                  {getUserDisplayName(user)}
                </p>
                <p className="text-[11px] font-semibold text-primary-shade1 inline-flex items-center gap-1 mt-0.5">
                  <RoleIcon className="w-3 h-3" />
                  <span>{roleMeta.fullLabel}</span>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => logout()}
              className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-xl border border-[#DCE7EE] bg-white hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 text-xs font-semibold text-neutral-gray8 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">خروج</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          {activeTab === "overview" && (
            <AdminDashboardView
              stats={stats}
              loading={statsLoading}
              onNavigateTab={setActiveTab}
            />
          )}

          {activeTab === "users" && (
            <AdminUsersView
              currentUserId={user.id}
              isSuperAdmin={isSuperAdmin}
              onDataChanged={fetchStats}
            />
          )}

          {activeTab === "admins" && (
            <AdminManagersView
              currentUserId={user.id}
              isSuperAdmin={isSuperAdmin}
              onDataChanged={fetchStats}
            />
          )}

          {activeTab === "support" && <AdminSupportView />}

          {activeTab === "contact" && <AdminContactMessagesView />}
        </main>
      </div>
    </div>
  );
}
