// types
import type { Metadata } from "next";
// components
import Billing from "@/views/Billing";
// others
import createPageMetadata from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Billing",
  description:
    "Manage your Bloomify Premium subscription, renewal date and payment details.",
  path: "/settings/billing"
});

const BillingPage = () => <Billing />;

export default BillingPage;
