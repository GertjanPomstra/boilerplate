import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useTranslations } from "@/i18n";
import { useRouter, usePathname } from "next/navigation";
import { FC } from "react";
import nl from "@/public/nl.png";
import en from "@/public/gb.png";
import Image from "next/image";
import { COOKIE } from "@/lib/cookies/names";
import { useCookieState } from "@/lib/hooks/cookies/useCookieState";

export const LanguageSelect: FC = () => {
  const router = useRouter();
  const pathname = usePathname();
  const { locale } = useTranslations();
  const [, setLocaleCookie] = useCookieState<string>(COOKIE.LOCALE, locale);

  const changeLanguage = (nextLocale: string) => {
    setLocaleCookie(nextLocale);
    const search = window.location.search;
    router.push(
      `${pathname.replace(/^\/(en|nl)/, `/${nextLocale}`)}${search}`,
    );
  };

  return (
    <Select onValueChange={changeLanguage} defaultValue={locale}>
      <SelectTrigger className="w-18 pl-2">
        <SelectValue placeholder={locale} />
        <Image
          alt={locale}
          src={locale === "nl" ? nl : en}
          height={16}
          className="m-0"
        />
      </SelectTrigger>
      <SelectContent className="w-14">
        <SelectItem className="w-14.5 -m-0.5" value="en">
          <Image alt="en" src={en} height={16} />
        </SelectItem>
        <SelectItem className="w-14.5 -m-0.5" value="nl">
          <Image alt="nl" src={nl} height={16} />
        </SelectItem>
      </SelectContent>
    </Select>
  );
};
