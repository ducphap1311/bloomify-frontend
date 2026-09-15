"use client";
// types
import type { TBillingCycle } from "@/types/Pricing";
// dataSources
import {
  BILLING_CYCLE_OPTIONS,
  YEARLY_DISCOUNT_LABEL
} from "@/dataSources/Pricing";
// others
import { cn } from "@/lib/utils";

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
    {BILLING_CYCLE_OPTIONS.map(({ key, label }) => (
      <button
        key={key}
        type="button"
        aria-pressed={value === key}
        onClick={() => onChange(key)}
        className={cn(
          "relative w-28 cursor-pointer rounded-full py-1.5 text-center text-sm font-medium transition",
          value === key
            ? "bg-blue-600 text-white"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        {label}
        {key === "yearly" && (
          <span className="bg-brand-gradient absolute -top-2.5 -right-2 rounded-full px-1.5 py-0.5 text-[10px] leading-none font-semibold text-white">
            {YEARLY_DISCOUNT_LABEL}
          </span>
        )}
      </button>
    ))}
  </div>
);

export default BillingCycleToggle;
