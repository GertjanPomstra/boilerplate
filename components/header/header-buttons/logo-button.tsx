"use client";

import { useTranslations } from "@/i18n";
import Link from "next/link";
import { FC } from "react";
import { Label } from "@/components/ui/label";

export const LogoButton: FC = () => {
  const { locale } = useTranslations();

  return (
    <Link href={`/${locale}`} className="flex h-full items-center md:w-60">
      <Label className="text-2xl font-bold text-brand-primary">
        Boilerplate
      </Label>
    </Link>
  );
};
