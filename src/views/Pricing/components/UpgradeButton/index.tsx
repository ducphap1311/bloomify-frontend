"use client";
// libs
import { useState } from "react";
// types
import type { TBillingCycle } from "@/types/Pricing";
// dataSources
import { CHECKOUT_COOLDOWN_SECONDS } from "@/dataSources/Billing";
// components
import { Button } from "@/components/ui/button";
// hooks
import { useCountdown } from "@/hooks";
import useCreateCheckoutSession from "../../hooks/useCreateCheckoutSession";

const UpgradeButton = ({ cycle }: { cycle: TBillingCycle }) => {
  const [isCoolingDown, setIsCoolingDown] = useState(false);
  const { seconds, isDone, restart } = useCountdown(CHECKOUT_COOLDOWN_SECONDS);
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
      className="w-full cursor-pointer bg-blue-600 text-white hover:bg-blue-600/90"
    >
      Upgrade to Premium
    </Button>
  );
};

export default UpgradeButton;
