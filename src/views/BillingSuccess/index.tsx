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

  // Khi xác nhận xong, useActivatePremium tự điều hướng sang trang billing,
  // nên ở đây không có nhánh "thành công": chờ là trạng thái cuối cùng.
  return <BillingSuccessPending isSignedOut={authStatus === "anonymous"} />;
};

export default BillingSuccess;
