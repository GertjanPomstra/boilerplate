"use client";

import { useParams } from "next/navigation";
import en from "./locales/en.json";
import nl from "./locales/nl.json";
import { Locale, translationsType } from "@/i18n";

// Configuration
export const LOCALES = ["en", "nl"] as const;
export const DEFAULT_LOCALE: Locale = "en";

// All available translations
const translations: translationsType = {
  en,
  nl,
};

/**
 * Get a value from a nested object using a dot notation path
 */
function getNestedValue(
  obj: Record<string, any>,
  path: string
): string | undefined {
  const keys = path.split(".");
  let current = obj;

  for (const key of keys) {
    if (current === undefined || current === null) return undefined;
    current = current[key];
  }

  return typeof current === "string" ? current : undefined;
}

/**
 * Hook to use translations in the application
 * Provides translation function and current locale
 */
export const useTranslations = () => {
  const params = useParams();

  // Get locale from URL params, validate it's supported, or fallback to default
  // Safely access params.locale with optional chaining
  const localeParam = params?.locale ? String(params.locale) : "";
  const locale = LOCALES.includes(localeParam as Locale)
    ? (localeParam as Locale)
    : DEFAULT_LOCALE;

  /**
   * Translate a key to the current locale
   * Supports nested keys with dot notation (e.g., "user.profile.title")
   * Provides interpolation with {{variable}} syntax
   */
  const t = (
    key: string,
    variables?: Record<string, string | number>,
    lowerCase?: boolean
  ): string => {
    let text = getNestedValue(translations[locale], key);

    // Fallback to default locale if not found
    if (!text && locale !== DEFAULT_LOCALE) {
      text = getNestedValue(translations[DEFAULT_LOCALE], key);
    }

    // Final fallback to key itself
    if (!text) {
      text = key;
    }

    // Handle variable interpolation if needed
    if (variables) {
      Object.entries(variables).forEach(([varKey, value]) => {
        text = text?.replace(
          new RegExp(`\\{\\{${varKey}\\}\\}`, "g"),
          String(value)
        );
      });
    }

    if (lowerCase) text = text.toLowerCase();

    return text;
  };

  return { t, locale };
};
