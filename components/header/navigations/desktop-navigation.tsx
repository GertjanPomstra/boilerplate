import { useTranslations } from "@/i18n";
import Link from "next/link";
import { FC } from "react";
import { useAuthContext } from "@/context/auth-context";

// NOTE: keep this list in sync with route availability in /app/[locale]/
const NAVIGATION_LINKS = ["dashboard"];

export const DesktopNavigation: FC = () => {
  const { t, locale } = useTranslations();
  const { user } = useAuthContext();
  if (!user) return null;
  return (
    <nav className="flex items-center h-full space-x-1">
      {NAVIGATION_LINKS.map((link) => (
        <Link
          key={link}
          href={`/${locale}/${link}`}
          className="px-3 py-2 text-sm font-medium rounded-md hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap"
        >
          {t(`navigation.${link}`)}
        </Link>
      ))}
    </nav>
  );
};
