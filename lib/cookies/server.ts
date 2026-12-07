import { cookies } from "next/headers";

const decodeCookieJson = <T>(value?: string): T | undefined => {
  if (!value) return undefined;
  try {
    return JSON.parse(decodeURIComponent(value)) as T;
  } catch {
    return undefined;
  }
};

export async function getCookieServerSide<T>(
  name: string,
  fallback?: T
): Promise<T | undefined> {
  const store = await cookies();
  const raw = store.get(name)?.value;
  return decodeCookieJson<T>(raw) ?? fallback;
}

