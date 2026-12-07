import { errorType } from "@/firebase";
import { auth } from "@/firebase/config";
import { signOut } from "firebase/auth";

export const useLogout = () => {
  const logout = async () => {
    try {
      // Clear any cached credentials
      await signOut(auth);

      // Force clear auth state from localStorage/sessionStorage if needed
      // This helps prevent issues with stale auth state
      localStorage.removeItem(
        "firebase:authUser:" + auth.config.apiKey + ":[DEFAULT]"
      );
      sessionStorage.removeItem(
        "firebase:authUser:" + auth.config.apiKey + ":[DEFAULT]"
      );

      console.log("User logged out successfully");

      // Optional: You could add a small delay here to ensure state is cleared
      // before allowing new login attempts
      return true;
    } catch (err) {
      const error = err as errorType;
      console.error("Logout error:", error.message);
      return false;
    }
  };

  return { logout };
};
