"use client";
// libs
import { useQuery } from "@tanstack/react-query";
// types
import type { ISubscription } from "@/types/Billing";
// hooks
import useAuthStatus from "./useAuthStatus";
// others
import axiosClient from "@/lib/axios";
import CONSTANTS from "@/constants";

const { BILLING_CHECKOUT_SESSION } = CONSTANTS.ENDPOINTS;

const useCheckoutSession = (sessionId?: string) => {
  const authStatus = useAuthStatus();

  return useQuery({
    queryKey: [BILLING_CHECKOUT_SESSION, sessionId],
    queryFn: async ({ signal }) => {
      const { data } = await axiosClient.get<{ subscription: ISubscription }>(
        `${BILLING_CHECKOUT_SESSION}/${sessionId}`,
        { signal }
      );

      return data.subscription;
    },
    enabled: !!sessionId && authStatus === "authenticated",
    retry: false,
    staleTime: Infinity
  });
};

export default useCheckoutSession;
