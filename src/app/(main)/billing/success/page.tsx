// types
import type { Metadata } from "next";
// components
import BillingSuccess from "@/views/BillingSuccess";
// others
import createPageMetadata from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Activating Premium",
  description: "Confirming your Bloomify Premium purchase.",
  path: "/billing/success"
});

const BillingSuccessPage = async ({
  searchParams
}: {
  searchParams: Promise<{ session_id?: string | string[] }>;
}) => {
  const { session_id } = await searchParams;

  const sessionId = typeof session_id === "string" ? session_id : undefined;

  return <BillingSuccess sessionId={sessionId} />;
};

export default BillingSuccessPage;
