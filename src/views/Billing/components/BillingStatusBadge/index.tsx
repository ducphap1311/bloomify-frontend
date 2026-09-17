// types
import type { TBillingView } from "@/types/Billing";
// dataSources
import { BILLING_TONE_CLASSES, BILLING_VIEWS } from "@/dataSources/Billing";
// others
import { cn } from "@/lib/utils";

const BillingStatusBadge = ({ view }: { view: TBillingView }) => {
  const { badge, tone } = BILLING_VIEWS[view];

  return (
    <span
      className={cn(
        "w-fit rounded-full px-2.5 py-0.5 text-xs font-medium",
        BILLING_TONE_CLASSES[tone]
      )}
    >
      {badge}
    </span>
  );
};

export default BillingStatusBadge;
