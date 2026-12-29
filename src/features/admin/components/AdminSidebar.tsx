"use client";

import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  Mail,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from "lucide-react";

export type AdminTab = "overview" | "users" | "admins" | "support" | "contact";

export const ADMIN_NAV_ITEMS: {
  id: AdminTab;
  label: string;
  icon: typeof LayoutDashboard;
}[] = [
  { id: "overview", label: "داشبورد مدیریت", icon: LayoutDashboard },
  { id: "users", label: "مدیریت کاربران", icon: Users },
  { id: "admins", label: "مدیریت مدیران", icon: ShieldCheck },
  { id: "support", label: "تیکت‌های پشتیبانی", icon: MessageSquare },
  { id: "contact", label: "پشتیبانی ایمیلی", icon: Mail },
];

interface AdminSidebarProps {
  activeTab: AdminTab;
  collapsed: boolean;
  mobileOpen: boolean;
  onSelectTab: (tab: AdminTab) => void;
  onToggleCollapsed: () => void;
  onCloseMobile: () => void;
}

function SidebarContent({
  activeTab,
  collapsed,
  isMobile,
  onSelectTab,
  onToggleCollapsed,
  onCloseMobile,
}: {
  activeTab: AdminTab;
  collapsed: boolean;
  isMobile: boolean;
  onSelectTab: (tab: AdminTab) => void;
  onToggleCollapsed: () => void;
  onCloseMobile: () => void;
}) {
  return (
    <div className="flex flex-col h-full">
      <div className="h-[72px] px-4 border-b border-[#E7EFF5] flex items-center justify-between gap-2 shrink-0">
        {(!collapsed || isMobile) && (
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-primary-tint1 border border-[#C6E4F5] flex items-center justify-center text-primary-blue shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-extrabold text-neutral-gray9 truncate">
                پنل مدیریت بیلیتیکو
              </p>
              <p className="text-[11px] text-neutral-gray6 truncate" dir="ltr">
                Bilitiko Admin Portal
              </p>
            </div>
          </div>
        )}

        {isMobile ? (
          <button
            type="button"
            onClick={onCloseMobile}
            className="p-2 rounded-xl text-neutral-gray6 hover:bg-[#F1F6FA]"
            aria-label="بستن منو"
          >
            <X className="w-5 h-5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onToggleCollapsed}
            className={`p-2 rounded-xl text-neutral-gray6 hover:bg-[#F1F6FA] transition-colors ${
              collapsed ? "mx-auto" : ""
            }`}
            title={collapsed ? "باز کردن منو" : "جمع کردن منو"}
          >
            {collapsed ? (
              <ChevronLeft className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
          </button>
        )}
      </div>

      <nav className="flex-1 p-3.5 space-y-1.5 overflow-y-auto">
        {ADMIN_NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelectTab(item.id);
                if (isMobile) onCloseMobile();
              }}
              title={collapsed && !isMobile ? item.label : undefined}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-2xl text-sm font-semibold transition-all ${
                active
                  ? "bg-primary-blue text-white shadow-[0_4px_14px_rgba(29,145,204,0.28)]"
                  : "text-neutral-gray7 hover:bg-primary-tint1/60 hover:text-primary-shade2"
              } ${collapsed && !isMobile ? "justify-center px-0" : ""}`}
            >
              <Icon className="w-[18px] h-[18px] shrink-0" />
              {(!collapsed || isMobile) && (
                <span className="truncate">{item.label}</span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-3.5 border-t border-[#E7EFF5] shrink-0">
        <Link
          href="/"
          className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl text-sm font-medium text-neutral-gray7 hover:bg-primary-tint1/60 hover:text-primary-shade2 transition-colors ${
            collapsed && !isMobile ? "justify-center px-0" : ""
          }`}
          title={collapsed && !isMobile ? "بازگشت به سایت" : undefined}
        >
          <ArrowRight className="w-4 h-4 shrink-0" />
          {(!collapsed || isMobile) && <span>بازگشت به سایت</span>}
        </Link>
      </div>
    </div>
  );
}

export default function AdminSidebar({
  activeTab,
  collapsed,
  mobileOpen,
  onSelectTab,
  onToggleCollapsed,
  onCloseMobile,
}: AdminSidebarProps) {
  return (
    <>
      <aside
        className={`hidden lg:flex flex-col bg-white border-l border-[#E3ECF2] sticky top-0 h-screen shrink-0 transition-all duration-200 ${
          collapsed ? "w-[82px]" : "w-[264px]"
        }`}
      >
        <SidebarContent
          activeTab={activeTab}
          collapsed={collapsed}
          isMobile={false}
          onSelectTab={onSelectTab}
          onToggleCollapsed={onToggleCollapsed}
          onCloseMobile={onCloseMobile}
        />
      </aside>

      <div
        className={`fixed inset-0 z-50 lg:hidden transition-[visibility] ${
          mobileOpen
            ? "visible pointer-events-auto"
            : "invisible pointer-events-none"
        }`}
        style={{ transitionDelay: mobileOpen ? "0ms" : "280ms" }}
        aria-hidden={!mobileOpen}
      >
        <div
          className={`absolute inset-0 bg-black/35 backdrop-blur-[1px] transition-opacity duration-300 ease-out will-change-[opacity] ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={onCloseMobile}
        />
        <aside
          className={`absolute top-0 right-0 h-full w-[272px] max-w-[85vw] bg-white border-l border-[#E3ECF2] shadow-2xl will-change-transform ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
          style={{
            transition: `transform ${mobileOpen ? 340 : 280}ms ${
              mobileOpen
                ? "cubic-bezier(0.22, 1, 0.36, 1)"
                : "cubic-bezier(0.4, 0, 0.2, 1)"
            }`,
          }}
        >
          <SidebarContent
            activeTab={activeTab}
            collapsed={false}
            isMobile={true}
            onSelectTab={onSelectTab}
            onToggleCollapsed={onToggleCollapsed}
            onCloseMobile={onCloseMobile}
          />
        </aside>
      </div>
    </>
  );
}
