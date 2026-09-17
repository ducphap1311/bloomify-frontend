// types
import type { IPricingPlan, TBillingCycle } from "@/types/Pricing";
// components
import PricingPlanHeading from "../PricingPlanHeading";
import PricingPrice from "../PricingPrice";
import PricingCta from "../PricingCta";
import PricingFeatureList from "../PricingFeatureList";
// others
import { cn } from "@/lib/utils";

const PricingCard = ({
  plan,
  cycle,
  isSignedIn
}: {
  plan: IPricingPlan;
  cycle: TBillingCycle;
  isSignedIn: boolean;
}) => (
  <div
    className={cn(
      "bg-card flex flex-col gap-5 rounded-2xl border p-6",
      plan.isFeatured && "border-blue-600 shadow-sm"
    )}
  >
    <PricingPlanHeading
      name={plan.name}
      tagline={plan.tagline}
      isFeatured={plan.isFeatured}
    />
    <PricingPrice
      monthlyPrice={plan.monthlyPrice}
      yearlyPrice={plan.yearlyPrice}
      cycle={cycle}
    />
    <PricingCta
      isFree={plan.key === "free"}
      isSignedIn={isSignedIn}
      cycle={cycle}
    />
    <PricingFeatureList features={plan.features} />
  </div>
);

export default PricingCard;
