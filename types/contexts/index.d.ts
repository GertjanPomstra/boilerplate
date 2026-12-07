declare module "@/context/auth-context" {
  import { FC, ReactNode } from "react";
  import { User } from "firebase/auth";
  import { Role } from "../auth";

  export interface AuthContextType {
    user: User | undefined;
    role: Role | undefined;
    isAdmin: boolean;
    loading: boolean;
  }

  export interface AuthContextProviderProps {
    children: React.ReactNode;
  }

  export const AuthContext: React.Context<AuthContextType>;
  export const useAuthContext: () => AuthContextType;
  export const AuthContextProvider: FC<{ children: ReactNode }>;
}

declare module "@/context/theme-context" {
  export type Theme = "dark" | "light" | "system";

  export interface ThemeContextType {
    theme: Theme;
    setTheme: (theme: Theme) => void;
  }

  export const ThemeContext = Context<ThemeContextType | undefined>;
  export const ThemeProvider: React.FC<{
    children: React.ReactNode;
    initialTheme?: Theme;
  }>;
  export const useTheme: () => ThemeContextType;
}
