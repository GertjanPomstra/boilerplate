"use client";

import { createContext, useContext, useEffect, useState, FC } from "react";
import { onAuthStateChanged, User } from "firebase/auth";
import { doc, onSnapshot, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db } from "@/firebase/config";
import { Spinner } from "@/components/ui/spinner";
import {
  AuthContextType,
  AuthContextProviderProps,
} from "@/context/auth-context";
import { Role } from "@/firebase";

export const AuthContext = createContext<AuthContextType>({
  user: undefined,
  role: undefined,
  isAdmin: false,
  loading: true,
});

export const useAuthContext = () => useContext(AuthContext);

export const AuthContextProvider: FC<AuthContextProviderProps> = (props) => {
  const { children } = props;
  const [user, setUser] = useState<User | undefined>();
  const [role, setRole] = useState<Role | undefined>();
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let unsubscribeProfile: (() => void) | undefined;

    const unsubscribeAuth = onAuthStateChanged(auth, (authUser) => {
      unsubscribeProfile?.();
      setUser(authUser ?? undefined);

      if (!authUser) {
        setRole(undefined);
        setLoading(false);
        return;
      }

      // The role lives in the Firestore profile: users/{uid}
      unsubscribeProfile = onSnapshot(
        doc(db, "users", authUser.uid),
        (snapshot) => {
          if (!snapshot.exists()) {
            // First sign in: create the profile. The snapshot fires again afterwards.
            setDoc(snapshot.ref, {
              email: authUser.email,
              displayName: authUser.displayName,
              role: "user",
              createdAt: serverTimestamp(),
            });
            return;
          }
          setRole(snapshot.data().role === "admin" ? "admin" : "user");
          setLoading(false);
        },
        (error) => {
          console.error("Failed to read user profile:", error);
          setLoading(false);
        }
      );
    });

    return () => {
      unsubscribeProfile?.();
      unsubscribeAuth();
    };
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, role, isAdmin: role === "admin", loading }}
    >
      {loading ? (
        <div className="loading-container">
          <Spinner size={64} />
        </div>
      ) : (
        children
      )}
    </AuthContext.Provider>
  );
};
