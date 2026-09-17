// types
import type { Metadata } from "next";
// components
import BillingCancel from "@/views/BillingCancel";
// others
import createPageMetadata from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Checkout cancelled",
  description:
    "Your Bloomify Premium checkout was cancelled. No charge was made.",
  path: "/billing/cancel"
});

const BillingCancelPage = () => <BillingCancel />;

export default BillingCancelPage;
