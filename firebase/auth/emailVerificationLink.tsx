import { useState } from "react";
import { auth } from "@/firebase/config";
import { sendEmailVerification } from "firebase/auth";
import { errorType } from "@/firebase";

export const useEmailVerification = () => {
  const [isEmailVerificationSent, setIsEmailVerificationSent] = useState(false);
  const [isEmailVerificationPending, setIsEmailVerificationPending] =
    useState(false);
  const [errorVerificationLink, setErrorVerificationLink] = useState<
    string | undefined
  >();

  const sendEmailVerificationLink = async () => {
    setIsEmailVerificationPending(true);

    try {
      const user = auth.currentUser;

      if (user) {
        await sendEmailVerification(user);
        setIsEmailVerificationSent(true);
      } else {
        setErrorVerificationLink("No user is currently logged in.");
      }
    } catch (err) {
      const error = err as errorType;
      setErrorVerificationLink(
        "Error sending verification email: " + error.message
      );
    } finally {
      setIsEmailVerificationPending(false);
    }
  };

  return {
    isEmailVerificationSent,
    isEmailVerificationPending,
    errorVerificationLink,
    sendEmailVerificationLink,
  };
};
