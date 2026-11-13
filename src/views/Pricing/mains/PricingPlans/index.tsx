"use client";
// libs
import { useState } from "react";
// types
import type { TBillingCycle } from "@/types/Pricing";
// dataSources
import { PRICING_PLANS } from "@/dataSources/Pricing";
// components
import BillingCycleToggle from "../../components/BillingCycleToggle";
import PricingCard from "../../components/PricingCard";
// hooks
import usePricingViewer from "../../hooks/usePricingViewer";

const PricingPlans = () => {
  const [cycle, setCycle] = useState<TBillingCycle>("monthly");
  const { viewer, isBillingUnavailable } = usePricingViewer();

  return (
    <div className="flex flex-col items-center gap-6">
      <BillingCycleToggle value={cycle} onChange={setCycle} />

      <div className="grid w-full gap-4 md:grid-cols-2 md:gap-5">
        {PRICING_PLANS.map((plan) => (
          <PricingCard
            key={plan.key}
            plan={plan}
            cycle={cycle}
            viewer={viewer}
            isBillingUnavailable={isBillingUnavailable}
          />
        ))}
      </div>
    </div>
  );
};

export default PricingPlans;
