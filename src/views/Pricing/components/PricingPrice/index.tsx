// types
import type { TBillingCycle } from "@/types/Pricing";

// Tự suy ra con số theo chu kỳ, để thẻ không phải giữ biến trung gian.
// Giá 0 nghĩa là gói miễn phí, khớp với quy ước trong dataSources/Pricing.
const PricingPrice = ({
  monthlyPrice,
  yearlyPrice,
  cycle
}: {
  monthlyPrice: number;
  yearlyPrice: number;
  cycle: TBillingCycle;
}) => {
  const isYearly = cycle === "yearly";
  const price = isYearly ? yearlyPrice : monthlyPrice;

  if (!price) {
    return <p className="text-3xl font-bold tracking-tight">Free</p>;
  }

  return (
    <p className="flex items-baseline gap-1.5">
      <span className="text-3xl font-bold tracking-tight">
        ${price.toFixed(2)}
      </span>
      <span className="text-muted-foreground text-sm">
        {isYearly ? "/year" : "/month"}
      </span>
    </p>
  );
};

export default PricingPrice;
