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
  formatFaNumber,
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
      <div className="bg-white rounded-[22px] border border-[#E3ECF2] p-5 sm:p-6 shadow-[0_2px_12px_rgba(12,58,82,0.03)] flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-neutral-gray9">
            ساختار دسترسی و مدیریت مدیران
          </h2>
          <p className="text-xs text-neutral-gray6 mt-1">
            {isSuperAdmin
              ? "به عنوان سوپر ادمین می‌توانید کاربران عادی را به ادمین ارتقا دهید یا دسترسی ادمین‌ها را مدیریت کنید."
              : "فقط سوپر ادمین امکان ارتقا یا تغییر نقش مدیران را دارد."}
          </p>
        </div>

        {isSuperAdmin && (
          <button
            type="button"
            onClick={() => setPromoteOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-primary-blue hover:bg-primary-shade1 text-white shadow-[0_4px_14px_rgba(29,145,204,0.25)] transition-colors"
          >
            <UserPlus className="w-4 h-4" />
            <span>ارتقای کاربر به ادمین</span>
          </button>
        )}
      </div>

      {/* Super Admins Section */}
      <div className="bg-white rounded-[22px] border border-[#E3ECF2] p-5 sm:p-6 shadow-[0_2px_12px_rgba(12,58,82,0.03)]">
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <Crown className="w-4 h-4 text-indigo-600" />
            <h3 className="text-sm font-bold text-neutral-gray9">
              سوپر ادمین‌ها
            </h3>
          </div>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700">
            {formatFaNumber(superAdmins.length)} نفر
          </span>
        </div>

        {loading ? (
          <div className="h-16 rounded-2xl bg-[#EEF4F8] animate-pulse" />
        ) : superAdmins.length === 0 ? (
          <p className="text-xs text-neutral-gray6">موردی ثبت نشده است.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {superAdmins.map((u) => (
              <div
                key={u.id}
                className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-[#F6F8FF] border border-indigo-100"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 font-bold text-sm flex items-center justify-center shrink-0">
                    {getInitials(u.first_name, u.last_name, u.email)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-neutral-gray9 truncate">
                      {`${u.first_name} ${u.last_name}`.trim()}
                      {currentUserId === u.id && (
                        <span className="mr-1.5 text-[11px] font-semibold text-primary-blue">
                          (شما)
                        </span>
                      )}
                    </p>
                    <p className="text-xs text-neutral-gray6 truncate" dir="ltr">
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
      <div className="bg-white rounded-[22px] border border-[#E3ECF2] p-5 sm:p-6 shadow-[0_2px_12px_rgba(12,58,82,0.03)]">
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-primary-blue" />
            <h3 className="text-sm font-bold text-neutral-gray9">ادمین‌ها</h3>
          </div>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary-tint1 text-primary-shade1">
            {formatFaNumber(admins.length)} نفر
          </span>
        </div>

        {loading ? (
          <div className="h-16 rounded-2xl bg-[#EEF4F8] animate-pulse" />
        ) : admins.length === 0 ? (
          <div className="py-10 text-center text-xs text-neutral-gray6">
            هنوز ادمینی اضافه نشده است.
          </div>
        ) : (
          <div className="space-y-2.5">
            {admins.map((u) => (
              <div
                key={u.id}
                className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-[#F7FAFC] border border-[#E7EFF5]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-primary-tint1 text-primary-shade1 font-bold text-sm flex items-center justify-center shrink-0">
                    {getInitials(u.first_name, u.last_name, u.email)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-neutral-gray9 truncate">
                      {`${u.first_name} ${u.last_name}`.trim()}
                    </p>
                    <p className="text-xs text-neutral-gray6 truncate" dir="ltr">
                      {u.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <RoleBadge role={1} />
                  <StatusBadge isActive={u.is_active} />
                  <span className="hidden sm:inline text-xs text-neutral-gray6">
                    عضویت: {formatFaDate(u.date_joined)}
                  </span>
                  {isSuperAdmin && (
                    <button
                      type="button"
                      disabled={busyId === u.id}
                      onClick={() => handleDemote(u)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white border border-[#DCE7EE] hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 text-neutral-gray7 transition-colors disabled:opacity-50"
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
          <div className="bg-white rounded-[24px] border border-[#E3ECF2] shadow-2xl max-w-lg w-full max-h-[82vh] flex flex-col overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E7EFF5]">
              <h3 className="text-base font-bold text-neutral-gray9">
                انتخاب کاربر برای ارتقا به ادمین
              </h3>
              <button
                type="button"
                onClick={() => setPromoteOpen(false)}
                className="p-1.5 rounded-lg text-neutral-gray6 hover:bg-[#F1F6FA]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4 overflow-y-auto">
              <div className="relative">
                <Search className="w-4 h-4 text-neutral-gray5 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={candidateSearch}
                  onChange={(e) => setCandidateSearch(e.target.value)}
                  placeholder="جستجوی کاربر عادی با نام، ایمیل یا موبایل..."
                  className="w-full h-11 pr-10 pl-4 rounded-xl bg-[#F5F9FC] border border-[#DCE7EE] text-sm text-neutral-gray9 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-primary-blue/15 focus:bg-white"
                />
              </div>

              {candidatesLoading ? (
                <div className="py-10 text-center text-xs text-neutral-gray6">
                  در حال جستجو...
                </div>
              ) : candidates.length === 0 ? (
                <div className="py-10 text-center text-xs text-neutral-gray6">
                  کاربر عادی با این مشخصات پیدا نشد.
                </div>
              ) : (
                <div className="space-y-2">
                  {candidates.map((c) => (
                    <div
                      key={c.id}
                      className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-[#F5F9FC] border border-[#E3ECF2]"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-neutral-gray9 truncate">
                          {`${c.first_name} ${c.last_name}`.trim() ||
                            "کاربر بیلیتیکو"}
                        </p>
                        <p className="text-xs text-neutral-gray6 truncate" dir="ltr">
                          {c.email}
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={busyId === c.id}
                        onClick={() => handlePromote(c)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-primary-blue hover:bg-primary-shade1 text-white shrink-0 disabled:opacity-50"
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
