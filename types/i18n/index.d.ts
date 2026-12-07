declare module "@/i18n" {
  import { LOCALES } from "@/i18n";

  export type Locale = "en" | "nl";
  export type translationsType = Record<Locale>;
  export type tType = (
    key: string,
    variables?: Record<string, string | number>,
    lowerCase?: boolean
  ) => string;

  export const useTranslations: () => {
    t: tType;
    locale: Locale;
  };
}
