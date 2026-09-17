"use client";
// libs
import { useRouter } from "next/navigation";
// components
import ErrorState from "@/components/ErrorState";
// others
import CONSTANTS from "@/constants";

const { PRICING } = CONSTANTS.ROUTES;

const BillingSuccessMissing = () => {
  const router = useRouter();

  return (
    <ErrorState
      title="Nothing to confirm"
      description="This page needs a checkout session to verify. Start from the pricing page."
      onRetry={() => router.replace(PRICING)}
    />
  );
};

export default BillingSuccessMissing;
