"use client";

import { useCallback, useEffect, useState } from "react";
import {
  ArrowDownCircle,
  ArrowUpCircle,
  Crown,
  Search,
  ShieldCheck,
  UserPlus,
  X,
} from "lucide-react";
import { adminPanelApi, type AdminUser } from "@/lib/api";
import { useToast } from "@/components/providers/ToastProvider";
import {
  RoleBadge,
  StatusBadge,
  formatFaDate,
  getInitials,
} from "./AdminHelpers";

interface AdminManagersViewProps {
  currentUserId?: string;
  isSuperAdmin: boolean;
  onDataChanged: () => void;
}

export default function AdminManagersView({
  currentUserId,
  isSuperAdmin,
  onDataChanged,
}: AdminManagersViewProps) {
  const { success, error: toastError } = useToast();

  const [superAdmins, setSuperAdmins] = useState<AdminUser[]>([]);
  const [admins, setAdmins] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);

  // Quick-promote modal (Super Admin only)
  const [promoteOpen, setPromoteOpen] = useState(false);
  const [candidateSearch, setCandidateSearch] = useState("");
  const [candidates, setCandidates] = useState<AdminUser[]>([]);
  const [candidatesLoading, setCandidatesLoading] = useState(false);

  const loadManagers = useCallback(async () => {
    setLoading(true);
    try {
      const [saRes, adRes] = await Promise.all([
        adminPanelApi.getUsers({ role: 0, limit: 100 }),
        adminPanelApi.getUsers({ role: 1, limit: 100 }),
      ]);
      setSuperAdmins(saRes.results);
      setAdmins(adRes.results);
    } catch (err) {
      toastError(
        err instanceof Error ? err.message : "خطا در دریافت لیست مدیران",
      );
    } finally {
      setLoading(false);
    }
  }, [toastError]);

  useEffect(() => {
    loadManagers();
  }, [loadManagers]);

  const loadCandidates = useCallback(
    async (query: string) => {
      setCandidatesLoading(true);
      try {
        const res = await adminPanelApi.getUsers({
          role: 2,
          search: query.trim() || undefined,
          limit: 20,
        });
        setCandidates(res.results);
      } catch (err) {
        toastError(
          err instanceof Error ? err.message : "خطا در جستجوی کاربران عادی",
        );
      } finally {
        setCandidatesLoading(false);
      }
    },
    [toastError],
  );

  useEffect(() => {
    if (!promoteOpen) return;
    const t = setTimeout(() => {
      loadCandidates(candidateSearch);
    }, 250);
    return () => clearTimeout(t);
  }, [promoteOpen, candidateSearch, loadCandidates]);

  const handlePromote = async (user: AdminUser) => {
    setBusyId(user.id);
    try {
      await adminPanelApi.updateUserRole(user.id, 1);
      success(`${user.first_name} ${user.last_name} به ادمین ارتقا یافت.`);
      setPromoteOpen(false);
      setCandidateSearch("");
      await loadManagers();
      onDataChanged();
    } catch (err) {
      toastError(err instanceof Error ? err.message : "خطا در ارتقای کاربر");
    } finally {
      setBusyId(null);
    }
  };

  const handleDemote = async (user: AdminUser) => {
    setBusyId(user.id);
    try {
      await adminPanelApi.updateUserRole(user.id, 2);
      success(
        `نقش ${user.first_name} ${user.last_name} به کاربر عادی تغییر یافت.`,
      );
      await loadManagers();
      onDataChanged();
    } catch (err) {
      toastError(err instanceof Error ? err.message : "خطا در تغییر نقش ادمین");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-[#FDFCFA] rounded-[22px] border border-[#ECE8DF] p-5 sm:p-6 shadow-[0_2px_12px_rgba(30,24,16,0.03)] flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-[#23201B]">
            ساختار دسترسی و مدیریت مدیران
          </h2>
          <p className="text-xs text-[#7C766B] mt-1">
            سطوح دسترسی سیستم: کد ۰ (سوپر ادمین)، کد ۱ (ادمین)، کد ۲ (کاربر عادی).
            {isSuperAdmin
              ? " به عنوان سوپر ادمین می‌توانید کاربران عادی را به ادمین ارتقا دهید."
              : " فقط سوپر ادمین امکان ارتقا یا تغییر نقش مدیران را دارد."}
          </p>
        </div>

        {isSuperAdmin && (
          <button
            type="button"
            onClick={() => setPromoteOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-[#B48E50] hover:bg-[#9D7A41] text-white shadow-sm transition-colors"
          >
            <UserPlus className="w-4 h-4" />
            <span>ارتقای کاربر به ادمین</span>
          </button>
        )}
      </div>

      {/* Super Admins Section */}
      <div className="bg-[#FDFCFA] rounded-[22px] border border-[#ECE8DF] p-5 sm:p-6 shadow-[0_2px_12px_rgba(30,24,16,0.03)]">
        <div className="flex items-center gap-2 mb-4">
          <Crown className="w-4 h-4 text-[#B48E50]" />
          <h3 className="text-sm font-bold text-[#23201B]">
            سوپر ادمین‌ها (نقش ۰)
          </h3>
        </div>

        {loading ? (
          <div className="h-16 rounded-2xl bg-[#F3F0E9] animate-pulse" />
        ) : superAdmins.length === 0 ? (
          <p className="text-xs text-[#8C857A]">موردی ثبت نشده است.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {superAdmins.map((u) => (
              <div
                key={u.id}
                className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-[#FBF8F1] border border-[#EDE3CE]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#F2E3C4] text-[#8A6526] font-bold text-sm flex items-center justify-center shrink-0">
                    {getInitials(u.first_name, u.last_name, u.email)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#23201B] truncate">
                      {`${u.first_name} ${u.last_name}`.trim()}
                      {currentUserId === u.id && (
                        <span className="mr-1.5 text-[11px] font-medium text-[#9A6F26]">
                          (شما)
                        </span>
                      )}
                    </p>
                    <p className="text-xs text-[#7C766B] truncate" dir="ltr">
                      {u.email}
                    </p>
                  </div>
                </div>
                <RoleBadge role={0} />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Admins Section */}
      <div className="bg-[#FDFCFA] rounded-[22px] border border-[#ECE8DF] p-5 sm:p-6 shadow-[0_2px_12px_rgba(30,24,16,0.03)]">
        <div className="flex items-center gap-2 mb-4">
          <ShieldCheck className="w-4 h-4 text-[#1D91CC]" />
          <h3 className="text-sm font-bold text-[#23201B]">ادمین‌ها (نقش ۱)</h3>
        </div>

        {loading ? (
          <div className="h-16 rounded-2xl bg-[#F3F0E9] animate-pulse" />
        ) : admins.length === 0 ? (
          <div className="py-10 text-center text-xs text-[#8C857A]">
            هنوز ادمینی اضافه نشده است.
          </div>
        ) : (
          <div className="space-y-2.5">
            {admins.map((u) => (
              <div
                key={u.id}
                className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-[#F8F6F1]/80 border border-[#EFECE4]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#E3F2FA] text-[#1774A3] font-bold text-sm flex items-center justify-center shrink-0">
                    {getInitials(u.first_name, u.last_name, u.email)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#23201B] truncate">
                      {`${u.first_name} ${u.last_name}`.trim()}
                    </p>
                    <p className="text-xs text-[#7C766B] truncate" dir="ltr">
                      {u.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <RoleBadge role={1} />
                  <StatusBadge isActive={u.is_active} />
                  <span className="hidden sm:inline text-xs text-[#8C857A]">
                    عضویت: {formatFaDate(u.date_joined)}
                  </span>
                  {isSuperAdmin && (
                    <button
                      type="button"
                      disabled={busyId === u.id}
                      onClick={() => handleDemote(u)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white border border-[#E2DDD2] hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 text-[#5F5B53] transition-colors disabled:opacity-50"
                    >
                      <ArrowDownCircle className="w-3.5 h-3.5" />
                      <span>تغییر به کاربر</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Promote User Modal */}
      {promoteOpen && isSuperAdmin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[2px] p-4">
          <div className="bg-[#FDFCFA] rounded-[24px] border border-[#ECE8DF] shadow-2xl max-w-lg w-full max-h-[82vh] flex flex-col overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#EFECE4]">
              <h3 className="text-base font-bold text-[#23201B]">
                انتخاب کاربر برای ارتقا به ادمین
              </h3>
              <button
                type="button"
                onClick={() => setPromoteOpen(false)}
                className="p-1.5 rounded-lg text-[#7C766B] hover:bg-[#F3F0E9]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4 overflow-y-auto">
              <div className="relative">
                <Search className="w-4 h-4 text-[#8C857A] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={candidateSearch}
                  onChange={(e) => setCandidateSearch(e.target.value)}
                  placeholder="جستجوی کاربر عادی با نام، ایمیل یا موبایل..."
                  className="w-full h-11 pr-10 pl-4 rounded-xl bg-[#F8F6F1] border border-[#E7E2D8] text-sm text-[#23201B] focus:outline-none focus:border-[#B48E50] focus:bg-white"
                />
              </div>

              {candidatesLoading ? (
                <div className="py-10 text-center text-xs text-[#8C857A]">
                  در حال جستجو...
                </div>
              ) : candidates.length === 0 ? (
                <div className="py-10 text-center text-xs text-[#8C857A]">
                  کاربر عادی با این مشخصات پیدا نشد.
                </div>
              ) : (
                <div className="space-y-2">
                  {candidates.map((c) => (
                    <div
                      key={c.id}
                      className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-[#F8F6F1] border border-[#ECE8DF]"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#23201B] truncate">
                          {`${c.first_name} ${c.last_name}`.trim() ||
                            "کاربر بیلیتیکو"}
                        </p>
                        <p className="text-xs text-[#7C766B] truncate" dir="ltr">
                          {c.email}
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={busyId === c.id}
                        onClick={() => handlePromote(c)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-[#B48E50] hover:bg-[#9D7A41] text-white shrink-0 disabled:opacity-50"
                      >
                        <ArrowUpCircle className="w-3.5 h-3.5" />
                        <span>ارتقا به ادمین</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
