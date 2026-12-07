"use client";

import { Dispatch, useEffect, useReducer } from "react";
import { getSessionItem, setSessionItem } from "@/lib/session/client";

export function useSessionReducer<S, A>(
  reducer: (state: S, action: A) => S,
  initialState: S,
  sessionKey: string,
  getPersistedSlice: (state: S) => unknown,
  revivePersistedSlice?: (saved: unknown) => Partial<S>,
): [S, Dispatch<A>] {
  const [state, dispatch] = useReducer(reducer, initialState, (base) => {
    const saved = getSessionItem<unknown>(sessionKey);
    if (!saved || !revivePersistedSlice) return base;

    return { ...base, ...revivePersistedSlice(saved) };
  });

  useEffect(() => {
    setSessionItem(sessionKey, getPersistedSlice(state));
  }, [state, sessionKey, getPersistedSlice]);

  return [state, dispatch];
}
