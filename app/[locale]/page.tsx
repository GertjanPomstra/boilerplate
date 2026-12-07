// app/[locale]/page.tsx
"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useAuthContext } from "@/context/auth-context";
import { useTranslations } from "@/i18n";

export default function Home() {
  const { user } = useAuthContext();
  const { t, locale } = useTranslations();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center">
      <Card className="w-full max-w-3xl p-10 space-y-8 bg-white rounded-lg shadow-lg dark:bg-gray-900">
        <CardHeader>
          <CardTitle className="text-center text-3xl font-bold text-brand-primary">
            Boilerplate
          </CardTitle>
          <CardDescription className="text-center text-lg mt-2">
            {t("home.projectSummary")}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-4">
          {user ? (
            <>
              <p className="text-lg text-center">
                {t("home.welcomeBack")},{" "}
                <span className="font-semibold">
                  {user.displayName ?? user.email?.split("@")[0]}
                </span>
                !
              </p>
              <Link href={`/${locale}/dashboard`}>
                <Button>{t("navigation.dashboard")}</Button>
              </Link>
            </>
          ) : (
            <>
              <p className="text-lg text-center">{t("home.getStartedPrompt")}</p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link href={`/${locale}/auth/signin`}>
                  <Button>{t("actions.signIn")}</Button>
                </Link>
                <Link href={`/${locale}/auth/register`}>
                  <Button variant="outline">{t("actions.register")}</Button>
                </Link>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </main>
  );
}
