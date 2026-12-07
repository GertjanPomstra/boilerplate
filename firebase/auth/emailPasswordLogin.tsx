import {
  browserSessionPersistence,
  setPersistence,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "@/firebase/config";
import { useState } from "react";
import { errorType } from "@/firebase";
import { toast } from "@/components/ui/use-toast";
import { useTranslations } from "@/i18n";

export const useEmailPasswordLogin = () => {
  const { t } = useTranslations();
  const [errorEmailPasswordLogin, setErrorEmailPasswordLogin] = useState<
    string | undefined
  >();
  const [isPendingEmailPasswordLogin, setIsPendingEmailPasswordLogin] =
    useState(false);

  const emailPasswordLogin = async (email: string, password: string) => {
    setErrorEmailPasswordLogin(undefined);
    setIsPendingEmailPasswordLogin(true);

    try {
      // Set session persistence to help with auth state management
      await setPersistence(auth, browserSessionPersistence);
      const userCred = await signInWithEmailAndPassword(auth, email, password);
      if (!userCred.user) {
        // Credential has no user
        setErrorEmailPasswordLogin("No user found on login");
        toast({
          title: t("authentication.signin.failed"),
          description: "No user found on login",
        });
        return;
      }

      console.log("User signed in successfully with email/password");

      toast({
        title: t("authentication.signin.success"),
        description: t("authentication.signin.youHaveBeenSignedInSuccessfully"),
      });
    } catch (err) {
      const error = err as errorType;
      const errorMessage = "Email/Password login error: " + error.message;
      setErrorEmailPasswordLogin(errorMessage);
      console.error(errorMessage);

      const description =
        error.message === "Firebase: Error (auth/invalid-credential)."
          ? t("authentication.signin.invalidEmailOrPassword")
          : error.message === "Firebase: Error (auth/too-many-requests)."
          ? t("authentication.signin.tooManyRequests")
          : t("authentication.signin.unknownError") + " " + error.message;

      toast({
        title: t("authentication.signin.failed"),
        description: description,
      });
      // Don't sign out on error as it may cause state conflicts
    } finally {
      setIsPendingEmailPasswordLogin(false);
    }
  };

  return {
    emailPasswordLogin,
    errorEmailPasswordLogin,
    isPendingEmailPasswordLogin,
  };
};
