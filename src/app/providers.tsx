"use client";
import {
  MutationCache,
  QueryClient,
  QueryClientProvider
} from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { AxiosError } from "axios";
import { ThemeProvider } from "next-themes";
import { useState } from "react";
import { toast } from "sonner";
// components
import { Toaster } from "@/components/ui/sonner";
// others
import { getErrorMessage } from "@/lib/errors";

const Providers = ({ children }: { children: React.ReactNode }) => {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        mutationCache: new MutationCache({
          onError: (error) => toast.error(getErrorMessage(error))
        }),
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
        {/* top-center chứ không để mặc định bottom-right: Player chiếm dải dưới
            cùng màn hình nên toast sẽ bị che */}
        <Toaster position="top-center" />
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    </ThemeProvider>
  );
};

export default Providers;
