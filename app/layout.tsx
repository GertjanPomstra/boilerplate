// app/layout.tsx
import { Theme, ThemeProvider } from "@/context/theme-context";
import { AuthContextProvider } from "@/context/auth-context";
import { Toaster } from "@/components/ui/toaster";
import { SiteHeader } from "@/components/header/site-header";
import "./globals.css";
import { QueryProvider } from "@/components/providers/query-client-provider";
import { Metadata } from "next";
import { TooltipProvider } from "@/components/ui/tooltip";
import { getCookieServerSide } from "@/lib/cookies/server";
import { COOKIE } from "@/lib/cookies/names";

export const metadata: Metadata = {
  title: "Boilerplate",
  description: "Next.js and Firebase boilerplate",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const theme = (await getCookieServerSide<Theme>(COOKIE.THEME)) as Theme;
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        <Toaster />
        <QueryProvider>
          <ThemeProvider initialTheme={theme}>
            <AuthContextProvider>
              <TooltipProvider>
                <SiteHeader />
                <div className="grow">{children}</div>
              </TooltipProvider>
            </AuthContextProvider>
          </ThemeProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
