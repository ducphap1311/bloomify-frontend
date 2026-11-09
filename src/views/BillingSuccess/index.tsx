"use client";
// components
import BillingSuccessMissing from "./mains/BillingSuccessMissing";
import BillingSuccessFailed from "./mains/BillingSuccessFailed";
import BillingSuccessUnpaid from "./mains/BillingSuccessUnpaid";
import BillingSuccessPending from "./mains/BillingSuccessPending";
// hooks
import useActivatePremium from "./hooks/useActivatePremium";

const BillingSuccess = ({ sessionId }: { sessionId?: string }) => {
  const { authStatus, isError, error, refetch, isUnpaid } =
    useActivatePremium(sessionId);

  if (!sessionId) return <BillingSuccessMissing />;

  if (isError) return <BillingSuccessFailed error={error} onRetry={refetch} />;

  if (isUnpaid) return <BillingSuccessUnpaid onRetry={refetch} />;

  return <BillingSuccessPending isSignedOut={authStatus === "anonymous"} />;
};

export default BillingSuccess;
