"use client";

import { useState } from "react";
import { useTranslations } from "@/i18n";
import { Card } from "@/components/ui/card";
import { Table, TableRow, TableBody, TableCell } from "@/components/ui/table";
import { Spinner } from "@/components/ui/spinner";
import {
  useUsers,
  useUpdateUserRole,
  User,
  useSearchFilter,
} from "@/lib/hooks";
import { Role } from "@/firebase";
import { useAuthContext } from "@/context/auth-context";
import { allowedRoles } from "@/components/users/role-select";
import { Label } from "@/components/ui/label";
import { UsersHeader } from "@/components/admin/users/usersHeader";
import { UsersTableRow } from "@/components/admin/users/table/usersTableRow";
import { UsersTableHeader } from "@/components/admin/users/table/usersTableHeader";
import { SearchBar } from "@/components/ui/searchBar";

export default function UsersAdminPage() {
  const { isAdmin } = useAuthContext();
  const { t } = useTranslations();
  const [editRow, setEditRow] = useState<string | null>(null);
  const [roleEdits, setRoleEdits] = useState<Record<string, string>>({});

  const { data, error, isLoading } = useUsers(isAdmin);
  const users = data ?? [];

  const updateUserRole = useUpdateUserRole();

  const handleEdit = (uid: string | null) => {
    setEditRow(uid);
    if (uid)
      setRoleEdits((prev) => ({
        ...prev,
        [uid]: users.find((u) => u.uid === uid)?.role || "user",
      }));
  };

  const handleRoleChange = (uid: string, newRole: string) => {
    setRoleEdits((prev) => ({ ...prev, [uid]: newRole }));
  };

  const handleSave = (uid: string) => {
    const newRole = roleEdits[uid];
    if (!newRole || !allowedRoles.includes(newRole)) return;

    const userIdentifier = users.find((u) => u.uid === uid)?.email || uid;

    updateUserRole.mutate(
      { uid, role: newRole as Role },
      {
        successMessage: t("admin.users.roleUpdated", {
          user: userIdentifier,
          role: newRole,
        }),
        onSuccess: () => setEditRow(null),
      }
    );
  };

  const { query, setQuery, filteredItems } = useSearchFilter(
    users,
    (user: User) => [user.email, user.displayName],
    { caseInsensitive: true }
  );

  const usersTableEmptyMessage =
    query.trim().length > 0 ? t("admin.search.noResults") : t("users.noUsers");

  return (
    <div className="w-full">
      <Card className="w-full p-6 shadow-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 rounded">
        <UsersHeader />

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-6">
            <Spinner size={32} className="mb-2" />
            <Label className="text-gray-500">{t("users.loadingUsers")}</Label>
          </div>
        ) : error ? (
          <div className="text-center text-red-500 py-6">
            {error instanceof Error ? error.message : String(error)}
          </div>
        ) : (
          <>
            <SearchBar
              placeholder={t("admin.search.userPlaceholder")}
              value={query}
              onValueChange={setQuery}
            />
            <div className="overflow-x-auto rounded-lg">
              <Table>
                <UsersTableHeader />
                <TableBody>
                  {filteredItems.length > 0 ? (
                    filteredItems.map((u: User) => (
                      <UsersTableRow
                        key={u.uid}
                        user={u}
                        editRow={editRow}
                        roleEdit={roleEdits[u.uid]}
                        handleRoleChange={handleRoleChange}
                        handleSave={handleSave}
                        handleEdit={handleEdit}
                      />
                    ))
                  ) : (
                    <TableRow>
                      <TableCell
                        colSpan={4}
                        className="text-center py-8 text-gray-500"
                      >
                        {usersTableEmptyMessage}
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </>
        )}
      </Card>
    </div>
  );
}
