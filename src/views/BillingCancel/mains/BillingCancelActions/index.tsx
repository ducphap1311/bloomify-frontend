// libs
import Link from "next/link";
// components
import { Button } from "@/components/ui/button";
// others
import CONSTANTS from "@/constants";

const { ROUTES } = CONSTANTS;

const BillingCancelActions = () => (
  <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:justify-center">
    <Button
      nativeButton={false}
      render={<Link href={ROUTES.PRICING} />}
      className="w-full cursor-pointer bg-blue-600 py-5 text-white hover:bg-blue-600/90 sm:w-auto sm:px-6"
    >
      See plans again
    </Button>
    <Button
      variant="outline"
      nativeButton={false}
      render={<Link href={ROUTES.HOME} />}
      className="w-full cursor-pointer py-5 sm:w-auto sm:px-6"
    >
      Back to app
    </Button>
  </div>
);

export default BillingCancelActions;
