import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { useAuthContext } from "@/context/auth-context";
import { useLogout } from "@/firebase/auth/logout";
import { useTranslations } from "@/i18n";
import { Mail, User, LogOut, Shield, Settings } from "lucide-react";
import { FC } from "react";
import { ThemeButton } from "./theme-button";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface AvatarContentProps {
  closeMenu: () => void;
}

export const AvatarContent: FC<AvatarContentProps> = ({ closeMenu }) => {
  const { user, role, isAdmin } = useAuthContext();
  const { logout } = useLogout();
  const { toast } = useToast();
  const { t, locale } = useTranslations();
  const router = useRouter();

  const handleLogout = async () => {
    closeMenu(); // Close the menu immediately when logging out
    const result = await logout();
    if (result) {
      router.push("/");
    }
  };

  if (!user) return;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="font-medium text-xl">{t("user.account")}</div>
        <ThemeButton />
      </div>
      {user?.displayName && (
        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 truncate">
          <User className="h-4 w-4 mr-1 inline-block" />
          {user.displayName}
        </div>
      )}
      <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 truncate">
        <Mail className="h-4 w-4 mr-1 inline-block" />
        {user.email}
      </div>
      {role && (
        <div className="flex items-center gap-2 text-xs text-brand-secondary dark:text-brand-secondary-300 font-semibold mt-1">
          <Shield className="h-4 w-4 mr-1 inline-block" />
          {t("user.role")}: {t(`roles.${role}`)}
        </div>
      )}
      <div className="border-t pt-3 space-y-2">
        <Button
          className="w-full"
          variant="secondary"
          type="button"
          onClick={() => {
            window.navigator.clipboard.writeText(`${user.email}`);
            toast({
              title: t("header.avatar.emailCopied"),
              description: `${user.email}`,
            });
          }}
        >
          <Mail className="mr-2 h-4 w-4" />
          {t("actions.copyEmail")}
        </Button>

        {isAdmin && (
          <Button className="w-full" variant="outline" type="button" asChild>
            <Link href={`/${locale}/admin`} onClick={closeMenu}>
              <Settings className="mr-2 h-4 w-4" />
              {t("admin.dashboard.title")}
            </Link>
          </Button>
        )}

        <Button className="w-full" variant="outline" type="button" asChild>
          <Link href={`/${locale}/profile`} onClick={closeMenu}>
            <User className="mr-2 h-4 w-4" />
            {t("header.avatar.profileSettings")}
          </Link>
        </Button>

        <Button
          className="w-full whitespace-nowrap"
          variant="destructive"
          type="button"
          onClick={handleLogout}
        >
          <LogOut className="mr-2 h-4 w-4" />
          {t("actions.signOut")}
        </Button>
      </div>
    </div>
  );
};
