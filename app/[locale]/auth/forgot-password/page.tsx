"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTranslations } from "@/i18n";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "@/firebase/config";
import { toast } from "@/components/ui/use-toast";

export default function ForgotPasswordPage() {
  const { t } = useTranslations();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | undefined>();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(undefined);
    try {
      await sendPasswordResetEmail(auth, email);
      setSent(true);
      toast({
        title: t("authentication.forgotPassword.success"),
        description: t("authentication.forgotPassword.emailSent", {
          email: email,
        }),
      });
    } catch (err: any) {
      const errorMessage = err.message || "Error sending reset email";
      setError(errorMessage);

      // Determine a more user-friendly error message based on Firebase error codes
      const description =
        err.code === "auth/user-not-found"
          ? t("authentication.forgotPassword.userNotFound")
          : err.code === "auth/invalid-email"
          ? t("authentication.forgotPassword.invalidEmail")
          : errorMessage;

      toast({
        title: t("authentication.forgotPassword.error"),
        description: description,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center">
      <div className="w-full md:w-2/3 lg:w-1/2">
        <Card className="p-6">
          <CardHeader>
            <CardTitle className="text-center">
              {t("authentication.forgotPassword.title")}
            </CardTitle>
            {!sent && (
              <CardDescription className="text-center">
                {t("authentication.forgotPassword.instructions")}
              </CardDescription>
            )}
          </CardHeader>
          <CardContent>
            {sent ? (
              <div className="text-green-600 text-center">
                {t("authentication.forgotPassword.emailSent", { email: email })}
              </div>
            ) : (
              <form className="space-y-4" onSubmit={handleSubmit}>
                <Input
                  type="email"
                  required
                  placeholder={t("form.placeholders.email")}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                />
                <Button type="submit" className="w-full" disabled={loading}>
                  {t("actions.sendResetLink")}
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
