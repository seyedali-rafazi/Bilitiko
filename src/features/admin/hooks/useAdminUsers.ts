"use client";

import { useCallback, useEffect, useState } from "react";
import {
  adminPanelApi,
  type AdminUser,
  type AdminUserDetailResponse,
} from "@/lib/api";
import { useToast } from "@/components/providers/ToastProvider";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";

const PAGE_SIZE = 15;

export function useAdminUsers(onDataChanged: () => void) {
  const { success, error: toastError } = useToast();

  const [users, setUsers] = useState<AdminUser[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebouncedValue(searchInput.trim(), 300);
  const [roleFilter, setRoleFilter] = useState<0 | 1 | 2 | null>(null);
  const [statusFilter, setStatusFilter] = useState<boolean | null>(null);
  const [busyUserId, setBusyUserId] = useState<string | null>(null);

  const [detailOpen, setDetailOpen] = useState(false);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailData, setDetailData] = useState<AdminUserDetailResponse | null>(
    null,
  );

  const [roleTarget, setRoleTarget] = useState<{
    user: AdminUser;
    nextRole: 1 | 2;
  } | null>(null);

  useEffect(() => {
    setPage(0);
  }, [debouncedSearch]);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    try {
      const res = await adminPanelApi.getUsers({
        search: debouncedSearch || undefined,
        role: roleFilter,
        is_active: statusFilter,
        skip: page * PAGE_SIZE,
        limit: PAGE_SIZE,
      });
      setUsers(res.results);
      setTotal(res.total);
    } catch (err) {
      toastError(
        err instanceof Error ? err.message : "خطا در دریافت لیست کاربران",
      );
    } finally {
      setLoading(false);
    }
  }, [page, roleFilter, debouncedSearch, statusFilter, toastError]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleOpenDetail = async (userId: string) => {
    setDetailOpen(true);
    setDetailLoading(true);
    setDetailData(null);
    try {
      const data = await adminPanelApi.getUserDetail(userId);
      setDetailData(data);
    } catch (err) {
      toastError(
        err instanceof Error ? err.message : "خطا در دریافت جزئیات کاربر",
      );
      setDetailOpen(false);
    } finally {
      setDetailLoading(false);
    }
  };

  const handleConfirmRoleChange = async () => {
    if (!roleTarget) return;
    const { user, nextRole } = roleTarget;
    setBusyUserId(user.id);
    try {
      await adminPanelApi.updateUserRole(user.id, nextRole);
      success(
        nextRole === 1
          ? `${user.first_name} ${user.last_name} به ادمین ارتقا یافت.`
          : `نقش ${user.first_name} ${user.last_name} به کاربر عادی تغییر یافت.`,
      );
      setRoleTarget(null);
      await loadUsers();
      onDataChanged();
    } catch (err) {
      toastError(err instanceof Error ? err.message : "خطا در تغییر نقش کاربر");
    } finally {
      setBusyUserId(null);
    }
  };

  const handleToggleStatus = async (user: AdminUser) => {
    setBusyUserId(user.id);
    try {
      const nextStatus = !user.is_active;
      await adminPanelApi.updateUserStatus(user.id, nextStatus);
      success(
        nextStatus
          ? `حساب ${user.first_name} ${user.last_name} فعال شد.`
          : `حساب ${user.first_name} ${user.last_name} غیرفعال شد.`,
      );
      await loadUsers();
      onDataChanged();
    } catch (err) {
      toastError(
        err instanceof Error ? err.message : "خطا در تغییر وضعیت حساب کاربر",
      );
    } finally {
      setBusyUserId(null);
    }
  };

  const handleRoleFilterChange = (value: 0 | 1 | 2 | null) => {
    setRoleFilter(value);
    setPage(0);
  };

  const handleStatusFilterChange = (value: boolean | null) => {
    setStatusFilter(value);
    setPage(0);
  };

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return {
    users,
    total,
    page,
    totalPages,
    setPage,
    loading,
    searchInput,
    setSearchInput,
    roleFilter,
    statusFilter,
    busyUserId,
    detailOpen,
    setDetailOpen,
    detailLoading,
    detailData,
    roleTarget,
    setRoleTarget,
    loadUsers,
    handleOpenDetail,
    handleConfirmRoleChange,
    handleToggleStatus,
    handleRoleFilterChange,
    handleStatusFilterChange,
  };
}
