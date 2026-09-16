"use client";
// libs
import Link from "next/link";
import { useEffect } from "react";
// components
import ErrorState from "@/components/ErrorState";
import { Button } from "@/components/ui/button";
// others
import CONSTANTS from "@/constants";

const { ROUTES } = CONSTANTS;

// Next 16.2: prop là `unstable_retry` (re-fetch + re-render segment), không phải `reset`
const MainError = ({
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
    <div className="flex h-full items-center justify-center">
      <ErrorState digest={error.digest} onRetry={unstable_retry}>
        <Button
          nativeButton={false}
          render={<Link href={ROUTES.LIBRARY} />}
          variant="outline"
          className="w-full cursor-pointer py-5 sm:w-auto sm:px-6"
        >
          Your Library
        </Button>
      </ErrorState>
    </div>
  );
};

export default MainError;
