"use client";
// libs
import Link from "next/link";
import { useEffect } from "react";
// components
import BrandLogo from "@/components/BrandLogo";
import ErrorState from "@/components/ErrorState";
import { Button } from "@/components/ui/button";
// others
import { SITE_NAME } from "@/constants/seo";
import "./globals.css";

const GlobalError = ({
  error,
  unstable_retry
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) => {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en" className="h-full antialiased">
      <body className="h-full">
        <title>{`Something went wrong · ${SITE_NAME}`}</title>
        <main className="flex min-h-dvh flex-col items-center justify-center gap-6 px-4">
          <BrandLogo />
          <ErrorState
            description="The app hit an unexpected error and couldn't recover on its own. Reloading usually fixes it."
            digest={error.digest}
            onRetry={unstable_retry}
          >
            <Button
              nativeButton={false}
              render={<Link href="/"></Link>}
              variant="outline"
              className="w-full cursor-pointer py-5 sm:w-auto sm:px-6"
            >
              Reload Bloomify
            </Button>
          </ErrorState>
        </main>
      </body>
    </html>
  );
};

export default GlobalError;
