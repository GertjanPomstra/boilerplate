declare module "@/firebase" {
  export type Role = "admin" | "user";

  export type errorType = Error & {
    status: number;
    details?: Record<string, any>;
  };

  export const useEmailPasswordLogin: () => {
    emailPasswordLogin: (email: string, password: string) => Promise<void>;
    errorEmailPasswordLogin: string | undefined;
    isPendingEmailPasswordLogin: boolean;
  };
  export const useEmailPasswordRegistration: () => {
    emailPasswordRegistration: (
      email: string,
      password: string
    ) => Promise<void>;
    errorEmailPasswordRegistration: string | undefined;
    isPendingEmailPasswordRegistration: boolean;
  };
  export const useEmailVerification: () => {
    isEmailVerificationSent: boolean;
    isEmailVerificationPending: boolean;
    errorVerificationLink: string | undefined;
    sendEmailVerificationLink: () => Promise<void>;
  };
  export const useGoogleLogin: () => {
    googleLogin: () => Promise<void>;
    errorGoogleLogin: string | undefined;
    isPendingGoogleLogin: boolean;
  };
  export const useLogout: () => { logout: () => Promise<boolean> };
}
