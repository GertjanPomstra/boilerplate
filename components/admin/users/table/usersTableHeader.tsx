import { TableHead, TableHeaderCell, TableRow } from "@/components/ui/table";
import { useTranslations } from "@/i18n";
import { FC } from "react";

export const UsersTableHeader: FC = () => {
  const { t } = useTranslations();
  return (
    <TableHead>
      <TableRow>
        <TableHeaderCell>{t("users.email")}</TableHeaderCell>
        <TableHeaderCell>{t("users.displayName")}</TableHeaderCell>
        <TableHeaderCell>{t("users.role")}</TableHeaderCell>
        <TableHeaderCell>{t("users.actions")}</TableHeaderCell>
      </TableRow>
    </TableHead>
  );
};
