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

const AuthError = ({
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
    <div className="bg-card w-full max-w-md rounded-2xl border shadow-sm">
      <ErrorState
        title="Something went wrong"
        description="We couldn't load this page. Trying again usually fixes it."
        digest={error.digest}
        onRetry={unstable_retry}
      >
        <Button
          nativeButton={false}
          render={<Link href={ROUTES.AUTH_SIGN_IN} />}
          variant="outline"
          className="w-full cursor-pointer py-5 sm:w-auto sm:px-6"
        >
          Back to sign in
        </Button>
      </ErrorState>
    </div>
  );
};

export default AuthError;
