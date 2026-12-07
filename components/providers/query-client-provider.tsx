"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactNode, useRef } from "react";
// import { ReactQueryDevtools } from '@tanstack/react-query-devtools'; // Optional

export function QueryProvider({ children }: { children: ReactNode }) {
  const queryClientRef = useRef<QueryClient>(undefined);
  if (!queryClientRef.current) {
    queryClientRef.current = new QueryClient({
      defaultOptions: {
        queries: {
          refetchOnWindowFocus: false,
        },
        // Mutation error toasts are handled by enhanceWithToast in each hook.
        // All new mutation hooks must use the useBase* + enhanceWithToast pattern.
      },
    });
  }
  return (
    <QueryClientProvider client={queryClientRef.current}>
      {children}
      {/* <ReactQueryDevtools initialIsOpen={false} /> */}
    </QueryClientProvider>
  );
}
