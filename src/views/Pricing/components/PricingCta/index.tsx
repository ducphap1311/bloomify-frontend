// libs
import Link from "next/link";
// components
import { Button } from "@/components/ui/button";
// others
import CONSTANTS from "@/constants";

const { AUTH_SIGN_UP } = CONSTANTS.ROUTES;

const PricingCta = ({
  isFree,
  isSignedIn
}: {
  isFree: boolean;
  isSignedIn: boolean;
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

  return (
    <Button className="w-full cursor-pointer bg-blue-600 text-white hover:bg-blue-600/90">
      Upgrade to Premium
    </Button>
  );
};

export default PricingCta;
