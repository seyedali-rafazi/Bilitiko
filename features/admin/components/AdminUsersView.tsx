"use client";

import { useAdminUsers } from "../hooks/useAdminUsers";
import AdminUsersToolbar from "./AdminUsersToolbar";
import AdminUsersTable from "./AdminUsersTable";
import RoleChangeModal from "./RoleChangeModal";
import UserDetailModal from "./UserDetailModal";

interface AdminUsersViewProps {
  currentUserId?: string;
  isSuperAdmin: boolean;
  onDataChanged: () => void;
}

export default function AdminUsersView({
  currentUserId,
  isSuperAdmin,
  onDataChanged,
}: AdminUsersViewProps) {
  const {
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
  } = useAdminUsers(onDataChanged);

  return (
    <div className="space-y-5">
      <AdminUsersToolbar
        searchInput={searchInput}
        onSearchChange={setSearchInput}
        total={total}
        loading={loading}
        onRefresh={loadUsers}
        roleFilter={roleFilter}
        onRoleFilterChange={handleRoleFilterChange}
        statusFilter={statusFilter}
        onStatusFilterChange={handleStatusFilterChange}
      />

      <AdminUsersTable
        users={users}
        loading={loading}
        page={page}
        totalPages={totalPages}
        currentUserId={currentUserId}
        isSuperAdmin={isSuperAdmin}
        busyUserId={busyUserId}
        onPageChange={setPage}
        onOpenDetail={handleOpenDetail}
        onSelectRoleTarget={setRoleTarget}
        onToggleStatus={handleToggleStatus}
      />

      <RoleChangeModal
        target={roleTarget}
        busy={Boolean(roleTarget && busyUserId === roleTarget.user.id)}
        onClose={() => setRoleTarget(null)}
        onConfirm={handleConfirmRoleChange}
      />

      <UserDetailModal
        open={detailOpen}
        loading={detailLoading}
        data={detailData}
        onClose={() => setDetailOpen(false)}
      />
    </div>
  );
}
