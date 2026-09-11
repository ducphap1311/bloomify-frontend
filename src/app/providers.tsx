"use client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { AxiosError } from "axios";
import { ThemeProvider } from "next-themes";
import { useState } from "react";

const Providers = ({ children }: { children: React.ReactNode }) => {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 5 * 60 * 1000,
            retry: (count, error) => {
              const status = (error as AxiosError)?.response?.status;
              if (status && status >= 400 && status < 500) return false;

              return count < 2;
            },
            refetchOnWindowFocus: false,
            refetchOnReconnect: true,
            retryDelay: (i) => Math.min(1000 * 2 ** i, 30000),
            gcTime: 30 * 60 * 1000
          }
        }
      })
  );

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <QueryClientProvider client={queryClient}>
        {children}
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    </ThemeProvider>
  );
};

export default Providers;
