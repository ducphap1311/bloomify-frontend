"use client";
// libs
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
// hooks
import useAuthStatus from "./useAuthStatus";
import useCheckoutSession from "./useCheckoutSession";
// others
import { refreshAccessToken } from "@/services/auth";
import CONSTANTS from "@/constants";

const { BILLING, BILLING_SUCCESS, SIGN_IN } = CONSTANTS.ROUTES;
const { BILLING_SUBSCRIPTION, MY_PROFILE } = CONSTANTS.ENDPOINTS;

const useActivatePremium = (sessionId?: string) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const authStatus = useAuthStatus();
  const { data, isError, error, refetch } = useCheckoutSession(sessionId);

  useEffect(() => {
    if (authStatus === "anonymous") router.push(SIGN_IN);
  }, [authStatus, router]);

  useEffect(() => {
    if (!data?.paid) return;

    const finish = async () => {
      queryClient.setQueryData([BILLING_SUBSCRIPTION], data.subscription);
      queryClient.invalidateQueries({ queryKey: [MY_PROFILE] });
      window.history.replaceState(null, "", BILLING_SUCCESS);
      await refreshAccessToken().catch(() => null);
      router.replace(BILLING);
    };

    finish();
  }, [data, queryClient, router]);

  return {
    authStatus,
    isError,
    error,
    refetch,
    isUnpaid: data !== undefined && !data.paid
  };
};

export default useActivatePremium;
