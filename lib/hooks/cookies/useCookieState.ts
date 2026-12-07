"use client";

import { useState } from "react";
import { getCookieClientSide, setCookie } from "@/lib/cookies/client";

export function useCookieState<T>(
  name: string,
  initialValue: T,
  options?: {
    maxAge?: number;
    sameSite?: "lax" | "strict" | "none";
    secure?: boolean;
  }
): [T, (value: T) => void] {
  const [value, setValue] = useState<T>(() => {
    return getCookieClientSide<T>(name, initialValue) ?? initialValue;
  });

  const setAndPersist = (next: T) => {
    setValue(next);
    setCookie(name, next, options);
  };

  return [value, setAndPersist];
}

