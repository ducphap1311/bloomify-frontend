"use client";
// dataSources
import { getBillingView } from "@/dataSources/Billing";
// components
import ErrorState from "@/components/ErrorState";
import SignInPrompt from "@/components/SignInPrompt";
import BillingHeader from "./components/BillingHeader";
import BillingSkeleton from "./components/BillingSkeleton";
import BillingUnavailable from "./components/BillingUnavailable";
import BillingStatusBanner from "./components/BillingStatusBanner";
import BillingPlanCard from "./mains/BillingPlanCard";
// hooks
import { useAuthStatus, useSubscription } from "@/hooks";

const Billing = () => {
  const authStatus = useAuthStatus();
  const { subscription, isBillingUnavailable, isPending, isError, refetch } =
    useSubscription();

  const view = getBillingView(subscription);

  const renderBody = () => {
    if (authStatus === "anonymous") {
      return (
        <SignInPrompt
          title="Sign in to manage billing"
          description="Your plan and payment details show up here once you're signed in."
        />
      );
    }

    if (authStatus === "pending" || isPending) return <BillingSkeleton />;

    if (isBillingUnavailable) return <BillingUnavailable />;

    if (isError) {
      return (
        <ErrorState
          title="Could not load your subscription"
          description="Something went wrong while checking your plan."
          onRetry={refetch}
        />
      );
    }

    return (
      <>
        <BillingStatusBanner view={view} />
        <BillingPlanCard subscription={subscription} view={view} />
      </>
    );
  };

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 p-4 md:p-6 lg:p-8">
      <BillingHeader />
      {renderBody()}
    </div>
  );
};

export default Billing;
