"use client";
// libs
import { useQuery } from "@tanstack/react-query";
// types
import type { ISubscription } from "@/types/Billing";
// hooks
import useAuthStatus from "./useAuthStatus";
// others
import axiosClient from "@/services/axios";
import { getApiError } from "@/lib/errors";
import CONSTANTS from "@/constants";

const { BILLING_SUBSCRIPTION } = CONSTANTS.ENDPOINTS;

const useSubscription = () => {
  const authStatus = useAuthStatus();

  const query = useQuery({
    queryKey: [BILLING_SUBSCRIPTION],
    queryFn: async ({ signal }) => {
      try {
        const { data } = await axiosClient.get<{ subscription: ISubscription }>(
          BILLING_SUBSCRIPTION,
          { signal }
        );

        return data.subscription;
      } catch (error) {
        if (getApiError(error).status === 404) return null;
        throw error;
      }
    },
    enabled: authStatus === "authenticated",
    retry: false,
    refetchOnMount: "always"
  });

  return {
    ...query,
    subscription: query.data ?? null,
    isPremium: query.data?.plan === "premium",
    isBillingUnavailable: getApiError(query.error).status === 503
  };
};

export default useSubscription;
