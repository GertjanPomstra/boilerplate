// app/[locale]/profile/page.tsx
"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useAuthContext } from "@/context/auth-context";
import { useTranslations } from "@/i18n";
import { PersonalInformation, AccountInformation } from "@/components/profile";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "@/firebase/config";
import { toast } from "@/components/ui/use-toast";
import { Loader2 } from "lucide-react";

export default function ProfilePage() {
  const { role, user } = useAuthContext();
  const { t } = useTranslations();
  const [isResettingPassword, setIsResettingPassword] = useState(false);
  const [displayName, setDisplayName] = useState(user?.displayName ?? "");
  const [isEditing, setIsEditing] = useState(false);

  // Sends a password reset email, which is how users change their password.
  const handleChangePassword = async () => {
    if (!user?.email) return;

    setIsResettingPassword(true);
    try {
      await sendPasswordResetEmail(auth, user.email);
      toast({
        title: t("profile.passwordResetEmailSent"),
        description: t("profile.checkYourEmail"),
      });
    } catch (err) {
      console.error("Error sending password reset email:", err);
      toast({
        title: t("profile.error"),
        description: t("notifications.errorSendingResetEmail"),
        variant: "destructive",
      });
    } finally {
      setIsResettingPassword(false);
    }
  };

  return (
    <main className="container pt-24 pb-8 flex justify-center">
      <Card className="w-full max-w-3xl p-8 bg-white rounded-lg shadow-md dark:bg-gray-800">
        <CardHeader>
          <CardTitle className="text-center text-3xl">
            {t("profile.userProfile")}
          </CardTitle>
          <CardDescription className="text-center text-lg mt-2">
            {t("profile.manageYourAccount")}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-8">
          <PersonalInformation
            displayName={displayName}
            setDisplayName={setDisplayName}
            isEditing={isEditing}
            setIsEditing={setIsEditing}
          />

          <Separator />

          <AccountInformation
            role={role ? t(`roles.${role}`) : ""}
            accountCreated={user?.metadata.creationTime}
            lastSignin={user?.metadata.lastSignInTime}
          />
        </CardContent>

        <CardFooter className="flex justify-center pt-6">
          <Button
            variant="outline"
            onClick={handleChangePassword}
            disabled={isResettingPassword || !user?.email}
          >
            {isResettingPassword && (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            )}
            {t("profile.changePassword")}
          </Button>
        </CardFooter>
      </Card>
    </main>
  );
}
