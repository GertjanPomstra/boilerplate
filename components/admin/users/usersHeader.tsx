import { CardDescription, CardTitle } from "@/components/ui/card";
import { useTranslations } from "@/i18n";
import { Separator } from "@/components/ui/separator";
import { FC } from "react";

export const UsersHeader: FC = () => {
  const { t } = useTranslations();
  return (
    <>
      <CardTitle className="text-2xl font-semibold">
        {t("admin.users.userManagement")}
      </CardTitle>
      <CardDescription>
        {t("admin.users.userManagementDescription")}
      </CardDescription>
      <Separator className="shrink-0 bg-gray-200 dark:bg-gray-700 h-px w-full my-4" />
    </>
  );
};
