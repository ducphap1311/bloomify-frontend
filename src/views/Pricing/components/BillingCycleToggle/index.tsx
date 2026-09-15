"use client";
// types
import type { TBillingCycle } from "@/types/Pricing";
// dataSources
import { YEARLY_DISCOUNT_LABEL } from "@/dataSources/Pricing";
// others
import { cn } from "@/lib/utils";

const OPTIONS: { key: TBillingCycle; label: string }[] = [
  { key: "monthly", label: "Monthly" },
  { key: "yearly", label: "Yearly" }
];

const BillingCycleToggle = ({
  value,
  onChange
}: {
  value: TBillingCycle;
  onChange: (cycle: TBillingCycle) => void;
}) => (
  <div
    role="group"
    aria-label="Billing cycle"
    className="bg-muted flex items-center gap-1 rounded-full p-1"
  >
    {OPTIONS.map(({ key, label }) => (
      <button
        key={key}
        type="button"
        aria-pressed={value === key}
        onClick={() => onChange(key)}
        className={cn(
          "cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition",
          value === key
            ? "bg-blue-600 text-white"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        {label}
        {key === "yearly" && (
          <span
            className={cn(
              "ml-1.5 text-xs",
              value === key ? "text-white/80" : "text-blue-600"
            )}
          >
            {YEARLY_DISCOUNT_LABEL}
          </span>
        )}
      </button>
    ))}
  </div>
);

export default BillingCycleToggle;
