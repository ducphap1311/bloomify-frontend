"use client";
// components
import BillingSuccessMissing from "./mains/BillingSuccessMissing";
import BillingSuccessFailed from "./mains/BillingSuccessFailed";
import BillingSuccessPending from "./mains/BillingSuccessPending";
// hooks
import { useActivatePremium } from "@/hooks";

const BillingSuccess = ({ sessionId }: { sessionId?: string }) => {
  const { authStatus, isError, error, refetch } = useActivatePremium(sessionId);

  if (!sessionId) return <BillingSuccessMissing />;

  if (isError) return <BillingSuccessFailed error={error} onRetry={refetch} />;

  return <BillingSuccessPending isSignedOut={authStatus === "anonymous"} />;
};

export default BillingSuccess;
