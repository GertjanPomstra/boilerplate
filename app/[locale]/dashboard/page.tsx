// app/[locale]/dashboard/page.tsx
"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { useAuthContext } from "@/context/auth-context";
import { useTranslations } from "@/i18n";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function DashboardPage() {
  const { t, locale } = useTranslations();
  const { user } = useAuthContext();
  const router = useRouter();

  // Protected page: only for signed in users
  useEffect(() => {
    if (!user) router.replace(`/${locale}/auth/signin`);
  }, [user, router, locale]);

  if (!user) return null;

  return (
    <main className="container pt-24 pb-8">
      <Card className="w-full max-w-3xl p-8 bg-white rounded-lg shadow-md dark:bg-gray-800">
        <CardHeader>
          <CardTitle className="text-3xl">{t("page.dashboard.title")}</CardTitle>
          <CardDescription className="text-lg">
            {t("home.welcomeBack")},{" "}
            {user.displayName ?? user.email?.split("@")[0]}!
          </CardDescription>
        </CardHeader>
        <CardContent>{t("page.dashboard.placeholder")}</CardContent>
      </Card>
    </main>
  );
}
