const encodeCookieJson = (value: unknown): string => {
  try {
    return encodeURIComponent(JSON.stringify(value));
  } catch {
    return "";
  }
};

const decodeCookieJson = <T>(value?: string): T | undefined => {
  if (!value) return undefined;
  try {
    return JSON.parse(decodeURIComponent(value)) as T;
  } catch {
    return undefined;
  }
};

export function setCookie(
  name: string,
  value: unknown,
  options?: {
    maxAge?: number;
    path?: string;
    sameSite?: "lax" | "strict" | "none";
    secure?: boolean;
  }
) {
  if (typeof document === "undefined") return;

  const encoded = encodeCookieJson(value);
  const maxAge = options?.maxAge ?? 365 * 24 * 60 * 60;
  const path = options?.path ?? "/";
  const sameSite = options?.sameSite ?? "lax";
  const secure = options?.secure ?? false;

  const parts = [
    `${name}=${encoded}`,
    `path=${path}`,
    `max-age=${maxAge}`,
    `samesite=${sameSite}`,
    secure ? "secure" : "",
  ].filter(Boolean);

  document.cookie = parts.join("; ");
}

export function getCookieClientSide<T>(name: string, fallback?: T): T | undefined {
  if (typeof document === "undefined") return fallback;

  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${name}=`));

  if (!match) return fallback;

  const value = match.split("=").slice(1).join("=");
  return decodeCookieJson<T>(value) ?? fallback;
}

