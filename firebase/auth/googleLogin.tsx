import { useState } from "react";
import { auth } from "@/firebase/config";
import {
  GoogleAuthProvider,
  signInWithPopup,
  browserSessionPersistence,
  setPersistence,
} from "firebase/auth";
import { errorType } from "@/firebase";

const provider = new GoogleAuthProvider();

export const useGoogleLogin = () => {
  const [errorGoogleLogin, setErrorGoogleLogin] = useState<
    string | undefined
  >();
  const [isPendingGoogleLogin, setIsPendingGoogleLogin] = useState(false);

  const googleLogin = async () => {
    setErrorGoogleLogin(undefined);
    setIsPendingGoogleLogin(true);

    try {
      await setPersistence(auth, browserSessionPersistence);
      const userCred = await signInWithPopup(auth, provider);
      if (!userCred.user) {
        // Credential has no user
        setErrorGoogleLogin("No user found on login");
        return;
      }

      console.log("User signed in successfully with google");
    } catch (err) {
      const error = err as errorType;
      setErrorGoogleLogin("Google login error: " + error.message);
      // Don't sign out on error as it may cause state conflicts
    } finally {
      setIsPendingGoogleLogin(false);
    }
  };

  return {
    googleLogin,
    errorGoogleLogin,
    isPendingGoogleLogin,
  };
};
