import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// shadcn tailwind merge classes
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// token generation function for tokens of arbitrary length
export const tokenGen = (length: number) => {
  const str =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/";
  let r = Math.random();
  let token = "";
  for (let i = 0; i < length; i++) {
    const j = i % 8;
    if (j === 0 && i !== 0) {
      r = Math.random();
    }
    const r64 = r * 64;
    token += str[Math.floor(r64)];
    r = r64 % 1;
  }
  return token;
};

export const uniqueValues = <T, U>(
  data: T[],
  selector: (item: T) => U
): T[] => {
  const seen = new Set<U>();

  return data.filter((item) => {
    const key = selector(item);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

export const roundData = (n: number): number => {
  if (n < 0.01) return Math.round(n * 1_000) / 1_000;
  if (n < 9.995) return Math.round(n * 100) / 100;
  if (n < 99.95) return Math.round(n * 10) / 10;
  return Math.round(n);
};

export const formatDate = (locale = "en", date = new Date()) => {
  return date.toLocaleDateString(locale, {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

export const formatTime = (
  locale = "en",
  date = new Date(),
  withSeconds = false
) => {
  return date.toLocaleTimeString(locale, {
    hour: "2-digit",
    minute: "2-digit",
    second: withSeconds ? "2-digit" : undefined,
    hour12: false,
  });
};

export const makeRange = (first: number, last: number, delta = 1) => {
  if (first > last || delta <= 0) return [];
  return Array.from(
    { length: Math.floor((last - first) / delta) + 1 },
    (_, i) => first + i * delta
  );
};

export const removeMachineEps = (n: number) =>
  Math.round(n * 1_000_000) / 1_000_000;
