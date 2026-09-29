"use client";
// libs
import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
// others
import {
  refreshAccessToken,
  registerUnauthorizedHandler,
  removeAccessToken,
  subscribeAuthChannel
} from "@/services/auth";
import CONSTANTS from "@/constants";

const { ROUTES } = CONSTANTS;

const AuthWrapper = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();
  const queryClient = useQueryClient();

  useEffect(() => {
    registerUnauthorizedHandler(() => router.push(ROUTES.SIGN_IN));

    const unsubscribe = subscribeAuthChannel((message) => {
      if (message.type === "SIGN_OUT") {
        removeAccessToken();
        queryClient.clear();
        router.replace(ROUTES.AUTH_SIGN_IN);
      }
    });

    refreshAccessToken().catch(() => removeAccessToken());

    return unsubscribe;
  }, [router, queryClient]);

  return <>{children}</>;
};

export default AuthWrapper;
