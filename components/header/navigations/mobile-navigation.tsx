import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTranslations } from "@/i18n";
import { LayoutDashboard, Menu } from "lucide-react";
import Link from "next/link";
import { FC } from "react";
import { useAuthContext } from "@/context/auth-context";

// NOTE: keep this list in sync with route availability in /app/[locale]/
const NAVIGATION_LINKS = [{ link: "dashboard", Icon: LayoutDashboard }];

export const MobileNavigation: FC = () => {
  const { t, locale } = useTranslations();
  const { user } = useAuthContext();

  if (!user) return null;

  return (
    <div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="icon">
            <Menu className="h-5 w-5" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56 -mr-2 mt-25.5">
          <DropdownMenuLabel>{t("navigation.title")}</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {NAVIGATION_LINKS.map(({ link, Icon }) => (
            <DropdownMenuItem key={link} asChild>
              <Link href={`/${locale}/${link}`} className="flex items-center">
                <Icon className="mr-2 h-4 w-4" />
                {t(`navigation.${link}`)}
              </Link>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};
