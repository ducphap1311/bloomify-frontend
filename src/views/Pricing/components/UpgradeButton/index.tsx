"use client";
// libs
import { useState } from "react";
import Link from "next/link";
// types
import type { TBillingCycle } from "@/types/Pricing";
// dataSources
import { CHECKOUT_COOLDOWN_SECONDS } from "@/dataSources/Billing";
// components
import { Button } from "@/components/ui/button";
// hooks
import { useCountdown, useSubscription } from "@/hooks";
import useCreateCheckoutSession from "../../hooks/useCreateCheckoutSession";
// others
import CONSTANTS from "@/constants";

const { BILLING } = CONSTANTS.ROUTES;

const PRIMARY_CLASS =
  "w-full cursor-pointer bg-blue-600 text-white hover:bg-blue-600/90";

const UpgradeButton = ({ cycle }: { cycle: TBillingCycle }) => {
  const [isCoolingDown, setIsCoolingDown] = useState(false);
  const { seconds, isDone, restart } = useCountdown(CHECKOUT_COOLDOWN_SECONDS);
  const {
    isPremium,
    isBillingUnavailable,
    isPending: isLoadingPlan
  } = useSubscription();
  const {
    mutate: startCheckout,
    isPending,
    isSuccess
  } = useCreateCheckoutSession({
    onCooldown: (nextSeconds) => {
      setIsCoolingDown(true);
      restart(nextSeconds);
    }
  });

  if (isLoadingPlan) {
    return <Button loading disabled className={PRIMARY_CLASS} />;
  }

  if (isPremium) {
    return (
      <Button
        variant="outline"
        nativeButton={false}
        render={<Link href={BILLING} />}
        className="w-full cursor-pointer"
      >
        Your current plan
      </Button>
    );
  }

  if (isBillingUnavailable) {
    return (
      <Button disabled className="w-full">
        Coming soon
      </Button>
    );
  }

  if (isCoolingDown && !isDone) {
    return (
      <Button disabled className="w-full">
        Try again in {seconds}s
      </Button>
    );
  }

  return (
    <Button
      onClick={() => startCheckout(cycle)}
      loading={isPending || isSuccess}
      className={PRIMARY_CLASS}
    >
      Upgrade to Premium
    </Button>
  );
};

export default UpgradeButton;
