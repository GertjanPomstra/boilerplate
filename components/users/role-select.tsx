import { RoleSelectProps } from "@/components/users/role-select";
import { useTranslations } from "@/i18n";
import { FC } from "react";

export const allowedRoles = ["admin", "user"];

export const RoleSelect: FC<RoleSelectProps> = (props) => {
  const { value, onChange } = props;

  const { t } = useTranslations();

  return (
    <select
      value={value}
      onChange={onChange}
      className="min-w-29.5 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      {allowedRoles.map((r) => (
        <option value={r} key={r}>
          {t(`roles.${r}`)}
        </option>
      ))}
    </select>
  );
};
