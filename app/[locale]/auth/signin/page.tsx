// app/[locale]/auth/signin/page.tsx
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useTranslations } from "@/i18n";
import { SigninForm } from "@/components/auth/signin/email-password-signin/signin-form";
import { GoogleSignin } from "@/components/auth/signin/social-signin/google-signin";

import { useAuthContext } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function LoginPage() {
  const { t } = useTranslations();
  const { user, loading } = useAuthContext();
  const router = useRouter();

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
              {t("authentication.signin.title")}
            </CardTitle>
            <CardDescription className="text-center">
              {t("authentication.signin.description")}
            </CardDescription>
          </CardHeader>

          <CardContent className="flex flex-col gap-4">
            <GoogleSignin />
            <SigninForm />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
