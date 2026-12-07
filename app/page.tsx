// /app/page.tsx
"use client";

import { useTranslations } from "@/i18n";
import { redirect } from "next/navigation";

export default function Home() {
  const { locale } = useTranslations();
  redirect(`/${locale}`);
}
