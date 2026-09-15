// types
import type { Metadata } from "next";
// components
import Pricing from "@/views/Pricing";
// others
import createPageMetadata from "@/utils/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Pricing",
  description:
    "Compare the free and Premium plans on Bloomify. Start free, then lift the limits on playlists, liked songs and history.",
  path: "/pricing",
  index: true
});

const PricingPage = () => <Pricing />;

export default PricingPage;
