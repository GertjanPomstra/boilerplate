"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useTranslations } from "@/i18n";

export default function AdminPage() {
  const router = useRouter();
  const { locale } = useTranslations();

  // Redirect to the users page by default
  useEffect(() => {
    router.push(`/${locale}/admin/users`);
  }, [router, locale]);

  return null;
}
