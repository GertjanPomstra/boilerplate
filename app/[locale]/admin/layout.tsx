"use client";

import { useAuthContext } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { useEffect, useState, use } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AdminSidebar } from "@/components/admin/adminSidebar";
import { Button } from "@/components/ui/button";
import { useTranslations } from "@/i18n";

export default function AdminLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  const { user, loading, isAdmin } = useAuthContext();
  const router = useRouter();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { t } = useTranslations();

  useEffect(() => {
    if (!loading && (!user || !isAdmin)) {
      router.push(`/${locale}/dashboard`);
    }
  }, [loading, user, isAdmin, router, locale]);

  if (!user || !isAdmin) {
    return null; // Don't render anything while checking auth
  }

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  return (
    <div className="container pt-20 pb-8">
      <h1 className="text-3xl font-bold mb-6">{t("admin.controlPanel")}</h1>
      <div className="flex flex-col md:flex-row gap-6 relative">
        <div
          className={`transition-all duration-300 ease-in-out ${
            sidebarCollapsed ? "md:w-16" : "md:w-64"
          } shrink-0 relative`}
        >
          <div className="flex justify-end mb-2 pr-2">
            <Button
              variant="outline"
              size="sm"
              className="hidden md:flex h-10 w-10 items-center justify-center rounded-md border-2 shadow-md hover:bg-primary hover:text-primary-foreground"
              onClick={toggleSidebar}
              aria-label={
                sidebarCollapsed
                  ? t("admin.expandSidebar")
                  : t("admin.collapseSidebar")
              }
            >
              {sidebarCollapsed ? (
                <ChevronRight className="h-6 w-6" />
              ) : (
                <ChevronLeft className="h-6 w-6" />
              )}
            </Button>
          </div>
          <AdminSidebar className="w-full" collapsed={sidebarCollapsed} />
        </div>
        <main className="flex-1 justify-start border rounded-lg p-6 bg-white dark:bg-zinc-900 shadow-sm">
          {children}
        </main>
      </div>
    </div>
  );
}
