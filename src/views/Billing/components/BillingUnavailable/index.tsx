// libs
import { Wrench } from "lucide-react";

const BillingUnavailable = () => (
  <div className="bg-card flex flex-col items-center gap-3 rounded-xl border px-4 py-12 text-center">
    <span
      aria-hidden
      className="bg-muted text-muted-foreground flex size-12 items-center justify-center rounded-full"
    >
      <Wrench className="size-5" />
    </span>
    <div className="flex max-w-sm flex-col gap-1">
      <p className="text-sm font-medium">Billing is not available yet</p>
      <p className="text-muted-foreground text-sm">
        Subscriptions are not switched on for this environment. Everything else
        keeps working.
      </p>
    </div>
  </div>
);

export default BillingUnavailable;
