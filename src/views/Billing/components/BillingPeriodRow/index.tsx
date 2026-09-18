// dataSources
import { PERIOD_END_FORMATTER } from "@/dataSources/Billing";

const BillingPeriodRow = ({
  period
}: {
  period: { label: string; date: string } | null;
}) => {
  if (!period) return null;

  return (
    <>
      <div className="border-t" />
      <p className="text-sm">
        <span className="text-muted-foreground">{period.label} </span>
        <span className="font-medium">
          {PERIOD_END_FORMATTER.format(new Date(period.date))}
        </span>
      </p>
    </>
  );
};

export default BillingPeriodRow;
