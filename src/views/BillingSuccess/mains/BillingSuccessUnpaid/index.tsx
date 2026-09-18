// libs
import Link from "next/link";
// components
import { Button } from "@/components/ui/button";
import ErrorState from "@/components/ErrorState";
// others
import CONSTANTS from "@/constants";

const { PRICING } = CONSTANTS.ROUTES;

const BillingSuccessUnpaid = ({ onRetry }: { onRetry: () => void }) => (
  <ErrorState
    title="Payment not completed"
    description="Stripe has not received a payment for this checkout yet. If you just paid, give it a moment and check again."
    onRetry={onRetry}
  >
    <Button
      variant="outline"
      nativeButton={false}
      render={<Link href={PRICING} />}
      className="w-full cursor-pointer py-5 sm:w-auto sm:px-6"
    >
      Back to pricing
    </Button>
  </ErrorState>
);

export default BillingSuccessUnpaid;
