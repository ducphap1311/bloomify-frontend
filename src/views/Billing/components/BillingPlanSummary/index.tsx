// types
import type { TBillingCycle } from "@/types/Pricing";
import type { TBillingView } from "@/types/Billing";
// components
import BillingStatusBadge from "../BillingStatusBadge";

const PREMIUM_VIEWS: TBillingView[] = ["active", "ending", "past-due"];

const BillingPlanSummary = ({
  view,
  cycle
}: {
  view: TBillingView;
  cycle: TBillingCycle | null;
}) => (
  <div className="flex flex-wrap items-start justify-between gap-4">
    <div className="flex flex-col gap-1.5">
      <span className="text-muted-foreground text-sm">Current plan</span>
      <p className="text-xl font-bold tracking-tight">
        {PREMIUM_VIEWS.includes(view) ? "Bloomify Premium" : "Bloomify Free"}
      </p>
      <BillingStatusBadge view={view} />
    </div>
    {cycle && (
      <span className="text-muted-foreground text-sm">Billed {cycle}</span>
    )}
  </div>
);

export default BillingPlanSummary;
