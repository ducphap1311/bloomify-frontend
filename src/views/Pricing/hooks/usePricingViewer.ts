"use client";
// types
import type { TPricingViewer } from "@/types/Pricing";
// hooks
import { useAuthStatus, useCurrentUser, useSubscription } from "@/hooks";

const usePricingViewer = (): {
  viewer: TPricingViewer;
  isBillingUnavailable: boolean;
} => {
  const authStatus = useAuthStatus();
  const user = useCurrentUser();
  const { subscription, isPending, isError, isBillingUnavailable } =
    useSubscription();

  if (authStatus === "anonymous") {
    return { viewer: "guest", isBillingUnavailable: false };
  }

  if (authStatus === "pending" || isPending) {
    return { viewer: "loading", isBillingUnavailable: false };
  }

  const plan = isError ? user?.plan : subscription?.plan;

  return {
    viewer: plan === "premium" ? "premium" : "free",
    isBillingUnavailable
  };
};

export default usePricingViewer;
