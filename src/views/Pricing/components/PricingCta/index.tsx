// libs
import Link from "next/link";
// types
import type { TBillingCycle, TPricingViewer } from "@/types/Pricing";
// components
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import UpgradeButton from "../UpgradeButton";
// others
import CONSTANTS from "@/constants";

const { AUTH_SIGN_UP, BILLING } = CONSTANTS.ROUTES;

const PricingCta = ({
  isFree,
  viewer,
  isBillingUnavailable,
  cycle
}: {
  isFree: boolean;
  viewer: TPricingViewer;
  isBillingUnavailable: boolean;
  cycle: TBillingCycle;
}) => {
  if (viewer === "loading") {
    return <Skeleton className="h-8 w-full rounded-lg" />;
  }

  if (viewer === "guest") {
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
        {viewer === "premium" ? "Included in Premium" : "Your current plan"}
      </Button>
    );
  }

  if (viewer === "premium") {
    return (
      <Button
        variant="outline"
        nativeButton={false}
        render={<Link href={BILLING} />}
        className="w-full cursor-pointer"
      >
        Your current plan
      </Button>
    );
  }

  if (isBillingUnavailable) {
    return (
      <Button disabled className="w-full">
        Coming soon
      </Button>
    );
  }

  return <UpgradeButton cycle={cycle} />;
};

export default PricingCta;
