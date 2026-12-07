"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useAuthContext } from "@/context/auth-context";
import { useTranslations } from "@/i18n";
import { LogoButton } from "./header-buttons/logo-button";
import { DesktopNavigation } from "./navigations/desktop-navigation";
import { MobileNavigation } from "./navigations/mobile-navigation";
import { LanguageSelect } from "./language-select/language-select";
import { AvatarMenu } from "./avatar/avatar-menu";

export function SiteHeader() {
  const { user } = useAuthContext();
  const { t, locale } = useTranslations();

  return (
    <header className="fixed top-0 z-40 w-full border-b border-b-zinc-200 bg-white dark:border-b-zinc-700 dark:bg-zinc-900 shadow-sm">
      <div className="container flex h-16 items-center">
        {/* Left: Logo + Navigation */}
        <div className="flex items-center h-full gap-1">
          <LogoButton />
          {/* Desktop navigation - only show on md+ screens */}
          <div className="hidden lg:block h-full">
            <DesktopNavigation />
          </div>
        </div>

        {/* Spacer to push the right side elements to the right */}
        <div className="grow"></div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 md:gap-4">
          {/* Mobile navigation - only show on mobile */}
          <div className="block lg:hidden">
            <MobileNavigation />
          </div>

          <LanguageSelect />

          {user ? (
            <AvatarMenu />
          ) : (
            <div className="flex items-center gap-2">
              <Link href={`/${locale}/auth/signin`}>
                <Button size="sm">{t("actions.signIn")}</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
