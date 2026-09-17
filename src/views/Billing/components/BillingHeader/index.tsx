// libs
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
// others
import CONSTANTS from "@/constants";

const { ROUTES } = CONSTANTS;

const BillingHeader = () => (
  <div className="flex flex-col gap-3">
    <Link
      href={ROUTES.SETTINGS}
      className="text-muted-foreground hover:text-foreground flex w-fit items-center gap-1.5 text-sm transition"
    >
      <ArrowLeft className="size-4" />
      Back to settings
    </Link>
    <div className="flex flex-col gap-1">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
        Billing &amp; subscription
      </h1>
      <p className="text-muted-foreground text-sm sm:text-base">
        Manage your Bloomify Premium membership.
      </p>
    </div>
  </div>
);

export default BillingHeader;
