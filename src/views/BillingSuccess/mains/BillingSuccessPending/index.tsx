// libs
import { Loader2 } from "lucide-react";

const BillingSuccessPending = ({ isSignedOut }: { isSignedOut: boolean }) => (
  <div className="flex flex-col items-center gap-4 px-4 py-24 text-center">
    <Loader2 className="text-muted-foreground size-8 animate-spin" />
    <div className="flex max-w-sm flex-col gap-1">
      <p className="font-medium">
        {isSignedOut
          ? "Sign in to finish activating"
          : "Confirming your payment"}
      </p>
      <p className="text-muted-foreground text-sm">
        This only takes a moment. Please do not close this tab.
      </p>
    </div>
  </div>
);

export default BillingSuccessPending;
