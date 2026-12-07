// app/[locale]/auth/register/page.tsx
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useTranslations } from "@/i18n";
import { RegisterForm } from "@/components/auth/register/register-form";

import { useAuthContext } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Home from "@/app/page";

export default function SignupPage() {
  const { t } = useTranslations();
  const { user, loading } = useAuthContext();
  const router = useRouter();

  Home(); // Redirect unnecessary pages.

  useEffect(() => {
    if (!loading && user) {
      router.replace("/");
    }
  }, [user, loading, router]);

  if (loading) return null;
  if (user) return null;

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center">
      <div className="w-full md:w-2/3 lg:w-1/2">
        <Card className="p-6">
          <CardHeader>
            <CardTitle className="text-center">
              {t("authentication.register.title")}
            </CardTitle>
            <CardDescription className="text-center">
              {t("authentication.register.description")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RegisterForm />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
