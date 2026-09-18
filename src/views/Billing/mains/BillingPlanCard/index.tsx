// types
import type { ISubscription, TBillingView } from "@/types/Billing";
// dataSources
import { getBillingPeriod } from "@/dataSources/Billing";
// components
import BillingPlanSummary from "../../components/BillingPlanSummary";
import BillingPeriodRow from "../../components/BillingPeriodRow";
import BillingActions from "../../components/BillingActions";

const BillingPlanCard = ({
  subscription,
  view
}: {
  subscription: ISubscription | null;
  view: TBillingView;
}) => (
  <section className="bg-card flex flex-col gap-5 rounded-xl border p-6">
    <BillingPlanSummary view={view} cycle={subscription?.cycle ?? null} />
    <BillingPeriodRow period={getBillingPeriod(view, subscription)} />
    <BillingActions view={view} />
  </section>
);

export default BillingPlanCard;
