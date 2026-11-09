// types
import type { Metadata } from "next";
// components
import Pricing from "@/views/Pricing";
// others
import createPageMetadata from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Pricing",
  description:
    "Compare the free and Premium plans on Bloomify. Start free, then lift the limits on playlists and liked songs.",
  path: "/pricing",
  index: true
});

const PricingPage = () => <Pricing />;

export default PricingPage;
