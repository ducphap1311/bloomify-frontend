"use client";
// libs
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
// types
import type { TBillingCycle } from "@/types/Pricing";
// dataSources
import { CHECKOUT_COOLDOWN_SECONDS } from "@/dataSources/Billing";
// hooks
import useCreatePortalSession from "./useCreatePortalSession";
// others
import axiosClient from "@/services/axios";
import { getApiError } from "@/lib/errors";
import CONSTANTS from "@/constants";

const { BILLING_CHECKOUT_SESSION } = CONSTANTS.ENDPOINTS;

const useCreateCheckoutSession = ({
  onCooldown
}: {
  onCooldown?: (seconds: number) => void;
} = {}) => {
  const { mutate: openPortal } = useCreatePortalSession();

  return useMutation({
    meta: { skipGlobalToast: true },
    mutationFn: (cycle: TBillingCycle) =>
      axiosClient.post<{ url: string }>(BILLING_CHECKOUT_SESSION, { cycle }),
    onSuccess: ({ data }) => window.location.assign(data.url),
    onError: (error) => {
      const { status, msg, retryAfterSeconds } = getApiError(error);

      if (status === 409) {
        openPortal();
        return;
      }

      if (status === 429) {
        toast.error(msg);
        onCooldown?.(
          Math.min(
            retryAfterSeconds ?? CHECKOUT_COOLDOWN_SECONDS,
            CHECKOUT_COOLDOWN_SECONDS
          )
        );
        return;
      }

      toast.error(msg);
    }
  });
};

export default useCreateCheckoutSession;
