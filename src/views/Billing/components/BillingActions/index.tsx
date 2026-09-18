"use client";
// libs
import Link from "next/link";
import { ExternalLink } from "lucide-react";
// types
import type { TBillingView } from "@/types/Billing";
// dataSources
import { BILLING_VIEWS } from "@/dataSources/Billing";
// components
import { Button } from "@/components/ui/button";
// hooks
import { useCreatePortalSession } from "@/hooks";
// others
import CONSTANTS from "@/constants";

const { PRICING } = CONSTANTS.ROUTES;

const PRIMARY_CLASS =
  "w-full cursor-pointer bg-blue-600 py-5 text-white hover:bg-blue-600/90 sm:w-auto sm:px-6";

const PORTAL_LABELS: Partial<Record<string, string>> = {
  manage: "Manage subscription",
  resume: "Resume subscription",
  "update-card": "Update payment method"
};

const BillingActions = ({ view }: { view: TBillingView }) => {
  const { action } = BILLING_VIEWS[view];
  const { mutate: openPortal, isPending, isSuccess } = useCreatePortalSession();

  if (action === "upgrade") {
    return (
      <Button
        nativeButton={false}
        render={<Link href={PRICING} />}
        className={PRIMARY_CLASS}
      >
        Upgrade to Premium
      </Button>
    );
  }

  return (
    <Button
      onClick={() => openPortal()}
      loading={isPending || isSuccess}
      className={PRIMARY_CLASS}
    >
      {PORTAL_LABELS[action]}
      <ExternalLink className="size-4" />
    </Button>
  );
};

export default BillingActions;
