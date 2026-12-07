const parseSessionJson = <T>(value: string | null): T | undefined => {
  if (!value) return undefined;

  try {
    return JSON.parse(value) as T;
  } catch {
    return undefined;
  }
};

export function getSessionItem<T>(key: string, fallback?: T): T | undefined {
  if (typeof window === "undefined") return fallback;

  return parseSessionJson<T>(window.sessionStorage.getItem(key)) ?? fallback;
}

export function setSessionItem(key: string, value: unknown): void {
  if (typeof window === "undefined") return;

  try {
    window.sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota or serialization errors.
  }
}

export function removeSessionItem(key: string): void {
  if (typeof window === "undefined") return;

  window.sessionStorage.removeItem(key);
}
