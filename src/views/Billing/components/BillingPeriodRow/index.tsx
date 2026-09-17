// types
import type { TBillingView } from "@/types/Billing";
// dataSources
import {
  BILLING_PERIOD_LABELS,
  PERIOD_END_FORMATTER
} from "@/dataSources/Billing";

const BillingPeriodRow = ({
  view,
  periodEnd
}: {
  view: TBillingView;
  periodEnd: string | null;
}) => {
  if (!periodEnd) return null;

  return (
    <>
      <div className="border-t" />
      <p className="text-sm">
        <span className="text-muted-foreground">
          {BILLING_PERIOD_LABELS[view]}{" "}
        </span>
        <span className="font-medium">
          {PERIOD_END_FORMATTER.format(new Date(periodEnd))}
        </span>
      </p>
    </>
  );
};

export default BillingPeriodRow;
