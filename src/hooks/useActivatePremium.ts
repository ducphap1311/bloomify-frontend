"use client";
// libs
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
// hooks
import useAuthStatus from "./useAuthStatus";
import useCheckoutSession from "./useCheckoutSession";
// others
import { refreshAccessToken } from "@/lib/auth";
import CONSTANTS from "@/constants";

const { BILLING, SIGN_IN } = CONSTANTS.ROUTES;
const { BILLING_SUBSCRIPTION, MY_PROFILE } = CONSTANTS.ENDPOINTS;

const useActivatePremium = (sessionId?: string) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const authStatus = useAuthStatus();
  const {
    data: subscription,
    isError,
    error,
    refetch
  } = useCheckoutSession(sessionId);

  useEffect(() => {
    if (authStatus === "anonymous") router.push(SIGN_IN);
  }, [authStatus, router]);

  useEffect(() => {
    if (!subscription) return;

    const finish = async () => {
      queryClient.setQueryData([BILLING_SUBSCRIPTION], subscription);
      queryClient.invalidateQueries({ queryKey: [MY_PROFILE] });
      await refreshAccessToken().catch(() => null);
      router.replace(BILLING);
    };

    finish();
  }, [subscription, queryClient, router]);

  return { authStatus, isError, error, refetch };
};

export default useActivatePremium;
