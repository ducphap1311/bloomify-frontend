// libs
import Link from "next/link";
// components
import { Button } from "@/components/ui/button";
import ErrorState from "@/components/ErrorState";
// others
import { getErrorMessage } from "@/lib/errors";
import CONSTANTS from "@/constants";

const { PRICING } = CONSTANTS.ROUTES;

const BillingSuccessFailed = ({
  error,
  onRetry
}: {
  error: unknown;
  onRetry: () => void;
}) => (
  <ErrorState
    title="We could not confirm this payment"
    description={getErrorMessage(error)}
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

export default BillingSuccessFailed;
