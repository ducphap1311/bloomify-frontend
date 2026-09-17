// libs
import Link from "next/link";
// types
import type { TBillingCycle } from "@/types/Pricing";
// components
import { Button } from "@/components/ui/button";
import UpgradeButton from "../UpgradeButton";
// others
import CONSTANTS from "@/constants";

const { AUTH_SIGN_UP } = CONSTANTS.ROUTES;

const PricingCta = ({
  isFree,
  isSignedIn,
  cycle
}: {
  isFree: boolean;
  isSignedIn: boolean;
  cycle: TBillingCycle;
}) => {
  if (!isSignedIn) {
    return (
      <Button
        variant={isFree ? "outline" : "default"}
        nativeButton={false}
        render={<Link href={AUTH_SIGN_UP} />}
        className={
          isFree
            ? "w-full cursor-pointer"
            : "w-full cursor-pointer bg-blue-600 text-white hover:bg-blue-600/90"
        }
      >
        {isFree ? "Get started free" : "Get Premium"}
      </Button>
    );
  }

  if (isFree) {
    return (
      <Button variant="outline" disabled className="w-full">
        Your current plan
      </Button>
    );
  }

  return <UpgradeButton cycle={cycle} />;
};

export default PricingCta;
