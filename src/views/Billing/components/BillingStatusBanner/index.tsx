// libs
import { TriangleAlert } from "lucide-react";
// types
import type { TBillingView } from "@/types/Billing";
// dataSources
import { BILLING_BANNERS } from "@/dataSources/Billing";
// others
import { cn } from "@/lib/utils";

const BillingStatusBanner = ({ view }: { view: TBillingView }) => {
  const banner = BILLING_BANNERS[view];
  if (!banner) return null;

  return (
    <div
      role="alert"
      className={cn(
        "flex items-start gap-3 rounded-xl border p-4",
        banner.className
      )}
    >
      <TriangleAlert className="mt-0.5 size-5 shrink-0" />
      <div className="flex flex-col gap-0.5">
        <p className="text-sm font-medium">{banner.title}</p>
        <p className="text-sm opacity-90">{banner.description}</p>
      </div>
    </div>
  );
};

export default BillingStatusBanner;
