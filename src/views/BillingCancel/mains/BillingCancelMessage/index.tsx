// libs
import { CircleSlash } from "lucide-react";

const BillingCancelMessage = () => (
  <>
    <span
      aria-hidden
      className="bg-muted text-muted-foreground flex size-14 items-center justify-center rounded-full"
    >
      <CircleSlash className="size-7" />
    </span>

    <div className="flex max-w-md flex-col gap-2">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
        Checkout cancelled
      </h1>
      <p className="text-muted-foreground text-sm sm:text-base">
        No charge was made and your plan has not changed. You can pick up where
        you left off whenever you are ready.
      </p>
    </div>
  </>
);

export default BillingCancelMessage;
