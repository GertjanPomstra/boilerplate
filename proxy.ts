import { NextRequest, NextResponse } from "next/server";
import { COOKIE } from "./lib/cookies/names";

const PUBLIC_FILE = /\.(.*)$/;

const locales = ["en", "nl"];
const defaultLocale = "en";

function getLocale(request: NextRequest): string {
  const acceptLanguage = request.headers.get("accept-language") || "";
  const browserLanguage = acceptLanguage.split(",")[0].split("-")[0]; // e.g. 'nl-NL' → 'nl'
  return locales.includes(browserLanguage) ? browserLanguage : defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip files and API routes
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    PUBLIC_FILE.test(pathname)
  ) {
    return;
  }

  // Skip if already has locale
  const hasLocale = locales.some((locale) => pathname.startsWith(`/${locale}`));
  if (hasLocale) return NextResponse.next();

  // Check cookies
  const cookieLocaleRaw = request.cookies.get(COOKIE.LOCALE)?.value;
  const cookieLocale = (() => {
    if (!cookieLocaleRaw) return undefined;
    try {
      return JSON.parse(decodeURIComponent(cookieLocaleRaw)) as string;
    } catch {
      return undefined;
    }
  })();

  if (cookieLocale && locales.includes(cookieLocale)) {
    const url = request.nextUrl.clone();
    url.pathname = `/${cookieLocale}${pathname}`;
    return NextResponse.redirect(url);
  }

  // Check browser preference
  const locale = getLocale(request);
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next|api|favicon.ico|robots.txt).*)"],
};
