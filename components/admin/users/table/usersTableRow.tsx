import { TableCell, TableRow } from "@/components/ui/table";
import { RoleSelect } from "@/components/users/role-select";
import { useTranslations } from "@/i18n";
import { Label } from "@/components/ui/label";
import { FC } from "react";
import { User } from "@/lib/hooks";
import { Button } from "@/components/ui/button";
import { Pencil, Save, X } from "lucide-react";

interface UsersTableRowProps {
  user: User;
  editRow: string | null;
  roleEdit: string;
  handleRoleChange: (uid: string, newRole: string) => void;
  handleSave: (uid: string) => void;
  handleEdit: (uid: string | null) => void;
}

export const UsersTableRow: FC<UsersTableRowProps> = (props) => {
  const { user: u, editRow, roleEdit, handleRoleChange, handleSave, handleEdit } =
    props;

  const { t } = useTranslations();
  const isEditing = editRow === u.uid;

  return (
    <TableRow className={isEditing ? "bg-blue-50 dark:bg-blue-900/30" : ""}>
      <TableCell>{u.email}</TableCell>
      <TableCell>{u.displayName || "-"}</TableCell>
      <TableCell>
        {isEditing ? (
          <RoleSelect
            value={roleEdit}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
              handleRoleChange(u.uid, e.target.value)
            }
          />
        ) : (
          <Label className="capitalize px-2 py-1 rounded bg-gray-100 dark:bg-gray-700 text-xs font-semibold">
            {t(`roles.${u.role}`)}
          </Label>
        )}
      </TableCell>
      <TableCell className="flex">
        {isEditing ? (
          <>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleSave(u.uid)}
              title={t("actions.saveChanges")}
            >
              <Save className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleEdit(null)}
              title={t("actions.cancel")}
            >
              <X className="w-4 h-4" />
            </Button>
          </>
        ) : (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleEdit(u.uid)}
            title={t("users.editUser")}
          >
            <Pencil className="w-4 h-4" />
          </Button>
        )}
      </TableCell>
    </TableRow>
  );
};
