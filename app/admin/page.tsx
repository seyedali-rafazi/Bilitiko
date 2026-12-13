"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  LogOut,
  Menu,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Ticket,
  User as UserIcon,
  Users,
  X,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { adminPanelApi, type AdminStatsResponse } from "@/lib/api";
import { getUserDisplayName } from "@/lib/session";
import { useToast } from "@/components/providers/ToastProvider";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import AdminDashboardView from "./_components/AdminDashboardView";
import AdminUsersView from "./_components/AdminUsersView";
import AdminManagersView from "./_components/AdminManagersView";
import AdminBookingsView from "./_components/AdminBookingsView";
import { getRoleMeta } from "./_components/AdminHelpers";

type AdminTab = "overview" | "users" | "admins" | "bookings";

const NAV_ITEMS: {
  id: AdminTab;
  label: string;
  icon: typeof LayoutDashboard;
}[] = [
  { id: "overview", label: "داشبورد مدیریت", icon: LayoutDashboard },
  { id: "users", label: "مدیریت کاربران", icon: Users },
  { id: "admins", label: "مدیریت مدیران", icon: ShieldCheck },
  { id: "bookings", label: "نظارت بر رزروها", icon: Ticket },
];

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
      <div className="min-h-screen bg-[#F7F5F0] flex items-center justify-center">
        <LoadingSpinner message="در حال بررسی سطح دسترسی..." />
      </div>
    );
  }

  if (!isAdmin || !user) {
    return (
      <div className="min-h-screen bg-[#F7F5F0] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-[#FDFCFA] rounded-[24px] border border-[#ECE8DF] p-8 text-center shadow-[0_6px_28px_rgba(30,24,16,0.06)] space-y-4">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <h1 className="text-lg font-bold text-[#23201B]">
            عدم دسترسی به پنل مدیریت
          </h1>
          <p className="text-sm text-[#6E685D] leading-relaxed">
            این بخش فقط برای مدیران و سوپر ادمین‌های سیستم قابل مشاهده است. حساب
            شما دارای سطح دسترسی کاربر عادی است.
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <Link
              href="/"
              className="px-5 py-2.5 rounded-xl text-xs font-bold bg-[#B48E50] hover:bg-[#9D7A41] text-white transition-colors"
            >
              بازگشت به صفحه اصلی
            </Link>
            <Link
              href="/profile"
              className="px-5 py-2.5 rounded-xl text-xs font-semibold border border-[#E5E0D6] bg-white hover:bg-[#F5F2EB] text-[#4A453D] transition-colors"
            >
              پروفایل من
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const roleMeta = getRoleMeta(user.role);
  const RoleIcon = roleMeta.Icon;
  const activeNavTitle =
    NAV_ITEMS.find((item) => item.id === activeTab)?.label ?? "پنل مدیریت";

  const renderSidebarContent = (isMobile = false) => (
    <div className="flex flex-col h-full">
      {/* Sidebar Brand Header */}
      <div className="h-[72px] px-4 border-b border-[#EFECE4] flex items-center justify-between gap-2 shrink-0">
        {(!sidebarCollapsed || isMobile) && (
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-[#F4ECE0] border border-[#E7D8BE] flex items-center justify-center text-[#9A6F26] shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-extrabold text-[#23201B] truncate">
                پنل مدیریت
              </p>
              <p className="text-[11px] text-[#8C857A] truncate" dir="ltr">
                Bilitiko Admin Portal
              </p>
            </div>
          </div>
        )}

        {isMobile ? (
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            className="p-2 rounded-xl text-[#7C766B] hover:bg-[#F3F0E9]"
            aria-label="بستن منو"
          >
            <X className="w-5 h-5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setSidebarCollapsed((c) => !c)}
            className={`p-2 rounded-xl text-[#7C766B] hover:bg-[#F3F0E9] transition-colors ${
              sidebarCollapsed ? "mx-auto" : ""
            }`}
            title={sidebarCollapsed ? "باز کردن منو" : "جمع کردن منو"}
          >
            {sidebarCollapsed ? (
              <ChevronLeft className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3.5 space-y-1.5 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveTab(item.id);
                if (isMobile) setMobileMenuOpen(false);
              }}
              title={sidebarCollapsed && !isMobile ? item.label : undefined}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-2xl text-sm font-semibold transition-all ${
                active
                  ? "bg-[#B48E50] text-white shadow-[0_4px_14px_rgba(180,142,80,0.28)]"
                  : "text-[#575148] hover:bg-[#F4F1EA] hover:text-[#23201B]"
              } ${sidebarCollapsed && !isMobile ? "justify-center px-0" : ""}`}
            >
              <Icon className="w-[18px] h-[18px] shrink-0" />
              {(!sidebarCollapsed || isMobile) && (
                <span className="truncate">{item.label}</span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Sidebar Footer: Back to Site */}
      <div className="p-3.5 border-t border-[#EFECE4] shrink-0">
        <Link
          href="/"
          className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl text-sm font-medium text-[#5F5B53] hover:bg-[#F4F1EA] hover:text-[#23201B] transition-colors ${
            sidebarCollapsed && !isMobile ? "justify-center px-0" : ""
          }`}
          title={sidebarCollapsed && !isMobile ? "بازگشت به سایت" : undefined}
        >
          <ArrowRight className="w-4 h-4 shrink-0" />
          {(!sidebarCollapsed || isMobile) && <span>بازگشت به سایت</span>}
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#23201B] flex">
      {/* Desktop Right Sidebar (RTL) */}
      <aside
        className={`hidden lg:flex flex-col bg-[#FDFCFA] border-l border-[#ECE8DF] sticky top-0 h-screen shrink-0 transition-all duration-200 ${
          sidebarCollapsed ? "w-[82px]" : "w-[264px]"
        }`}
      >
        {renderSidebarContent(false)}
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/35 backdrop-blur-[1px]"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="absolute top-0 right-0 h-full w-[272px] max-w-[85vw] bg-[#FDFCFA] border-l border-[#ECE8DF] shadow-2xl">
            {renderSidebarContent(true)}
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 h-[72px] bg-[#FAF9F6]/90 backdrop-blur-md border-b border-[#ECE8DF] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-[#E7E2D8] bg-white text-[#4A453D]"
              aria-label="باز کردن منو"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-lg sm:text-xl font-extrabold text-[#23201B] truncate">
              {activeNavTitle}
            </h1>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {/* Admin Profile Pill */}
            <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-2xl bg-[#F5F1E8] border border-[#E8DEC9]">
              <div className="w-8 h-8 rounded-xl bg-[#EAE0CC] text-[#8A6526] flex items-center justify-center shrink-0">
                <UserIcon className="w-4 h-4" />
              </div>
              <div className="hidden sm:block text-right leading-tight">
                <p className="text-xs font-bold text-[#23201B]">
                  {getUserDisplayName(user)}
                </p>
                <p className="text-[11px] font-semibold text-[#9A6F26] inline-flex items-center gap-1 mt-0.5">
                  <RoleIcon className="w-3 h-3" />
                  <span>{roleMeta.fullLabel}</span>
                </p>
              </div>
            </div>

            {/* Logout Button */}
            <button
              type="button"
              onClick={() => logout()}
              className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-xl border border-[#E5E0D6] bg-white hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 text-xs font-semibold text-[#4A453D] transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">خروج</span>
            </button>
          </div>
        </header>

        {/* Page Content */}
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

          {activeTab === "bookings" && <AdminBookingsView />}
        </main>
      </div>
    </div>
  );
}
