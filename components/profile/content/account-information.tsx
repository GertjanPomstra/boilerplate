import { AccountInformationProps } from "@/components/profile";
import { useTranslations } from "@/i18n";
import { FC } from "react";

export const AccountInformation: FC<AccountInformationProps> = (props) => {
  const { role, accountCreated, lastSignin } = props;
  const { t } = useTranslations();

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold">{t("user.accountInformation")}</h3>
      <div className="space-y-4">
        <div>
          <p className="font-medium">{t("user.userRole")}</p>
          <p className="text-sm text-gray-500">{role}</p>
        </div>

        <div>
          <p className="font-medium">{t("user.accountCreated")}</p>
          <p className="text-sm text-gray-500">{accountCreated}</p>
        </div>

        <div>
          <p className="font-medium">{t("user.lastSignIn")}</p>
          <p className="text-sm text-gray-500">{lastSignin}</p>
        </div>
      </div>
    </div>
  );
};
