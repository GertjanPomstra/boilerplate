import { useState } from "react";
import { auth } from "@/firebase/config";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { errorType } from "@/firebase";
import { toast } from "@/components/ui/use-toast";
import { useTranslations } from "@/i18n";

export const useEmailPasswordRegistration = () => {
  const { t } = useTranslations();
  const [errorEmailPasswordRegistration, setErrorEmailPasswordRegistration] =
    useState<string | undefined>();
  const [isPendingEmailPasswordRegistration, setIsPendingEmailRegistration] =
    useState(false);

  const emailPasswordRegistration = async (email: string, password: string) => {
    setErrorEmailPasswordRegistration(undefined);
    setIsPendingEmailRegistration(true);

    try {
      const res = await createUserWithEmailAndPassword(auth, email, password);
      if (!res.user) {
        return;
      }

      console.log("User registered successfully with email/password");

      toast({
        title: t("register.success"),
        description: t("register.accountCreatedSuccessfully"),
      });
    } catch (err) {
      const error = err as errorType;
      const errorMessage =
        "Email/Password registration error: " + error.message;
      setErrorEmailPasswordRegistration(errorMessage);
      console.error(errorMessage);

      const description =
        error.message === "Firebase: Error (auth/email-already-in-use)."
          ? t("register.userAlreadyExists")
          : error.message === "Firebase: Error (auth/invalid-email)."
          ? t("register.invalidEmail")
          : error.message === "Firebase: Error (auth/weak-password)."
          ? t("register.passwordTooWeak")
          : t("register.unknownError") + " " + error.message;

      toast({
        title: t("register.failed"),
        description: description,
        variant: "destructive",
      });
      // Don't sign out on error as it may cause state conflicts
    } finally {
      setIsPendingEmailRegistration(false);
    }
  };

  return {
    emailPasswordRegistration,
    errorEmailPasswordRegistration,
    isPendingEmailPasswordRegistration,
  };
};
