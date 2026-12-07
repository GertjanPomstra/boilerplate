"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "@/i18n";
import { UserCog } from "lucide-react";
import { Label } from "../ui/label";

interface AdminSidebarProps {
  className?: string;
  collapsed?: boolean;
}

interface SidebarItem {
  name: string;
  href: string;
  icon: React.ReactNode;
}

export function AdminSidebar({
  className,
  collapsed = false,
}: AdminSidebarProps) {
  const pathname = usePathname();
  const { locale, t } = useTranslations();

  const sidebarItems: SidebarItem[] = [
    {
      name: t("admin.navigation.userManagement"),
      href: `/${locale}/admin/users`,
      icon: <UserCog className="h-5 w-5" />,
    },
  ];

  return (
    <aside className={cn("space-y-2", className)}>
      {sidebarItems.map((item) => {
        const isActive = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-all",
              collapsed ? "justify-center" : "gap-3",
              isActive ? "bg-primary text-primary-foreground" : "hover:bg-muted"
            )}
            title={collapsed ? item.name : undefined}
          >
            <Label className={collapsed ? "mx-auto" : ""}>{item.icon}</Label>
            {!collapsed && (
              <Label className="whitespace-nowrap">{item.name}</Label>
            )}
          </Link>
        );
      })}
    </aside>
  );
}
